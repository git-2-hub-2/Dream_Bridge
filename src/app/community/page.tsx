
'use client';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { Loader2, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import * as LucideIcons from 'lucide-react';

// Dynamically get the icon component from its name
const LucideIcon = ({ name, ...props }: { name: string } & LucideIcons.LucideProps) => {
  const Icon = (LucideIcons as any)[name];
  return Icon ? <Icon {...props} /> : <Users {...props} />;
};

export default function CommunityPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login?redirect=/community');
    }
  }, [user, isUserLoading, router]);

  const communitiesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'communities'));
  }, [firestore]);

  const {
    data: communities,
    isLoading: areCommunitiesLoading,
    error,
  } = useCollection(communitiesQuery);

  if (isUserLoading || areCommunitiesLoading) {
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

      {error && (
        <p className="text-center text-destructive">
          Error loading communities. Please try again later.
        </p>
      )}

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
