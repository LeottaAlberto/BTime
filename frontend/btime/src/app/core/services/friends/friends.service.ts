import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Friend, FriendRequest, UserSearchResult } from "../../interfaces/friends/friends.interface";
import { environment } from "../../../../environments/environment";

@Injectable({ providedIn: "root" })
export class FriendService {
  private baseUrl = `${environment.apiUrl}/friends`;
  private http = inject(HttpClient);

  public searchUsers(username: string): Observable<UserSearchResult[]> {
    return this.http.get<UserSearchResult[]>(`${this.baseUrl}/search`, {
      params: { username },
    });
  }

  public sendFriendRequest(targetId: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/request/${targetId}`, {});
  }

  public respondFriendRequest(friendshipId: string, isAccepted: boolean ): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/respond/${friendshipId}`, { isAccepted });
  }

  public getPendingRequests(): Observable<FriendRequest[]> {
    return this.http.get<FriendRequest[]>(`${this.baseUrl}/requests/pending`);
  }

  public getFriends(): Observable<Friend[]> {
    return this.http.get<Friend[]>(`${this.baseUrl}`);
  }
}
