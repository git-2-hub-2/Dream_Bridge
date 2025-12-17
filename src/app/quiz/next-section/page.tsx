
'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, ArrowRight } from 'lucide-react';

function NextSectionContent() {
  const searchParams = useSearchParams();
  const fromSection = searchParams.get('from') || 'Previous';
  const toSection = searchParams.get('to') || 'Next';
  const nextPath = searchParams.get('next_path') || 'quiz';
  const answers = searchParams.get('answers') || '[]';

  const nextHref = {
      pathname: `/quiz/${nextPath}`,
      query: {
          answers,
      },
  }

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <Card className="max-w-2xl mx-auto text-center shadow-lg">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <CardTitle className="text-3xl font-headline">
              {fromSection} Section Complete!
            </CardTitle>
            <CardDescription className="text-lg">
              Your responses have been saved. You're one step closer to
              discovering your path!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Ready for the next step? Let's dive into the{' '}
              <strong>{toSection}</strong> section.
            </p>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Button asChild size="lg">
              <Link href={nextHref}>
                Start {toSection} Section <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}


export default function NextSectionPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <NextSectionContent />
        </Suspense>
    )
}
