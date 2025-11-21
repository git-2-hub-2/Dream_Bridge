import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Video, FileText, GraduationCap, BookOpen, ChevronLeft } from 'lucide-react';

const careerResources: Record<string, any> = {
  'software-engineer': {
    title: 'Software Engineer',
    resources: [
      {
        title: 'Python for Everybody - Full Course',
        type: 'Playlist',
        icon: Video,
        description: 'A comprehensive playlist from freeCodeCamp covering the fundamentals of Python.',
        link: 'https://www.youtube.com/playlist?list=PLWKjhJtqVAbnqBxcdjVGgT3uVR10CQv7V',
      },
      {
        title: 'Harvard CS50: Introduction to Computer Science',
        type: 'Course',
        icon: GraduationCap,
        description: 'One of the most popular introductory courses in computer science, available for free.',
        link: 'https://www.edx.org/course/introduction-computer-science-harvardx-cs50x',
      },
      {
        title: 'Roadmap.sh - Backend Developer',
        type: 'Article',
        icon: FileText,
        description: 'A detailed visual roadmap of the skills and technologies needed to become a backend developer.',
        link: 'https://roadmap.sh/backend',
      },
       {
        title: 'Finding Your Passion',
        type: 'Blog',
        icon: BookOpen,
        description: 'Read our blog post on discovering your passion in high school.',
        link: '/blog/finding-your-passion',
      },
    ],
  },
  'graphic-designer': {
    title: 'Graphic Designer',
    resources: [
       {
        title: 'Graphic Design Basics',
        type: 'Playlist',
        icon: Video,
        description: 'A great series from GCFLearnFree.org covering the fundamentals of design.',
        link: 'https://www.youtube.com/playlist?list=PLpQQipWcxwt8vSDRyK6H-iT3gT_9fU-CG',
      },
       {
        title: 'Canva Design School',
        type: 'Course',
        icon: GraduationCap,
        description: 'Learn design with free courses and tutorials from Canva.',
        link: 'https://www.canva.com/designschool/',
      },
    ]
  }
  // Add more career resources here as needed
};

const getCareerResources = (slug: string) => {
  return careerResources[slug] || { title: 'No resources found', resources: [] };
};

type Resource = {
  title: string;
  type: string;
  icon: React.ElementType;
  description: string;
  link: string;
};

const ResourceCard = ({ resource }: { resource: Resource }) => (
  <Card className="flex flex-col">
    <CardHeader className="flex-row gap-4 items-center">
      <resource.icon className="h-8 w-8 text-primary" />
      <div>
        <CardTitle>{resource.title}</CardTitle>
        <CardDescription>{resource.type}</CardDescription>
      </div>
    </CardHeader>
    <CardContent className="flex-grow">
      <p className="text-muted-foreground text-sm">{resource.description}</p>
    </CardContent>
    <CardFooter>
      <a href={resource.link} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:underline">
        View Resource &rarr;
      </a>
    </CardFooter>
  </Card>
);


export default function CareerResourcesPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const { title, resources } = getCareerResources(slug);

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
        <Link href="/learning-library" className="inline-flex items-center text-sm text-primary mb-6 hover:underline">
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back to Learning Library
        </Link>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          Resources for {title}
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          A curated list of videos, articles, and courses to get you started.
        </p>
      </div>

      {resources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((res: Resource) => (
            <ResourceCard key={res.title} resource={res} />
          ))}
        </div>
      ) : (
        <div className="text-center text-muted-foreground">
            <p>We're still gathering resources for this career path. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
