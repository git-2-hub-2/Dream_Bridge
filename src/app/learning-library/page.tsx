import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Search, Video, FileText, GraduationCap } from 'lucide-react';

const resources = {
  technology: [
    {
      title: 'Intro to Python for Beginners',
      type: 'Video',
      icon: Video,
      description: 'A 1-hour crash course on the fundamentals of Python programming.',
      link: '#',
    },
    {
      title: 'What is an Algorithm?',
      type: 'Article',
      icon: FileText,
      description: 'A simple explanation of algorithms and why they are important in computer science.',
      link: '#',
    },
    {
      title: 'Build Your First Website with HTML & CSS',
      type: 'Course',
      icon: GraduationCap,
      description: 'A free, interactive course that walks you through creating a simple webpage.',
      link: '#',
    },
    {
      title: 'The Magic of AI',
      type: 'Video',
      icon: Video,
      description: 'Explore the basics of Artificial Intelligence and Machine Learning in this fun animated video.',
      link: '#',
    },
  ],
  arts: [
    {
      title: 'Digital Drawing for Absolute Beginners',
      type: 'Course',
      icon: GraduationCap,
      description: 'Learn the tools and techniques to start creating digital art on your computer or tablet.',
      link: '#',
    },
    {
      title: 'The Elements of Storytelling',
      type: 'Article',
      icon: FileText,
      description: 'Discover the key components that make a great story, from character to plot.',
      link: '#',
    },
    {
        title: 'Music Theory Basics',
        type: 'Video',
        icon: Video,
        description: 'An engaging video series that demystifies music theory for beginners.',
        link: '#',
    },
  ],
  science: [
    {
      title: 'The Amazing World of Cells',
      type: 'Video',
      icon: Video,
      description: 'An animated journey inside a cell to discover its different parts and functions.',
      link: '#',
    },
    {
      title: 'Kitchen Chemistry Experiments',
      type: 'Article',
      icon: FileText,
      description: 'Fun and safe science experiments you can do at home using common kitchen ingredients.',
      link: '#',
    },
    {
      title: 'Introduction to the Solar System',
      type: 'Course',
      icon: GraduationCap,
      description: 'Explore the planets, moons, and other celestial bodies in our cosmic neighborhood.',
      link: '#',
    },
  ],
};

type Resource = (typeof resources.technology)[0];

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
      <Link href={resource.link} className="text-sm font-semibold text-primary hover:underline">
        View Resource &rarr;
      </Link>
    </CardFooter>
  </Card>
);

export default function LearningLibraryPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          Learning Library
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Explore resources curated to help you learn new skills and discover
          your passions.
        </p>
      </div>

      <div className="max-w-xl mx-auto mb-12">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search for topics, skills, or careers..."
            className="pl-10"
          />
        </div>
      </div>

      <Tabs defaultValue="technology" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto mb-8">
          <TabsTrigger value="technology">Technology</TabsTrigger>
          <TabsTrigger value="arts">Arts</TabsTrigger>
          <TabsTrigger value="science">Science</TabsTrigger>
        </TabsList>

        <TabsContent value="technology">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.technology.map((res) => (
              <ResourceCard key={res.title} resource={res} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="arts">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.arts.map((res) => (
              <ResourceCard key={res.title} resource={res} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="science">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.science.map((res) => (
              <ResourceCard key={res.title} resource={res} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
