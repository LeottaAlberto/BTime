export interface UserSearchResult {
  userId: string;
  username: string;
  avatarUrl?: string | null;
  relationshipStatus: string;
}

export interface Friend {
  friendshipId: string;
  userId: string;
  username: string;
  avatarUrl?: string | null;
  friendsSince: string;
}

export interface FriendRequest {
  friendshipId: string;
  reqId: string;
  reqUsername: string;
  reqAvatarUrl?: string | null;
  sentAt: string;
}

export interface RespondFriendRequestReq {
  isAccepted: boolean;
}
