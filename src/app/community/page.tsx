
'use client';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useUser } from '@/firebase';
import { Loader2, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import { careerTreeData } from '@/lib/career-tree-data';

// A mapping from category name to icon.
// We can expand this as needed.
const categoryIconMapping: Record<string, keyof typeof LucideIcons> = {
    'Business & Finance': 'Briefcase',
    'Technology & Engineering': 'Code',
    'Healthcare & Medicine': 'HeartPulse',
    'Education & Training': 'GraduationCap',
    'Arts, Media & Communication': 'Paintbrush',
    'Law & Public Policy': 'Scale',
    'Science & Research': 'FlaskConical',
    'Hospitality & Tourism': 'Plane',
    'Trades & Vocational Careers': 'Wrench',
    'Government & Civil Services': 'Landmark',
    'Agriculture & Environmental Studies': 'Leaf',
    'Sports & Recreation': 'Bike',
    'Social Work & Nonprofit Sector': 'Handshake',
    'Transportation & Logistics': 'Ship',
    'Energy & Utilities': 'Sun',
    'Fashion & Design': 'Palette',
};

// Dynamically get the icon component from its name
const LucideIcon = ({ name, ...props }: { name: string } & LucideIcons.LucideProps) => {
  const Icon = (LucideIcons as any)[name];
  return Icon ? <Icon {...props} /> : <Users {...props} />;
};

export default function CommunityPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login?redirect=/community');
    }
  }, [user, isUserLoading, router]);


  // We'll use the local careerTreeData for now to display communities.
  const communities = careerTreeData.map(category => ({
      id: category.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'),
      name: category.name,
      description: `Discuss careers in ${category.name}.`,
      icon: categoryIconMapping[category.name] || 'Users',
  }));

  if (isUserLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">
          Community Hub
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Connect with peers, ask questions, and learn from mentors in career
          fields that interest you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {communities?.map((community) => (
          <Link
            href={`/community/${community.id}`}
            key={community.id}
            className="group"
          >
            <Card className="h-full flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              <CardHeader className="flex-row items-center gap-4">
                <div className="p-3 bg-primary rounded-lg">
                  <LucideIcon
                    name={community.icon}
                    className="h-6 w-6 text-primary-foreground"
                  />
                </div>
                <div>
                  <CardTitle>{community.name}</CardTitle>
                  <CardDescription>{community.description}</CardDescription>
                </div>
              </CardHeader>
              <div className="flex-grow" />
              <div className="p-6 pt-0">
                  <span className="text-sm font-semibold text-primary group-hover:underline">
                      Join Discussion{' '}
                      <ArrowRight className="inline-block ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
