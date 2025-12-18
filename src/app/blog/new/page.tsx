'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewPostPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isUserDataLoading;

  useEffect(() => {
    // If not loading and there's no user, redirect to login
    if (!isLoading && !user) {
      router.replace('/login?redirect=/blog/new');
      return;
    }
    // If not loading and we have user data, check the user type
    if (!isLoading && userData) {
      if (userData.userType !== 'mentor') {
        // If not a mentor, redirect to the blog page
        router.replace('/blog');
      }
    }
  }, [user, userData, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4">Verifying access...</p>
      </div>
    );
  }

  // Render this only if the user is a mentor
  if (userData?.userType === 'mentor') {
    return (
      <div className="container mx-auto py-12 px-4 md:px-6 max-w-3xl">
        <div className="mb-8">
            <Button asChild variant="ghost">
                <Link href="/blog">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to all posts
                </Link>
            </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-headline">Create a New Blog Post</CardTitle>
            <CardDescription>
              Share your knowledge and experience with the community.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Post Title</Label>
                <Input id="title" placeholder="e.g., A Day in the Life of a Software Engineer" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="thumbnail">Thumbnail Image</Label>
                <Input id="thumbnail" type="file" />
                <p className="text-sm text-muted-foreground">Upload an image that will appear at the top of your post.</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea id="excerpt" placeholder="A short, catchy summary of your post." className="min-h-[100px]" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="content">Full Content</Label>
                <Textarea id="content" placeholder="Write your full blog post here. You can use Markdown for formatting." className="min-h-[300px]" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input id="tags" placeholder="e.g., Technology, Career Advice, Engineering" />
                <p className="text-sm text-muted-foreground">Separate tags with commas.</p>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-end">
             <Button>Save as Draft</Button>
             <Button className="ml-4">Publish Post</Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  // Fallback for the brief moment before redirection
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
      <Loader2 className="h-16 w-16 animate-spin text-primary" />
    </div>
  );
}
