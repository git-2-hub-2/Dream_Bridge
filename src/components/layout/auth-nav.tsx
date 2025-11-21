'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, LogOut } from 'lucide-react';
import { useAuth, useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { SheetClose } from '../ui/sheet';

export function AuthNav({ isMobile = false }: { isMobile?: boolean }) {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/');
  };

  if (isUserLoading) {
    return <Loader2 className="h-5 w-5 animate-spin" />;
  }

  if (isMobile) {
    return (
        <div className="flex flex-col gap-4">
            {user ? (
                <>
                <SheetClose asChild>
                    <Button asChild variant="outline">
                        <Link href="/dashboard">Dashboard</Link>
                    </Button>
                </SheetClose>
                 <SheetClose asChild>
                    <Button onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                    </Button>
                </SheetClose>
                </>
            ) : (
                <>
                <SheetClose asChild>
                    <Button asChild variant="outline">
                    <Link href="/login">Login</Link>
                    </Button>
                </SheetClose>
                <SheetClose asChild>
                    <Button asChild>
                    <Link href="/signup">Sign Up</Link>
                    </Button>
                </SheetClose>
                </>
            )}
        </div>
    )
  }

  return (
    <>
      {user ? (
        <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard">Dashboard</Link>
            </Button>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" /> Logout
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      )}
    </>
  );
}
