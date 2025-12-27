'use client';

import { useState } from 'react';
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
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ClientOnlyDate } from '@/components/ui/ClientOnlyDate';

const samplePosts = [
  {
    slug: 'finding-your-passion',
    title: '5 Ways to Discover Your True Passion in High School',
    excerpt: 'High school is a fantastic time to try new things and figure out what truly excites you. Here are five practical ways to start your journey.',
    author: 'Dr. Emily Carter',
    authorRole: 'Career Counselor',
    date: '2024-06-25',
    tags: ['Career Advice', 'Self-Discovery'],
    thumbnailId: 'blog-image-finding-your-passion',
    authorAvatarId: 'author-image-finding-your-passion',
  },
  {
    slug: 'tech-career-myths',
    title: 'Debunking Common Myths About Careers in Tech',
    excerpt: 'The tech industry is booming, but many students are held back by common misconceptions. Let\'s debunk a few of them!',
    author: 'Alex Rivera',
    authorRole: 'Software Engineer',
    date: '2024-06-22',
    tags: ['Technology', 'Careers'],
    thumbnailId: 'blog-image-tech-career-myths',
    authorAvatarId: 'author-image-tech-career-myths',
  },
  {
    slug: 'importance-of-soft-skills',
    title: 'Why Soft Skills Are Your Secret Superpower',
    excerpt: 'In a world focused on technical abilities, don\'t underestimate the power of soft skills like communication, teamwork, and problem-solving.',
    author: 'Maria Garcia',
    authorRole: 'HR Manager',
    date: '2024-06-18',
    tags: ['Skills', 'Career Advice'],
    thumbnailId: 'blog-image-importance-of-soft-skills',
    authorAvatarId: 'author-image-importance-of-soft-skills',
  },
];

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState('latest');

  const getPostImage = (id: string) => PlaceHolderImages.find((img) => img.id === id);

  // Filtering and sorting logic can be expanded later
  const filteredAndSortedPosts = samplePosts
    .filter(
      (post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortOption === 'latest') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
    });

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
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
          const thumbnail = getPostImage(post.thumbnailId);
          const authorAvatar = getPostImage(post.authorAvatarId);

          return (
            <Card
              key={post.slug}
              className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {thumbnail && (
                <Link href={`/blog/${post.slug}`} className="block">
                    <div className="aspect-video relative">
                    <Image
                        src={thumbnail.imageUrl}
                        alt={thumbnail.description}
                        fill
                        className="object-cover"
                        data-ai-hint={thumbnail.imageHint}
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
                    <AvatarImage src={authorAvatar?.imageUrl} />
                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-sm">
                    <p className="font-semibold">{post.author}</p>
                    <p className="text-muted-foreground">
                        <ClientOnlyDate dateString={post.date} format="MMMM d, yyyy" />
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
    </div>
  );
}
