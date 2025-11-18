'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function DashboardPage() {
  const { user, isUserLoading, userError } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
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
    )
  }

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold font-headline">Welcome to your Dashboard, {user.displayName || 'User'}!</h1>
        <p className="text-muted-foreground">Here you can see your progress and manage your account.</p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>My Profile</CardTitle>
            <CardDescription>View and edit your personal information.</CardDescription>
          </CardHeader>
          <CardContent>
            <p><strong>Email:</strong> {user.email}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>My Career Roadmaps</CardTitle>
            <CardDescription>Access your generated career roadmaps.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">You haven't generated any roadmaps yet.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Settings</CardTitle>
            <CardDescription>Manage your account settings.</CardDescription>
          </CardHeader>
          <CardContent>
             <p className="text-muted-foreground">Account settings will be available here.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
