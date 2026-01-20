import { http, setAuthToken, removeAuthToken } from '@/lib/http';
import { RegisterInput, LoginInput, AuthResponse, LoginResponse } from './types';

export const authApi = {
  async register(input: RegisterInput): Promise<AuthResponse> {
    return http<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  async login(input: LoginInput): Promise<LoginResponse> {
    const response = await http<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    setAuthToken(response.token);
    return response;
  },

  async me(): Promise<AuthResponse> {
    return http<AuthResponse>('/api/auth/me');
  },

  logout() {
    removeAuthToken();
  },
};
