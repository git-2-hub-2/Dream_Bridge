
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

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
      : careerTreeData
          .map((category) => {
            const filteredCareers = category.careers.filter((career) =>
              career.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
            // Include category if its name matches or it has matching careers
            if (category.name.toLowerCase().includes(searchTerm.toLowerCase()) || filteredCareers.length > 0) {
              return {
                ...category,
                careers: filteredCareers, // Show only filtered careers under this category
              };
            }
            return null;
          })
          .filter((category): category is CareerCategory => category !== null);

  const domainsToShow = showAll ? filteredData : filteredData.slice(0, 8);

  return (
    <>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {domainsToShow.map((category) => (
            <Link
              href={`/careers/domain/${category.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
              key={category.name}
              className="block group"
            >
              <Card className="h-full hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <CardHeader>
                  <CardTitle>{category.name}</CardTitle>
                  <CardDescription>
                    {category.careers.length > 0
                      ? `${category.careers.length} careers`
                      : 'More careers coming soon'}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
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
