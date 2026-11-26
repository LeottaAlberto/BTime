namespace BTime.Api.Features.Friends;

public class FriendRequestDto
{
    public Guid FriendshipId { get; set; }
    public Guid ReqId { get; set; }
    public string ReqUsername { get; set;} = string.Empty;
    public string? ReqAvatarUrl { get; set; }
    public DateTime SentAt { set; get; }
}