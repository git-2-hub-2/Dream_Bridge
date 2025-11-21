'use client';

import { useState } from 'react';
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

const allCareerPaths = [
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
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCareers, setFilteredCareers] = useState(allCareerPaths);

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);
    if (term.trim() === '') {
      setFilteredCareers(allCareerPaths);
    } else {
      const lowercasedTerm = term.toLowerCase();
      const filtered = allCareerPaths.filter(
        (career) =>
          career.title.toLowerCase().includes(lowercasedTerm) ||
          career.description.toLowerCase().includes(lowercasedTerm)
      );
      setFilteredCareers(filtered);
    }
  };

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
            placeholder="Search for a career path..."
            className="pl-10"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCareers.map((career) => (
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
      {filteredCareers.length === 0 && (
          <div className="text-center col-span-full py-12">
            <p className="text-muted-foreground">No career paths found matching your search.</p>
          </div>
        )}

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
