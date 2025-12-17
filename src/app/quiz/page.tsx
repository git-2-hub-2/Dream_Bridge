
'use client';

import Link from 'next/link';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { ArrowRight, Loader2, Sparkles, Compass, Map, MessagesSquare } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function QuizPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isUserDataLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }
  
  const isMentor = userData?.userType === 'mentor';

  return (
    <div className="py-12 md:py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-4xl mx-auto text-center shadow-lg">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl font-headline">
              Hello, {user?.displayName?.split(' ')[0] || (isMentor ? 'Mentor' : 'Explorer')}!
            </CardTitle>
            <CardDescription className="text-lg md:text-xl text-muted-foreground mt-2">
              {isMentor
                ? "Thank you for guiding the next generation."
                : "Let's discover your unique career path."
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="max-w-2xl mx-auto mb-8">
              {isMentor
                ? "This is where students take the career discovery quiz. As a mentor, your expertise is invaluable in the community forums where you can answer questions and share your experience."
                : "This short quiz is designed to understand your personality, interests, and strengths. Based on your answers, our AI will generate a personalized roadmap of potential careers that you might love."
              }
            </p>
            {user ? (
              isMentor ? (
                <Button asChild size="lg">
                  <Link href="/community">
                    Go to the Community Hub <MessagesSquare className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              ) : (
                <Button asChild size="lg">
                  <Link href="/quiz/interest">
                    To the quiz <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              )
            ) : (
              <Button asChild size="lg">
                <Link href="/login">
                  Login to Start <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            )}
          </CardContent>
        </Card>
        
        {!isMentor && (
          <section className="mt-16 md:mt-24">
              <div className="text-center mb-12">
                   <h2 className="text-3xl font-headline font-bold">Why Take the Quiz?</h2>
                   <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Our quiz is the first step towards a future you're excited about. Here's what you'll gain:</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                  <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary rounded-full mb-4">
                          <Sparkles className="h-8 w-8 text-primary-foreground"/>
                      </div>
                      <h3 className="text-xl font-semibold font-headline">Discover Your Passions</h3>
                      <p className="text-muted-foreground mt-2">Uncover hidden interests and strengths you might not have realized you have.</p>
                  </div>
                   <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary rounded-full mb-4">
                          <Map className="h-8 w-8 text-primary-foreground"/>
                      </div>
                      <h3 className="text-xl font-semibold font-headline">Get a Personalized Roadmap</h3>
                      <p className="text-muted-foreground mt-2">Receive AI-powered career suggestions that are tailored specifically to you.</p>
                  </div>
                   <div className="flex flex-col items-center text-center">
                      <div className="p-4 bg-primary rounded-full mb-4">
                          <Compass className="h-8 w-8 text-primary-foreground"/>
                      </div>
                      <h3 className="text-xl font-semibold font-headline">Explore with Clarity</h3>
                      <p className="text-muted-foreground mt-2">Gain a clear starting point for exploring careers, complete with detailed info and resources.</p>
                  </div>
              </div>
          </section>
        )}

      </div>
    </div>
  );
}
