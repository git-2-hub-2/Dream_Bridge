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

const blogPosts = [
  {
    slug: 'finding-your-passion',
    title: '5 Ways to Discover Your True Passion in High School',
    excerpt:
      "It's never too early to start exploring what you love. Here are five practical ways to start your journey of self-discovery.",
    author: 'Dr. Emily Carter',
    authorSlug: 'emily-carter',
    date: 'June 25, 2024',
    tags: ['Career Advice', 'Self-Discovery'],
  },
  {
    slug: 'tech-career-myths',
    title: 'Debunking Common Myths About Careers in Tech',
    excerpt:
      'The tech industry is booming, but many are held back by misconceptions. Let\'s clear the air on a few common myths.',
    author: 'Alex Rivera',
    authorSlug: 'alex-rivera',
    date: 'June 22, 2024',
    tags: ['Technology', 'Careers'],
  },
  {
    slug: 'importance-of-soft-skills',
    title: 'Why Soft Skills Are Your Secret Superpower',
    excerpt:
      "In a world focused on technical abilities, don't underestimate the power of soft skills. They might be the key to your success.",
    author: 'Maria Garcia',
    authorSlug: 'maria-garcia',
    date: 'June 18, 2024',
    tags: ['Skills', 'Career Advice'],
  },
];

export default function BlogPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          The CareerCompass Blog
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Insights and advice on career guidance, skill development, and the
          future of work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => {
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
                    <p className="text-muted-foreground">{post.date}</p>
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
