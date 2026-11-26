using BTime.Api.Enums;

namespace BTime.Api.Models;

public class Notification
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid? RequesterId { get; set; }
    public Guid ReceiverId { get; set; }
    public NotificationType Type { get; set; }
    public string Message { get; set; } = string.Empty;
    public string? Url { get; set; }
    public bool IsRead { get; set; } = false;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime? ReadAt { get; set; } = null;

    public virtual Users? Requester { get; set; }
    public virtual Users Receiver { get; set; } = null!;
}