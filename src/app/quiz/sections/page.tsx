
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

const quizSections = [
  {
    title: 'Interest',
    description: 'Discover your passions and what truly motivates you.',
    href: '/quiz/start',
  },
  {
    title: 'Aptitude',
    description: 'Identify your natural talents and areas where you excel.',
    href: '/quiz/start',
  },
  {
    title: 'Personality',
    description: 'Understand your unique traits and how they fit into a career.',
    href: '/quiz/start',
  },
  {
    title: 'Values',
    description: 'Clarify what is most important to you in a work environment.',
    href: '/quiz/start',
  },
  {
    title: 'Awareness',
    description: 'Test your knowledge about different career paths and industries.',
    href: '/quiz/start',
  },
];

export default function QuizSectionsPage() {
  return (
    <div className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-headline font-bold">Choose a Quiz</h1>
          <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
            Select a section to begin your journey of self-discovery. You can
            take them in any order.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-8 max-w-5xl mx-auto">
          {quizSections.map((section, index) => (
            <React.Fragment key={section.title}>
              <Card className="flex flex-col text-center w-full md:w-5/12 lg:w-3/12 flex-grow">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline">{section.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{section.description}</CardDescription>
                </CardContent>
                <CardFooter className="justify-center">
                  <Button asChild>
                    <Link href={section.href}>
                      Start the quiz{' '}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
              {index < quizSections.length - 1 && (
                <div className="hidden lg:block h-1 w-8 bg-border rounded-full" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
