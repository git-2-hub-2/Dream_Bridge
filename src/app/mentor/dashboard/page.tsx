
'use client';

import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Loader2, User, BookOpen, Globe, Map, Sparkles, ArrowRight, BrainCircuit, Briefcase, Star } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PolarGrid, PolarAngleAxis, RadialBar, RadialBarChart } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';


export default function MentorDashboardPage() {
  const { user, isUserLoading, userError } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);


  if (isUserLoading || !user || isUserDataLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (userError) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <p className="text-destructive-foreground">Error loading user data.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="space-y-2 mb-12">
        <h1 className="text-3xl font-bold font-headline">Welcome, Mentor!</h1>
        <p className="text-muted-foreground">This is your dashboard. (Content to be customized for mentors)</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left column for profile */}
        <div className="md:col-span-1 space-y-8">
          <Card>
            <CardContent className="pt-6 flex flex-col items-center text-center">
               <Avatar className="h-24 w-24 mb-4">
                 <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                 <AvatarFallback className="text-3xl">
                   {user.displayName?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase() || 'U'}
                 </AvatarFallback>
               </Avatar>
              <h2 className="text-2xl font-bold">{user.displayName}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <Badge className="mt-2" variant="secondary">Mentor</Badge>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
                <CardTitle className="text-lg">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                 <div className="flex items-center gap-3">
                    <Briefcase className="h-5 w-5 text-primary" />
                    <div>
                        <p className="font-semibold">Profile Type</p>
                        <p className="text-muted-foreground capitalize">{userData?.userType || 'Not Set'}</p>
                    </div>
                </div>
                 <div className="flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <div>
                        <p className="font-semibold">Expertise</p>
                        <p className="text-muted-foreground">{userData?.expertise || 'Not Set'}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Map className="h-5 w-5 text-primary" />
                    <div>
                        <p className="font-semibold">Country</p>
                        <p className="text-muted-foreground">{userData?.country || 'Not Set'}</p>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column for mentor-specific content */}
        <div className="md:col-span-2 space-y-8">
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="h-6 w-6 text-primary"/> Mentor Hub</CardTitle>
              <CardDescription>
                Here you will find tools and resources to help guide students.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">Mentor-specific features coming soon!</p>
                    <Button asChild>
                        <Link href="/community">Go to Community Hub</Link>
                    </Button>
                </div>
            </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
