'use client';

import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

const careerPaths = [
  { slug: 'software-engineer', title: 'Software Engineer' },
  { slug: 'graphic-designer', title: 'Graphic Designer' },
  { slug: 'data-scientist', title: 'Data Scientist' },
  { slug: 'product-manager', title: 'Product Manager' },
  { slug: 'digital-marketer', title: 'Digital Marketer' },
  { slug: 'doctor', title: 'Doctor' },
  { slug: 'architect', title: 'Architect' },
  { slug: 'teacher', title: 'Teacher' },
  { slug: 'chef', title: 'Chef' },
  { slug: 'journalist', title: 'Journalist' },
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

      <div className="max-w-xl mx-auto mb-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search for topics, skills, or careers..."
            className="pl-10"
          />
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-semibold">
              Select a Career Path to Find Resources
            </AccordionTrigger>
            <AccordionContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {careerPaths.map((career) => (
                  <Link
                    key={career.slug}
                    href={`/learning-library/${career.slug}`}
                    className="block p-4 border rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    {career.title}
                  </Link>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
