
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
    <div className="w-full bg-primary text-primary-foreground py-2 text-center text-sm">
      <div className="container mx-auto flex items-center justify-center gap-4">
        <p>
          <span className="font-semibold">Login to continue</span> and access all features.
        </p>
        <Button asChild size="sm" variant="secondary">
            <Link href="/login">Login</Link>
        </Button>
      </div>
    </div>
  );
}
