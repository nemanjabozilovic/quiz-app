import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLogout } from '@/features/auth/hooks';
import { Button } from '@/components/ui/button';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const navigate = useNavigate();
  const { user, logout: contextLogout } = useAuth();
  const logoutMutation = useLogout();

  const handleLogout = () => {
    logoutMutation.mutate();
    contextLogout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/quiz/start" className="text-2xl font-bold hover:text-blue-600">
              Quiz App
            </Link>
            
            <nav className="flex items-center gap-4">
              {user && (
                <>
                  <Link
                    to="/quiz/start"
                    className="text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    Start Quiz
                  </Link>
                  <Link
                    to="/scoreboard"
                    className="text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    Scoreboard
                  </Link>
                  {user.role === 'ADMIN' && (
                    <Link
                      to="/admin/categories"
                      className="text-gray-700 hover:text-blue-600 transition-colors"
                    >
                      Categories
                    </Link>
                  )}
                  <div className="flex items-center gap-3">
                    <Button
                      onClick={handleLogout}
                      variant="outline"
                      size="sm"
                      disabled={logoutMutation.isPending}
                    >
                      {logoutMutation.isPending ? 'Logging out...' : 'Logout'}
                    </Button>
                  </div>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  );
}

