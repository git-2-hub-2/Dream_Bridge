'use client';

import Link from 'next/link';
import { useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function QuizPage() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-4xl mx-auto text-center shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl font-headline">
              Hello, {user?.displayName?.split(' ')[0] || 'Explorer'}!
            </CardTitle>
            <CardDescription className="text-lg md:text-xl text-muted-foreground mt-2">
              Let's discover your unique career path.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="max-w-2xl mx-auto mb-8">
              This short quiz is designed to understand your personality, interests, and strengths. Based on your answers, our AI will generate a personalized roadmap of potential careers that you might love.
            </p>
            {user ? (
               <Button asChild size="lg">
                <Link href="/quiz/start">
                  Start the Quiz <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            ) : (
               <Button asChild size="lg">
                <Link href="/login">
                  Login to Start the Quiz <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
