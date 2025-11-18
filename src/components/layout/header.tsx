'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Menu, Languages, ChevronDown, LogOut } from 'lucide-react';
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

export function Header() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleLogout = async () => {
    await getAuth().signOut();
    router.push('/');
  };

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
          {user && <NavLink href="/dashboard">Dashboard</NavLink>}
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

          {!isUserLoading && (
            <div className="hidden md:flex items-center gap-2">
              {user ? (
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" /> Logout
                </Button>
              ) : (
                <>
                  <Button asChild variant="ghost" size="sm">
                    <Link href="/login">Login</Link>
                  </Button>
                  <Button asChild size="sm">
                    <Link href="/signup">Sign Up</Link>
                  </Button>
                </>
              )}
            </div>
          )}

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
                  {user && (
                    <SheetClose asChild>
                      <NavLink href="/dashboard" className="text-lg">
                        Dashboard
                      </NavLink>
                    </SheetClose>
                  )}
                </nav>
                <div className="mt-auto flex flex-col gap-4">
                  {!isUserLoading && (
                    <>
                      {user ? (
                        <Button
                          variant="ghost"
                          onClick={() => {
                            handleLogout();
                          }}
                        >
                          <LogOut className="mr-2 h-4 w-4" />
                          Logout
                        </Button>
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
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
