import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthResponse } from '@/features/auth/types';
import { authApi } from '@/features/auth/api';
import { isAuthenticated, removeAuthToken } from '@/lib/auth';

interface AuthContextType {
  user: AuthResponse | null;
  isAuth: boolean;
  setUser: (user: AuthResponse | null) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      if (isAuthenticated()) {
        try {
          const userData = await authApi.me();
          setUser(userData);
        } catch (error) {
          removeAuthToken();
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setIsLoading(false);
    };

    loadUser();
  }, []);

  const logout = () => {
    removeAuthToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuth: !!user, setUser, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
