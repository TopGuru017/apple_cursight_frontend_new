import { Link, useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Shield, BookOpen } from 'lucide-react';

export function Header() {
  const { user, signOut } = useApp();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate('/');
  };

  return (
    <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2">
          <Shield className="size-8 text-blue-600" />
          <span className="font-semibold text-xl">CurSight</span>
        </Link>

        {user ? (
          <nav className="flex items-center gap-8">
            <Link
              to="/dashboard"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/reports"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Reports
            </Link>
            <Link
              to="/history"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              History
            </Link>
            <Link
              to="/subscription"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Subscription
            </Link>
            <Link
              to="/settings"
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
            >
              Settings
            </Link>

            <div className="flex items-center gap-3 ml-4 border-l pl-4">
              <Link to="/guide" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                <BookOpen className="size-4" />
                Demo Guide
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Badge variant={user.plan === 'free' ? 'secondary' : 'default'}>
                {user.plan.charAt(0).toUpperCase() + user.plan.slice(1)}
              </Badge>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    {user.email}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onSelect={handleSignOut}>Sign Out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </nav>
        ) : (
          <nav className="flex items-center gap-4">
            <Link to="/guide" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
              <BookOpen className="size-4" />
              Demo Guide
            </Link>
            <Button variant="ghost" asChild>
              <Link to="/signin">Sign In</Link>
            </Button>
            <Button asChild>
              <Link to="/signup">Start Trial</Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}