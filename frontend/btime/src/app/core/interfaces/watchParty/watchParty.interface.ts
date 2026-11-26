import { MediaType } from "../../enums/mediaType.enum";

export interface WatchPartyParticipant {
  connectionId: string;
  userId: string;
  username: string;
  canControl: boolean;
  isHost: boolean;
}

export interface WatchPartyRoom {
  roomCode: string;
  mediaId: string;
  mediaType: MediaType;
  hostUserId: string;
  isPlaying: boolean;
  currentTimeSeconds: number;
  lastUpdatedUtc?: string;
  participants: WatchPartyParticipant[];
}

export interface ReceiveSyncAction {
  action: string;
  currentTime: number;
  isPlaying: boolean;
  triggeredBy: string;
}
