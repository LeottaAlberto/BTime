export interface RefreshTokenRequest {
  JwtToken: string;
  RefreshToken: string;
  IsTvAppBTime?: boolean;
}

export interface RefreshTokenResponse {
  JwtToken: string;
  RefreshToken: string;
}
