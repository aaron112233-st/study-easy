'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

interface UserMenuProps {
  username: string;
  onLogout: () => void;
}

export function UserMenu({ username, onLogout }: UserMenuProps) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('user');
    onLogout();
    router.push('/');
  };

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-muted-foreground">
        Welcome, {username}
      </span>
      <Button variant="outline" size="sm" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
}
