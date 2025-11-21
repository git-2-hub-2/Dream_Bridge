'use client';

import Link from 'next/link';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const careerPaths = [
  {
    slug: 'software-engineer',
    title: 'Software Engineer',
    description: 'Build the digital world, from apps to websites.',
  },
  {
    slug: 'graphic-designer',
    title: 'Graphic Designer',
    description: 'Create stunning visuals that communicate ideas.',
  },
  {
    slug: 'data-scientist',
    title: 'Data Scientist',
    description: 'Uncover insights from data to solve complex problems.',
  },
  {
    slug: 'product-manager',
    title: 'Product Manager',
    description: 'Lead the vision and strategy behind a product.',
  },
  {
    slug: 'digital-marketer',
    title: 'Digital Marketer',
    description: 'Connect with audiences online and grow brands.',
  },
  {
    slug: 'doctor',
    title: 'Doctor',
    description: 'Care for patients and improve community health.',
  },
];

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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {careerPaths.map((career) => (
          <Link
            href={`/learning-library/${career.slug}`}
            key={career.slug}
            className="block group"
          >
            <Card className="h-full hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <CardTitle>{career.title}</CardTitle>
                <CardDescription>{career.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <div className="text-center mt-12">
        <Button variant="outline" asChild>
          <Link href="/careers">
            Explore All Careers <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
