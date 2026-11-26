using BTime.Api.Enums;

namespace BTime.Api.Features.Notifications;

public class NotificationDto
{
    public Guid NotificationId { get; set; }
    public string? AvatarUrl { get; set; }
    public string Message { get; set; } = string.Empty;
    public NotificationType Type { get; set; }
    public DateTime Date { get; set; }
    public bool IsRead { get; set; }
    public string? DestinationUrl { get; set; }
}

public class NotificationsSummaryDto
{
    public List<NotificationDto> Notifications { set; get; } = [];
    public int UnreadCount { set; get; }
}