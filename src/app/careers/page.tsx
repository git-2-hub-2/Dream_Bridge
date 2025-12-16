
'use client';

import { careerTreeData } from '@/lib/career-tree-data';
import { CareerList } from './_components/career-list';

export default function CareerPage() {
  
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
      <CareerList careerTreeData={careerTreeData} />
    </div>
  );
}
