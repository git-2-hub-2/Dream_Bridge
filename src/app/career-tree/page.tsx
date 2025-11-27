
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, ArrowRight, Book, Code, Palette, Microscope } from 'lucide-react';
import { careerTreeData } from '@/lib/career-tree-data';

const iconMap = {
  Technology: <Code className="h-8 w-8 text-primary-foreground" />,
  Creative: <Palette className="h-8 w-8 text-primary-foreground" />,
  Science: <Microscope className="h-8 w-8 text-primary-foreground" />,
  Humanities: <Book className="h-8 w-8 text-primary-foreground" />,
};

export default function CareerTreePage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData =
    searchTerm.trim() === ''
      ? careerTreeData
      : careerTreeData
          .map((category) => ({
            ...category,
            careers: category.careers.filter((career) =>
              career.title.toLowerCase().includes(searchTerm.toLowerCase())
            ),
          }))
          .filter((category) => category.careers.length > 0);

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          The Career Tree
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Explore different fields and find the career path that inspires you.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-16">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search for any career..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-20">
        {filteredData.map((category) => (
          <div key={category.name} className="relative flex flex-col items-center">
            {/* Category Card - The Center of the Flowchart Node */}
            <Card className="max-w-sm mx-auto text-center z-10 relative shadow-lg">
              <CardHeader className="flex flex-col items-center">
                <div className="p-4 bg-primary rounded-full mb-2">
                    {iconMap[category.name as keyof typeof iconMap] || <Code className="h-8 w-8 text-primary-foreground" />}
                </div>
                <CardTitle className="font-headline text-2xl">{category.name}</CardTitle>
              </CardHeader>
            </Card>

            {/* Horizontal connecting line */}
             <div className="w-full h-1 bg-border mt-12 mb-12"></div>
            
            {/* Career Branches */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12 w-full">
                {category.careers.map((career) => (
                    <div key={career.slug} className="flex flex-col items-center text-center relative">
                         {/* Vertical line connecting career to the horizontal line */}
                        <div className="absolute bottom-full h-12 w-1 bg-border"></div>
                        <Button asChild variant="outline" className="w-full h-auto py-3 shadow-md hover:shadow-lg transition-shadow">
                            <Link href={`/careers/${career.slug}`}>
                                <div className="flex flex-col items-center">
                                    <span className="font-semibold">{career.title}</span>
                                    <ArrowRight className="h-4 w-4 mt-1 text-primary opacity-70" />
                                </div>
                            </Link>
                        </Button>
                    </div>
                ))}
            </div>
          </div>
        ))}
         {filteredData.length === 0 && (
          <div className="text-center col-span-full py-12">
            <p className="text-muted-foreground">No careers found matching your search. Try a different term!</p>
          </div>
        )}
      </div>
    </div>
  );
}
