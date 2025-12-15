
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/icons';
import { useEffect, useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Languages, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

const SocialLink = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <Link href={href} target="_blank" rel="noopener noreferrer">
    <Button variant="ghost" size="icon">
      {children}
    </Button>
  </Link>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4 1.4-2.1 2.1c-.6.6-1.2 1.2-1.2 1.2s-2.1 2.1-4.2 3.3c-2.1 1.2-4.2 1.2-4.2 1.2s-2.1 0-4.2-1.2c-2.1-1.2-4.2-3.3-4.2-3.3s-1.2-1.2-2.1-2.1c-.6-.6-1.4-1.4-1.4-1.4s1.6-2.9 3.3-4.4c-1.3-1.3-2-3.4-2-3.4s2.1 1.4 4.2 2.1c2.1.6 4.2.6 4.2.6s2.1 0 4.2-.6c2.1-.6 4.2-2.1 4.2-2.1z" />
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export function Footer() {
    const [year, setYear] = useState<number | null>(null);
    const { setLanguage } = useLanguage();


    useEffect(() => {
        // This code runs only on the client, after hydration
        setYear(new Date().getFullYear());
    }, []);

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2">
            <Logo className="w-6 h-6 text-primary" />
            <span className="font-headline font-semibold text-lg">
              Dream Bridge
            </span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6 mt-4 md:mt-0">
            <Link
              href="/about"
              className="text-sm hover:underline underline-offset-4"
            >
              About Us
            </Link>
            <Link
              href="/blog"
              className="text-sm hover:underline underline-offset-4"
            >
              Blog
            </Link>
             <Link
              href="/faqs"
              className="text-sm hover:underline underline-offset-4"
            >
              FAQs
            </Link>
            <Link
              href="/contact"
              className="text-sm hover:underline underline-offset-4"
            >
              Contact
            </Link>
            <Link
              href="/#features"
              className="text-sm hover:underline underline-offset-4"
            >
              Features
            </Link>
            <Link
              href="/quiz"
              className="text-sm hover:underline underline-offset-4"
            >
              Quiz
            </Link>
          </nav>
          <div className="flex items-center gap-1 mt-4 md:mt-0">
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
            <SocialLink href="https://twitter.com">
              <TwitterIcon className="w-5 h-5" />
            </SocialLink>
            <SocialLink href="https://facebook.com">
              <FacebookIcon className="w-5 h-5" />
            </SocialLink>
            <SocialLink href="https://linkedin.com">
              <LinkedinIcon className="w-5 h-5" />
            </SocialLink>
          </div>
        </div>
        <div className="mt-8 text-center text-sm text-muted-foreground">
          © {year || new Date().getFullYear()} Dream Bridge. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
