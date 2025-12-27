
'use client';

import { careerTreeData } from '@/lib/career-tree-data';
import { CareerList } from './_components/career-list';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { doc } from 'firebase/firestore';

function MentorCareersBanner() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isUserDataLoading;
  const isMentor = !isLoading && userData?.userType === 'mentor';

  if (!isMentor) return null;

  return (
    <Alert className="mb-8 max-w-4xl mx-auto">
      <Info className="h-4 w-4" />
      <AlertTitle>Mentor View</AlertTitle>
      <AlertDescription>
        You are viewing the careers library as a mentor. Use this page to understand the resources available to students and to prepare for discussions in the{' '}
        <Link href="/community" className="font-semibold underline">Community Hub</Link>.
      </AlertDescription>
    </Alert>
  );
}

export default function CareerPage() {
  
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <MentorCareersBanner />
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          Careers
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Explore different fields and find the career path that inspires you.
        </p>
      </div>
      <CareerList careerTreeData={careerTreeData} />
    </div>
  );
}
