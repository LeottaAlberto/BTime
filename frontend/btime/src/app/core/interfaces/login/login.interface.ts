export interface LoginRequest {
  Username: string;
  Password: string;
  Email: string;
  IpAddress: string;
  DeviceInfo: string;
  IsTvAppBTime?: boolean;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  username: string;
  email: string;
  role: string;
  avatarUrl?: string;
}
