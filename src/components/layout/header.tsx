'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  Menu,
  BookOpenCheck,
  Languages,
  ChevronDown,
} from 'lucide-react';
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
import { UserNav } from '@/components/user-nav';

const mainNav = [
  { title: 'Dashboard', href: '/dashboard' },
  { title: 'Quiz', href: '/quiz' },
  { title: 'About', href: '/about' },
  { title: 'Contact', href: '/contact' },
];

export function Header() {
  // Mock authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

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
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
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

          {isClient &&
            (isAuthenticated ? (
              <UserNav />
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" asChild>
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/signup">Sign Up</Link>
                </Button>
              </div>
            ))}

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
                </nav>
                <div className="mt-auto flex flex-col gap-2">
                   {isClient && !isAuthenticated && (
                     <>
                        <SheetClose asChild>
                            <Button variant="outline" asChild>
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
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
