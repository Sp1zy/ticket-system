namespace backend.DTOs;

public class UpdateTicketDto
{
    public string Status { get; set; } = string.Empty; // Open, In Progress, Closed
    public string Priority { get; set; } = string.Empty;
}