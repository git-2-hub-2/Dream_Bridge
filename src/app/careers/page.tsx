
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { careerTreeData } from '@/lib/career-tree-data';

export default function CareerPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredData =
    searchTerm.trim() === ''
      ? careerTreeData
      : careerTreeData
          .map((category) => {
            const filteredCareers = category.careers.filter((career) =>
              career.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
            // Also check if the category name itself matches
            if (category.name.toLowerCase().includes(searchTerm.toLowerCase())) {
              return category; // Include the whole category if the name matches
            }
            return {
              ...category,
              careers: filteredCareers,
            };
          })
          .filter(
            (category) =>
              category.careers.length > 0 ||
              category.name.toLowerCase().includes(searchTerm.toLowerCase())
          );
  
  const domainsToShow = showAll ? filteredData : filteredData.slice(0, 8);

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          Careers
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Explore different fields and find the career path that inspires you.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-16">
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

      {domainsToShow.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {domainsToShow.map((category) => (
            <Card key={category.name} className="flex flex-col">
              <CardContent className="p-4 flex flex-col items-center text-center">
                <h2 className="font-semibold text-lg text-primary">{category.name}</h2>
                {category.careers.length > 0 ? (
                  <div className="mt-4 w-full space-y-2">
                    {category.careers.map((career) => (
                      <Button asChild variant="link" key={career.slug} className="block w-full">
                        <Link href={`/careers/${career.slug}`}>
                          {career.title}
                        </Link>
                      </Button>
                    ))}
                  </div>
                ) : (
                    <p className="text-sm text-muted-foreground mt-2">More careers coming soon.</p>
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
    </div>
  );
}
