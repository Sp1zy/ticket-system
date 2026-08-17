using backend.Data;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TestController : ControllerBase
{
    private readonly AppDbContext _context;

    public TestController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("db-check")]
    public IActionResult CheckDatabase()
    {
        // Try connecting to the database
        var canConnect = _context.Database.CanConnect();
        return Ok(new { DatabaseConnected = canConnect });
    }
}