'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter, Info, PlusCircle } from 'lucide-react';
import { format } from 'date-fns';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';


const blogPosts = [
  {
    slug: 'finding-your-passion',
    title: '5 Ways to Discover Your True Passion in High School',
    excerpt:
      "It's never too early to start exploring what you love. Here are five practical ways to start your journey of self-discovery.",
    author: 'Dr. Emily Carter',
    authorSlug: 'emily-carter',
    date: '2024-06-25',
    tags: ['Career Advice', 'Self-Discovery'],
  },
  {
    slug: 'tech-career-myths',
    title: 'Debunking Common Myths About Careers in Tech',
    excerpt:
      'The tech industry is booming, but many are held back by misconceptions. Let\'s clear the air on a few common myths.',
    author: 'Alex Rivera',
    authorSlug: 'alex-rivera',
    date: '2024-06-22',
    tags: ['Technology', 'Careers'],
  },
  {
    slug: 'importance-of-soft-skills',
    title: 'Why Soft Skills Are Your Secret Superpower',
    excerpt:
      "In a world focused on technical abilities, don't underestimate the power of soft skills. They might be the key to your success.",
    author: 'Maria Garcia',
    authorSlug: 'maria-garcia',
    date: '2024-06-18',
    tags: ['Skills', 'Career Advice'],
  },
];

// A component to safely format dates on the client
const ClientFormattedDate = ({ dateString }: { dateString: string }) => {
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    // Parsing with a time ensures it's interpreted consistently across timezones
    const date = new Date(dateString + 'T00:00:00');
    setFormattedDate(format(date, 'MMMM d, yyyy'));
  }, [dateString]);

  // Render a placeholder or nothing until the client-side formatting is done
  return <>{formattedDate || '...'}</>;
};

function MentorActions() {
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
    <div className="max-w-4xl mx-auto mb-8 space-y-4">
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Mentor View</AlertTitle>
          <AlertDescription>
            You are viewing the blog as a mentor. Use these articles to understand student perspectives, or contribute your own.
          </AlertDescription>
        </Alert>
        <div className="flex justify-end">
            <Button asChild>
                <Link href="/blog/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create New Post
                </Link>
            </Button>
        </div>
    </div>
  );
}

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('latest');

  const filteredAndSortedPosts = useMemo(() => {
    const filtered = blogPosts.filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return filtered.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      if (sortOption === 'latest') {
        return dateB - dateA;
      } else {
        return dateA - dateB;
      }
    });
  }, [searchTerm, sortOption]);

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <MentorActions />
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          The Dream Bridge Blog
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Insights and advice on career guidance, skill development, and the
          future of work.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-12 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search articles..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <Select value={sortOption} onValueChange={setSortOption}>
            <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="latest">Sort by: Latest</SelectItem>
                <SelectItem value="oldest">Sort by: Oldest</SelectItem>
            </SelectContent>
            </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredAndSortedPosts.map((post) => {
          const image = PlaceHolderImages.find(
            (img) => img.id === `blog-image-${post.slug}`
          );
          const authorImage = PlaceHolderImages.find(
            (img) => img.id === `author-image-${post.slug}`
          );
          return (
            <Card
              key={post.slug}
              className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {image && (
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="aspect-video relative">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      fill
                      className="object-cover"
                    />
                  </div>
                </Link>
              )}
              <CardHeader>
                <div className="flex gap-2 mb-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <CardTitle>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </CardTitle>
                <CardDescription className="pt-2">
                  {post.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow"></CardContent>
              <CardFooter>
                <div className="flex items-center gap-3 w-full">
                  <Avatar>
                    <AvatarImage src={authorImage?.imageUrl} />
                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">
                    <p className="font-semibold">{post.author}</p>
                    <p className="text-muted-foreground">
                       <ClientFormattedDate dateString={post.date} />
                    </p>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="ml-auto text-sm font-semibold text-primary hover:underline"
                  >
                    Read More &rarr;
                  </Link>
                </div>
              </CardFooter>
            </Card>
          );
        })}
      </div>
      {filteredAndSortedPosts.length === 0 && (
          <div className="text-center col-span-full py-12">
            <p className="text-muted-foreground">No articles found matching your search.</p>
          </div>
      )}
    </div>
  );
}
