'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Languages, ChevronDown } from 'lucide-react';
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
import { AuthNav } from '@/components/layout/auth-nav';
import { useLanguage } from '@/components/language-provider';
import { cn } from '@/lib/utils';

const navLinks = {
  en: [
    { title: 'Quiz', href: '/quiz' },
    { title: 'Careers', href: '/careers' },
    { title: 'Community', href: '/community' },
    { title: 'Blog', href: '/blog'},
    { title: 'About', href: '/about' },
    { title: 'Contact', href: '/contact' },
    { title: 'FAQs', href: '/faqs' },
  ],
  hi: [
    { title: 'प्रश्नोत्तरी', href: '/quiz' },
    { title: 'करियर', href: '/careers' },
    { title: 'समुदाय', href: '/community' },
    { title: 'ब्लॉग', href: '/blog'},
    { title: 'हमारे बारे में', href: '/about' },
    { title: 'संपर्क', href: '/contact' },
    { title: 'पूछे जाने वाले प्रश्न', href: '/faqs' },
  ],
};

const NavLink = ({
  href,
  children,
  className = '',
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
      <Link href={href} className={cn("relative font-medium transition-colors hover:text-primary", 
        isActive ? 'text-primary' : 'text-foreground/60',
        className
      )}>
        {children}
        <span
          className={cn(
            'absolute bottom-[-2px] left-0 h-0.5 w-full bg-primary transition-all duration-300',
            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          )}
        />
      </Link>
  );
};


export function Header() {
  const { language, setLanguage } = useLanguage();
  const mainNav = navLinks[language];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-6 w-6 text-primary" />
          <span className="font-headline font-bold sm:inline-block">
            Dream Bridge
          </span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {mainNav.map((item) => (
            <div key={item.href} className="group relative">
                <NavLink href={item.href}>
                {item.title}
                </NavLink>
            </div>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="hidden md:flex items-center justify-end space-x-2">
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
                  <DropdownMenuItem onClick={() => setLanguage('en')}>English</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage('hi')}>हिन्दी</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <AuthNav />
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
                  <span className="font-bold font-headline">Dream Bridge</span>
                </Link>
                <nav className="flex flex-col gap-4">
                  {mainNav.map((item) => (
                    <SheetClose key={item.href} asChild>
                      <Button asChild variant="ghost" className="text-lg w-full justify-start">
                        <Link href={item.href}>
                           {item.title}
                        </Link>
                      </Button>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto space-y-4">
                  <div className="flex justify-between">
                    <ThemeToggle />
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Languages className="h-4 w-4" />
                          <span className="ml-2">Language</span>
                          <ChevronDown className="ml-1 h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setLanguage('en')}>English</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setLanguage('hi')}>हिन्दी</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                    <AuthNav isMobile />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
