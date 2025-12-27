
'use client';

import { useMemo } from 'react';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useParams } from 'next/navigation';
import { Loader2, Briefcase, BookOpen, Map, Mail, Star, ExternalLink, ArrowLeft } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ProfilePage() {
  const params = useParams();
  const userId = Array.isArray(params.userId) ? params.userId[0] : params.userId;
  const { user: currentUser } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !userId) return null;
    return doc(firestore, 'users', userId);
  }, [firestore, userId]);
  
  const { data: userData, isLoading, error } = useDoc(userDocRef);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !userData) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h1 className="text-4xl font-bold">User Not Found</h1>
        <p className="text-muted-foreground mt-2">The profile you are looking for does not exist.</p>
        <Button asChild variant="outline" className="mt-6">
            <Link href="/community">
                <ArrowLeft className="mr-2 h-4 w-4"/>
                Back to Community
            </Link>
        </Button>
      </div>
    );
  }
  
  const isMentor = userData.userType === 'mentor';
  const isOwnProfile = currentUser?.uid === userId;

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
        <Card className="max-w-3xl mx-auto shadow-lg">
            <CardHeader className="bg-muted/30">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                     <Avatar className="h-28 w-28 border-4 border-background shadow-md">
                         <AvatarImage src={userData.photoURL || ''} alt={userData.firstName} />
                         <AvatarFallback className="text-5xl">
                           {userData.firstName?.charAt(0) || 'U'}
                         </AvatarFallback>
                     </Avatar>
                     <div className="text-center sm:text-left">
                        <CardTitle className="text-3xl font-headline">{userData.firstName} {userData.lastName}</CardTitle>
                        <CardDescription className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                             <Badge variant={isMentor ? 'default' : 'secondary'} className="capitalize">
                                {isMentor && <Star className="mr-1.5 h-3 w-3" />}
                                {userData.userType}
                            </Badge>
                             <span>·</span>
                             <span className="flex items-center gap-1.5"><Map className="h-4 w-4"/> {userData.country || 'Earth'}</span>
                        </CardDescription>
                     </div>
                     {isOwnProfile && (
                        <Button asChild size="sm" variant="outline" className="sm:ml-auto">
                            <Link href="/settings">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                Edit Profile
                            </Link>
                        </Button>
                     )}
                </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                    <div className="flex items-start gap-4">
                        <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                        <div>
                            <p className="font-semibold">Email</p>
                            <p className="text-muted-foreground">{userData.email}</p>
                        </div>
                    </div>

                    {isMentor ? (
                        <div className="flex items-start gap-4">
                            <Briefcase className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                            <div>
                                <p className="font-semibold">Area of Expertise</p>
                                <p className="text-muted-foreground">{userData.expertise || 'Not specified'}</p>
                            </div>
                        </div>
                    ) : (
                         <div className="flex items-start gap-4">
                            <BookOpen className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                            <div>
                                <p className="font-semibold">Currently Pursuing</p>
                                <p className="text-muted-foreground">{userData.currentlyPursuing || 'Not specified'}</p>
                            </div>
                        </div>
                    )}
                </div>

                {userData.about && (
                    <div>
                        <h3 className="font-semibold text-lg mb-2">About {userData.firstName}</h3>
                        <p className="text-muted-foreground whitespace-pre-wrap">{userData.about}</p>
                    </div>
                )}
            </CardContent>
        </Card>
    </div>
  );
}
