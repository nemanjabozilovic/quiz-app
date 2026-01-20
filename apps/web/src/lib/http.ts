const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5726';

function getAuthToken(): string | null {
  return localStorage.getItem('authToken');
}

export async function http<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const token = getAuthToken();
  const headers: HeadersInit = new Headers(options?.headers);
  headers.set('Content-Type', 'application/json');

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = 'An error occurred';
    
    try {
      const error = await response.json();
      if (error.error?.message) {
        errorMessage = error.error.message;
      } else if (error.message) {
        errorMessage = error.message;
      } else if (typeof error === 'string') {
        errorMessage = error;
      }
    } catch {
      if (response.status === 401) {
        errorMessage = 'Invalid credentials';
      } else if (response.status === 403) {
        errorMessage = 'Access forbidden';
      } else if (response.status === 404) {
        errorMessage = 'Resource not found';
      } else if (response.status === 500) {
        errorMessage = 'Internal server error';
      } else {
        errorMessage = `HTTP error! status: ${response.status}`;
      }
    }
    
    throw new Error(errorMessage);
  }

  return response.json();
}

export function setAuthToken(token: string) {
  localStorage.setItem('authToken', token);
}

export function removeAuthToken() {
  localStorage.removeItem('authToken');
}
