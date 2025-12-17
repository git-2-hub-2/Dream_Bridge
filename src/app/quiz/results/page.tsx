
'use client';

import { Suspense, useMemo, useEffect } from 'react';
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
import { ArrowRight, Sparkles, Loader2, User } from 'lucide-react';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection } from 'firebase/firestore';

type CareerPath = {
  slug: string;
  title: string;
  description: string;
};

function ResultsDisplay() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useUser();
  const firestore = useFirestore();

  const { careerPaths, summary } = useMemo(() => {
    const resultsParam = searchParams.get('results');
    const summaryParam = searchParams.get('summary');
    let paths: CareerPath[] = [];
    try {
      if (resultsParam) {
        paths = JSON.parse(resultsParam);
      }
    } catch (error) {
      console.error('Failed to parse results:', error);
    }
    return { careerPaths: paths, summary: summaryParam || '' };
  }, [searchParams]);

  useEffect(() => {
    if (user && firestore && careerPaths.length > 0) {
      const roadmapsRef = collection(firestore, 'users', user.uid, 'career_roadmaps');
      addDocumentNonBlocking(roadmapsRef, {
        userId: user.uid,
        roadmapData: { careerPaths },
        summary: summary,
        generationDate: new Date().toISOString(),
      });
    }
  }, [user, firestore, careerPaths, summary]);


  if (careerPaths.length === 0) {
    return (
      <div className="text-center">
        <p className="text-muted-foreground mb-4">Sorry, we couldn't generate your career paths. Please try the quiz again.</p>
        <Button asChild>
            <Link href="/quiz">Take Quiz Again</Link>
        </Button>
      </div>
    );
  }
  
  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-8">
            <Card className="shadow-lg">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-2xl font-headline">
                        <User className="text-primary"/>
                        Your Quiz Summary
                    </CardTitle>
                    <CardDescription>A quick look at what your answers say about you.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground whitespace-pre-wrap">{summary}</p>
                </CardContent>
            </Card>

            <Card className="shadow-2xl">
            <CardHeader className="text-center">
                <Sparkles className="mx-auto h-12 w-12 text-accent" />
                <CardTitle className="text-3xl font-headline mt-4">Your Personalized Career Roadmap</CardTitle>
                <CardDescription>Based on your unique personality and interests, here are some paths you might enjoy exploring!</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {careerPaths.map((path) => (
                <Link href={`/careers/${path.slug}`} key={path.slug} className="block group">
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
                </Link>
                ))}
            </CardContent>
            <CardFooter className="flex-col gap-4 pt-6">
                <p className="text-sm text-muted-foreground">This is just a starting point. The most important thing is to stay curious and keep learning!</p>
                <Button asChild variant="outline">
                    <Link href="/dashboard">View in Dashboard</Link>
                </Button>
            </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
}

// React's Suspense requires a default export, so we wrap the main component.
export default function ResultsPage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center"><Loader2 className="h-16 w-16 animate-spin"/></div>}>
            <ResultsDisplay />
        </Suspense>
    )
}
