'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

type CareerPath = {
  slug: string;
  title: string;
  description: string;
};

function ResultsDisplay() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const resultsParam = searchParams.get('results');

  let careerPaths: CareerPath[] = [];
  try {
    if (resultsParam) {
      careerPaths = JSON.parse(resultsParam);
    }
  } catch (error) {
    console.error('Failed to parse results:', error);
  }

  if (careerPaths.length === 0) {
    return (
      <div className="text-center">
        <p className="text-muted-foreground mb-4">Sorry, we couldn't generate your career paths. Please try the quiz again.</p>
        <Button onClick={() => router.push('/quiz/start')}>Take Quiz Again</Button>
      </div>
    );
  }
  
  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-4xl mx-auto shadow-2xl">
          <CardHeader className="text-center">
            <Sparkles className="mx-auto h-12 w-12 text-accent" />
            <CardTitle className="text-3xl font-headline mt-4">Your Personalized Career Roadmap</CardTitle>
            <CardDescription>Based on your unique personality and interests, here are some paths you might enjoy exploring!</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {careerPaths.map((path) => (
              <Link href={`/careers/${path.slug}`} key={path.slug} legacyBehavior>
                <a className="block group">
                    <Card className="h-full flex flex-col text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                        <CardHeader>
                            <CardTitle className="font-semibold">{path.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground">{path.description}</p>
                        </CardContent>
                        <CardFooter className="justify-center">
                             <span className="text-sm font-semibold text-primary group-hover:underline">
                                Explore Path <ArrowRight className="inline-block ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </span>
                        </CardFooter>
                    </Card>
                </a>
              </Link>
            ))}
          </CardContent>
           <CardFooter className="flex-col gap-4 pt-6">
              <p className="text-sm text-muted-foreground">This is just a starting point. The most important thing is to stay curious and keep learning!</p>
              <Button onClick={() => router.push('/quiz/start')} variant="outline">Take the Quiz Again</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}


export default function ResultsPage() {
    return (
        <Suspense fallback={<div>Loading results...</div>}>
            <ResultsDisplay />
        </Suspense>
    )
}
