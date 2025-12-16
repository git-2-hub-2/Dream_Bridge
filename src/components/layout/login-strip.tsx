
'use client';

import Link from 'next/link';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';

export function LoginStrip() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading || user) {
    return null;
  }

  return (
    <div className="w-full bg-primary text-primary-foreground p-2 text-center text-sm">
      <div className="container mx-auto flex items-center justify-center gap-4">
        <span>Login to continue and access all features.</span>
        <Button asChild variant="secondary" size="sm">
          <Link href="/login">Login</Link>
        </Button>
      </div>
    </div>
  );
}

    