import { AuthResponse } from '@/features/auth/types';

export function getUserFromToken(): AuthResponse | null {
  const token = localStorage.getItem('authToken');
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return {
      id: payload.userId || payload.id || payload.sub || '',
      username: payload.username || payload.name || '',
      role: payload.role || 'USER',
    };
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return !!localStorage.getItem('authToken');
}

export function getAuthToken(): string | null {
  return localStorage.getItem('authToken');
}

export function removeAuthToken(): void {
  localStorage.removeItem('authToken');
}
