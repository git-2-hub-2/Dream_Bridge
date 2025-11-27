
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { careerTreeData } from '@/lib/career-tree-data';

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

  const topCategories = filteredData.filter(c => ['Healthcare', 'Technology'].includes(c.name));
  const bottomCategories = filteredData.filter(c => ['Education', 'Business'].includes(c.name));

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

      {filteredData.length > 0 ? (
        <div className="relative flex flex-col items-center space-y-16">
          {/* Central 'Career' Node */}
          <Card className="bg-primary text-primary-foreground font-bold text-2xl w-64 text-center z-10 shadow-lg">
            <CardContent className="p-4">
              CAREER
            </CardContent>
          </Card>
          {/* Main vertical line */}
          <div className="absolute top-0 left-1/2 w-0.5 h-full bg-border -translate-x-1/2"></div>

          {/* Top Row Categories */}
          <div className="w-full grid grid-cols-2 gap-x-24 z-10 relative">
            {topCategories.map(category => (
              <div key={category.name} className="relative flex flex-col items-center">
                {/* Connector from main vertical line */}
                <div className="absolute bottom-full left-1/2 w-0.5 h-16 bg-border"></div>
                <div className={`absolute bottom-full h-0.5 bg-border ${category.name === 'Healthcare' ? 'left-1/2 w-1/2' : 'right-1/2 w-1/2'}`}></div>

                <Card className={`bg-secondary w-56 text-center shadow-md`}>
                   <CardContent className="p-3 font-semibold text-secondary-foreground">{category.name}</CardContent>
                </Card>
                
                {/* Sub-careers */}
                {category.careers.length > 0 && (
                    <div className="mt-16 w-full grid grid-cols-2 gap-4 relative">
                        <div className="absolute bottom-full left-1/2 w-0.5 h-16 bg-border"></div>
                        <div className="absolute bottom-full left-0 w-full h-0.5 bg-border"></div>
                        {category.careers.map(career => (
                            <div key={career.slug} className="relative flex flex-col items-center">
                                <div className="absolute bottom-full w-0.5 h-8 bg-border"></div>
                                <Button asChild variant="outline" className="w-full shadow-sm hover:shadow-md">
                                <Link href={`/careers/${career.slug}`}>{career.title}</Link>
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Row Categories */}
          <div className="w-full grid grid-cols-2 gap-x-24 z-10 relative mt-8">
            {bottomCategories.map(category => (
               <div key={category.name} className="relative flex flex-col items-center">
                {/* Connector from main vertical line */}
                <div className="absolute bottom-full left-1/2 w-0.5 h-16 bg-border"></div>
                <div className={`absolute bottom-full h-0.5 bg-border ${category.name === 'Education' ? 'left-1/2 w-1/2' : 'right-1/2 w-1/2'}`}></div>

                <Card className={`bg-secondary w-56 text-center shadow-md`}>
                   <CardContent className="p-3 font-semibold text-secondary-foreground">{category.name}</CardContent>
                </Card>
                
                 {/* Sub-careers */}
                 {category.careers.length > 0 && (
                    <div className="mt-16 w-full grid grid-cols-2 gap-4 relative">
                        <div className="absolute bottom-full left-1/2 w-0.5 h-16 bg-border"></div>
                        <div className="absolute bottom-full left-0 w-full h-0.5 bg-border"></div>
                        {category.careers.map(career => (
                            <div key={career.slug} className="relative flex flex-col items-center">
                                <div className="absolute bottom-full w-0.5 h-8 bg-border"></div>
                                <Button asChild variant="outline" className="w-full shadow-sm hover:shadow-md">
                                <Link href={`/careers/${career.slug}`}>{career.title}</Link>
                                </Button>
                            </div>
                        ))}
                    </div>
                 )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center col-span-full py-12">
            <p className="text-muted-foreground">No careers found matching your search. Try a different term!</p>
        </div>
      )}
    </div>
  );
}
