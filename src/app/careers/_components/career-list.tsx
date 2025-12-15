
'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Career {
  title: string;
  slug: string;
}

interface CareerCategory {
  name: string;
  careers: Career[];
}

interface CareerListProps {
  careerTreeData: CareerCategory[];
}

export function CareerList({ careerTreeData }: CareerListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredData =
    searchTerm.trim() === ''
      ? careerTreeData
      : careerTreeData.filter(
          (category) =>
            category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            category.careers.some((career) =>
              career.title.toLowerCase().includes(searchTerm.toLowerCase())
            )
        );

  const visibleData = showAll ? filteredData : filteredData.slice(0, 8);

  return (
    <>
      <div className="max-w-2xl mx-auto mb-12">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search for any career or domain..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {visibleData.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {visibleData.map((category) => (
            <Card key={category.name} className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300 mb-4">
              <CardHeader>
                <CardTitle>{category.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col gap-2">
                 {category.careers.length > 0 ? (
                    category.careers.map((career) => (
                      <Button asChild variant="link" key={career.slug} className="justify-start p-0 h-auto">
                        <Link href={`/careers/${career.slug}`}>
                          {career.title}
                        </Link>
                      </Button>
                    ))
                 ) : (
                    <p className="text-sm text-muted-foreground">Careers coming soon.</p>
                 )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center col-span-full py-12">
          <p className="text-muted-foreground">
            No domains found matching your search. Try a different term!
          </p>
        </div>
      )}

      {!showAll && filteredData.length > 8 && (
        <div className="text-center mt-12">
          <Button onClick={() => setShowAll(true)} variant="outline">
            View All Domains
          </Button>
        </div>
      )}
    </>
  );
}
