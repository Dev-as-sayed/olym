export type UserRole = "USER" | "ADMIN";

export interface AuthUser {
  id: string;
  name: string;
  email?: string | null;
  phone: string;
  role: UserRole;
}

export interface LoginRequest {
  identifier: string; // email or phone
  password: string;
}

export interface RegisterRequest {
  name: string;
  email?: string;
  phone: string;
  password: string;
}

export interface AuthResponse {
  user: AuthUser;
  accessToken: string;
}
