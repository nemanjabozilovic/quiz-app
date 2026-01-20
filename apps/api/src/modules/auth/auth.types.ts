export interface RegisterInput {
  username: string;
  email?: string;
  password: string;
}

export interface LoginInput {
  username: string;
  password: string;
}

export interface AuthResponse {
  id: string;
  username: string;
  role: string;
}

export interface LoginResponse {
  token: string;
  user: AuthResponse;
}
