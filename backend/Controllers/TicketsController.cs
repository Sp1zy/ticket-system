using System.Security.Claims;
using backend.Data;
using backend.DTOs;
using backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize] // Requires a valid JWT token for all actions
public class TicketsController : ControllerBase
{
    private readonly AppDbContext _context;

    public TicketsController(AppDbContext context)
    {
        _context = context;
    }

    // Helper: Extract User ID from JWT Token
    private int GetCurrentUserId() =>
        int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    // Helper: Check if Current User is Admin
    private bool IsAdmin() =>
        User.IsInRole("Admin");

    // GET: api/tickets
    // Users see ONLY their tickets. Admins see ALL tickets.
    [HttpGet]
    public async Task<IActionResult> GetTickets()
    {
        if (IsAdmin())
        {
            var allTickets = await _context.Tickets.Include(t => t.User).ToListAsync();
            return Ok(allTickets);
        }

        var userId = GetCurrentUserId();
        var userTickets = await _context.Tickets
            .Where(t => t.UserId == userId)
            .ToListAsync();

        return Ok(userTickets);
    }

    // GET: api/tickets/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetTicketById(int id)
    {
        var ticket = await _context.Tickets.Include(t => t.User).FirstOrDefaultAsync(t => t.Id == id);
        if (ticket == null) return NotFound("Ticket not found.");

        // Ownership Check: Block non-admins from viewing other users' tickets
        if (!IsAdmin() && ticket.UserId != GetCurrentUserId())
            return Forbid();

        return Ok(ticket);
    }

    // POST: api/tickets
    // Any authenticated user can create a ticket
    [HttpPost]
    public async Task<IActionResult> CreateTicket(CreateTicketDto request)
    {
        var ticket = new Ticket
        {
            Title = request.Title,
            Description = request.Description,
            Priority = request.Priority,
            Status = "Open",
            UserId = GetCurrentUserId(),
            CreatedAt = DateTime.UtcNow
        };

        _context.Tickets.Add(ticket);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTicketById), new { id = ticket.Id }, ticket);
    }

    // PUT: api/tickets/{id}
    // Admins can update any status/priority. Users can only update their own open tickets.
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTicket(int id, UpdateTicketDto request)
    {
        var ticket = await _context.Tickets.FindAsync(id);
        if (ticket == null) return NotFound("Ticket not found.");

        if (!IsAdmin() && ticket.UserId != GetCurrentUserId())
            return Forbid();

        if (!string.IsNullOrEmpty(request.Status)) ticket.Status = request.Status;
        if (!string.IsNullOrEmpty(request.Priority)) ticket.Priority = request.Priority;

        await _context.SaveChangesAsync();
        return Ok(new { Message = "Ticket updated successfully.", Ticket = ticket });
    }

    // DELETE: api/tickets/{id}
    // Only Admins can delete tickets
    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteTicket(int id)
    {
        var ticket = await _context.Tickets.FindAsync(id);
        if (ticket == null) return NotFound("Ticket not found.");

        _context.Tickets.Remove(ticket);
        await _context.SaveChangesAsync();

        return Ok(new { Message = "Ticket deleted successfully." });
    }
}