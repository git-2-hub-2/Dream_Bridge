
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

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

  const filteredData =
    searchTerm.trim() === ''
      ? careerTreeData
      : careerTreeData
          .map((category) => {
            const filteredCareers = category.careers.filter((career) =>
              career.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
            if (
              category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              filteredCareers.length > 0
            ) {
              // If the category name matches, show all its careers, otherwise show only the filtered ones.
              return {
                ...category,
                careers: category.name.toLowerCase().includes(searchTerm.toLowerCase()) ? category.careers : filteredCareers,
              };
            }
            return null;
          })
          .filter((category): category is CareerCategory => category !== null);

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

      {filteredData.length > 0 ? (
        <div className="max-w-4xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {filteredData.map((category) => (
            <AccordionItem value={category.name} key={category.name}>
              <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                {category.name}
              </AccordionTrigger>
              <AccordionContent>
                {category.careers.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                    {category.careers.map((career) => (
                      <Button asChild variant="link" key={career.slug} className="justify-start">
                        <Link href={`/careers/${career.slug}`}>
                          {career.title}
                        </Link>
                      </Button>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground pt-2">
                    Careers in this domain will be added soon.
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        </div>
      ) : (
        <div className="text-center col-span-full py-12">
          <p className="text-muted-foreground">
            No domains found matching your search. Try a different term!
          </p>
        </div>
      )}
    </>
  );
}
