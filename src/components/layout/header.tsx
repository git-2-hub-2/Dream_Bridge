'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Menu, Languages, ChevronDown, LogOut, Loader2 } from 'lucide-react';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ThemeToggle } from '@/components/theme-toggle';
import { useAuth, useUser } from '@/firebase';
import { getAuth } from 'firebase/auth';

const mainNav = [
  { title: 'Quiz', href: '/quiz' },
  { title: 'Community', href: '/community' },
  { title: 'Learning Library', href: '/learning-library' },
  { title: 'Blog', href: '/blog' },
  { title: 'About', href: '/about' },
  { title: 'Contact', href: '/contact' },
];

const NavLink = ({
  href,
  children,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <Link
    href={href}
    className={`text-sm font-medium text-muted-foreground transition-colors hover:text-primary ${className}`}
  >
    {children}
  </Link>
);

function AuthNav() {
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

  return (
    <>
      {user ? (
        <>
          <NavLink href="/dashboard">Dashboard</NavLink>
          <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" /> Logout
            </Button>
          </div>
          <div className="md:hidden">
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => {
                handleLogout();
              }}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="hidden md:flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
          <div className="mt-auto flex flex-col gap-4 md:hidden">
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
          </div>
        </>
      )}
    </>
  );
}


export function Header() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-6 w-6 text-primary" />
          <span className="font-headline font-bold sm:inline-block">
            CareerCompass
          </span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {mainNav.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.title}
            </NavLink>
          ))}
          {isClient && <AuthNav />}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Languages className="h-4 w-4" />
                <span className="ml-2 hidden sm:inline">Language</span>
                <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>English</DropdownMenuItem>
              <DropdownMenuItem disabled>Español</DropdownMenuItem>
              <DropdownMenuItem disabled>Français</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="md:hidden">
           {isClient && <AuthNav />}
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col h-full">
                <Link href="/" className="mb-8 flex items-center">
                  <Logo className="h-6 w-6 text-primary mr-2" />
                  <span className="font-bold font-headline">CareerCompass</span>
                </Link>
                <nav className="flex flex-col gap-6">
                  {mainNav.map((item) => (
                    <SheetClose key={item.href} asChild>
                      <NavLink href={item.href} className="text-lg">
                        {item.title}
                      </NavLink>
                    </SheetClose>
                  ))}
                  {isClient && (
                     <SheetClose asChild>
                      <div><AuthNav /></div>
                    </SheetClose>
                  )}
                </nav>
                <div className="mt-auto">
                    {isClient && <AuthNav />}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}