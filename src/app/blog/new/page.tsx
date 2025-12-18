'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useDoc, useMemoFirebase, addDocumentNonBlocking } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

// Helper function to create a URL-friendly slug
const createSlug = (title: string) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove non-alphanumeric characters except spaces and hyphens
    .trim()
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-'); // Replace multiple hyphens with a single one
};


export default function NewPostPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [title, setTitle] = useState('');
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);


  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isUserDataLoading;

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/login?redirect=/blog/new');
      return;
    }
    if (!isLoading && userData) {
      if (userData.userType !== 'mentor') {
        router.replace('/blog');
      }
    }
  }, [user, userData, isLoading, router]);

  const handleSubmit = async (published: boolean) => {
    if (!firestore || !user || !userData || !title || !content || !excerpt) {
        toast({
            variant: "destructive",
            title: "Missing Fields",
            description: "Please fill out the Title, Excerpt, and Content fields.",
        });
        return;
    }

    setIsSubmitting(true);

    try {
        const slug = createSlug(title);
        const postsRef = collection(firestore, 'blog_posts');
        
        // In a real app, you would upload the thumbnail file to Firebase Storage
        // and get a download URL. For now, we'll use a placeholder.
        const thumbnailUrl = 'https://picsum.photos/seed/placeholder/1200/800';

        const postData = {
            title,
            slug,
            excerpt,
            content,
            thumbnailUrl,
            tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag),
            authorId: user.uid,
            authorName: user.displayName || 'Mentor',
            authorAvatar: user.photoURL || '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            published: published,
        };

        await addDocumentNonBlocking(postsRef, postData);

        toast({
            title: `Post ${published ? 'Published' : 'Saved'}!`,
            description: `Your post "${title}" has been successfully saved.`,
        });

        router.push('/blog');

    } catch (error: any) {
        console.error("Error creating post:", error);
        toast({
            variant: "destructive",
            title: "Error Creating Post",
            description: error.message || "An unexpected error occurred.",
        });
    } finally {
        setIsSubmitting(false);
    }
  };


  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <p className="ml-4">Verifying access...</p>
      </div>
    );
  }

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
            <CardTitle className="text-3xl font-headline">
              Create a New Blog Post
            </CardTitle>
            <CardDescription>
              Share your knowledge and experience with the community.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <Label htmlFor="title">Post Title</Label>
                <Input
                  id="title"
                  placeholder="e.g., A Day in the Life of a Software Engineer"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="thumbnail">Thumbnail Image</Label>
                <Input
                  id="thumbnail"
                  type="file"
                  onChange={(e) => setThumbnail(e.target.files ? e.target.files[0] : null)}
                  className="h-auto file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 file:rounded-md file:px-3 file:py-1.5 file:mr-4 file:border-none"
                />
                <p className="text-sm text-muted-foreground">
                  Upload an image that will appear at the top of your post.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea
                  id="excerpt"
                  placeholder="A short, catchy summary of your post."
                  className="min-h-[100px]"
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Full Content</Label>
                <Textarea
                  id="content"
                  placeholder="Write your full blog post here. You can use Markdown for formatting."
                  className="min-h-[300px]"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input
                  id="tags"
                  placeholder="e.g., Technology, Career Advice, Engineering"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                />
                <p className="text-sm text-muted-foreground">
                  Separate tags with commas.
                </p>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-end">
            <Button variant="outline" onClick={() => handleSubmit(false)} disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
              Save as Draft
            </Button>
            <Button className="ml-4" onClick={() => handleSubmit(true)} disabled={isSubmitting}>
               {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}
              Publish Post
            </Button>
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
