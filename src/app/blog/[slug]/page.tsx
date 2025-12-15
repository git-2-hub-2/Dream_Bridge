
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronLeft } from 'lucide-react';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';


const getPostData = (slug: string) => {
  const posts = [
    {
      slug: 'finding-your-passion',
      title: '5 Ways to Discover Your True Passion in High School',
      author: 'Dr. Emily Carter',
      authorRole: 'Career Counselor',
      date: '2024-06-25',
      tags: ['Career Advice', 'Self-Discovery'],
      content: `
        <p>It's never too early to start exploring what you love. High school is a fantastic time to try new things and figure out what truly excites you. Here are five practical ways to start your journey of self-discovery and find your passion.</p>
        <h3 class="font-bold text-xl my-4">1. Join Different Clubs</h3>
        <p>Your school offers a variety of clubs, from robotics to debate to drama. Each one is a mini-world of new skills and people. Join a few that sound interesting, even if you're not sure you'll be good at them. The goal is to explore, not to be perfect.</p>
        <h3 class="font-bold text-xl my-4">2. Volunteer in Your Community</h3>
        <p>Volunteering exposes you to real-world problems and the satisfaction of helping others. Whether you're helping at an animal shelter, a local library, or a community garden, you'll learn valuable skills and might uncover a passion for service.</p>
        <h3 class="font-bold text-xl my-4">3. Talk to People</h3>
        <p>Interview your parents, neighbors, and family friends about their jobs. Ask them what they love about their work, what they find challenging, and how they got there. Their stories can provide inspiration and open your eyes to careers you never knew existed.</p>
        <h3 class="font-bold text-xl my-4">4. Start a Small Project</h3>
        <p>Do you like to write? Start a blog. Are you into coding? Try building a simple app. Love art? Create an online portfolio. A personal project is a low-pressure way to dive deep into a subject and see if you enjoy the process.</p>
        <h3 class="font-bold text-xl my-4">5. Take Online Courses</h3>
        <p>The internet is full of free or low-cost courses on almost any topic imaginable. Platforms like Khan Academy, Coursera, or even YouTube offer amazing resources to learn a new skill, from coding to graphic design. This allows you to explore an interest without a big commitment.</p>
        <p class="mt-6">Remember, finding your passion is a journey, not a destination. Be patient with yourself, stay curious, and enjoy the process of discovering what makes you tick!</p>
      `,
    },
     {
      slug: 'tech-career-myths',
      title: 'Debunking Common Myths About Careers in Tech',
      author: 'Alex Rivera',
      authorRole: 'Software Engineer',
      date: '2024-06-22',
      tags: ['Technology', 'Careers'],
      content: `
        <p>The tech industry is booming, but many students are held back by common misconceptions. Let's debunk a few of them!</p>
        <h3 class="font-bold text-xl my-4">Myth 1: You have to be a math genius.</h3>
        <p>While some roles in tech are math-heavy (like data science or cryptography), many are not! Roles in UX/UI design, project management, and front-end development rely more on creativity, logic, and communication skills.</p>
        <h3 class="font-bold text-xl my-4">Myth 2: You need a computer science degree from a top university.</h3>
        <p>While a formal education is valuable, the tech industry is increasingly skills-based. Many successful professionals are self-taught or come from coding bootcamps. A strong portfolio of projects can often speak louder than a degree.</p>
        <h3 class="font-bold text-xl my-4">Myth 3: Tech is all about coding in a dark room.</h3>
        <p>This is a movie trope! Modern tech development is highly collaborative. Engineers, designers, and product managers work together in teams, brainstorming ideas and solving problems. Communication is a key skill.</p>
      `
    },
    {
      slug: 'importance-of-soft-skills',
      title: 'Why Soft Skills Are Your Secret Superpower',
      author: 'Maria Garcia',
      authorRole: 'HR Manager',
      date: '2024-06-18',
      tags: ['Skills', 'Career Advice'],
      content: `
        <p>In a world focused on technical abilities, don't underestimate the power of soft skills. These are the personal attributes that enable you to interact effectively and harmoniously with other people.</p>
        <h3 class="font-bold text-xl my-4">What are soft skills?</h3>
        <p>They include communication, teamwork, problem-solving, time management, and adaptability. Unlike hard skills (like coding or speaking a foreign language), they are not tied to a specific job.</p>
        <h3 class="font-bold text-xl my-4">Why do they matter?</h3>
        <p>Employers consistently rank soft skills as one of the most important factors when hiring. A person with strong technical skills but poor communication might struggle in a team environment. Someone who is adaptable and a good problem-solver is valuable in any role. They are the skills that help you navigate the workplace and grow in your career, no matter what field you choose.</p>
      `
    },
  ];
  const post = posts.find((p) => p.slug === slug);
  const image = PlaceHolderImages.find(
    (img) => img.id === `blog-image-${slug}`
  );
  const authorImage = PlaceHolderImages.find(
    (img) => img.id === `author-image-${slug}`
  );
  return { post, image, authorImage };
};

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


export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const { post, image, authorImage } = getPostData(params.slug);

  if (!post) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h1 className="text-4xl font-bold">Post not found</h1>
        <Link href="/blog" className="mt-4 inline-block text-primary">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 md:py-16 px-4 md:px-6 max-w-4xl">
      <article>
        <header className="mb-8">
           <Link href="/blog" className="inline-flex items-center text-sm text-primary mb-4 hover:underline">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to all posts
          </Link>
          <div className="space-y-2">
            <div className="flex gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
          </div>
           {image && (
             <div className="mt-6 w-full h-auto aspect-video relative rounded-xl overflow-hidden">
                <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                fill
                className="object-cover"
                />
            </div>
          )}
          <div className="mt-6 flex items-center gap-4">
            <Avatar>
              <AvatarImage src={authorImage?.imageUrl} />
              <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{post.author}</p>
              <p className="text-sm text-muted-foreground">
                {post.authorRole} &middot; <ClientFormattedDate dateString={post.date} />
              </p>
            </div>
          </div>
        </header>

        <div
          className="prose dark:prose-invert max-w-none text-lg"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </div>
  );
}
