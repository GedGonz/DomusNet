export interface AuthLoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  username: string;
  message: string;
  jwt: string;
  status: boolean;
}

export interface JwtPayload {
  sub?: string;
  exp?: number;
  [key: string]: unknown;
}
