
'use client';

import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { Loader2, User, BookOpen, Globe, Map, Sparkles, ArrowRight, BrainCircuit, Briefcase } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PolarGrid, PolarAngleAxis, RadialBar, RadialBarChart } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';


export default function DashboardPage() {
  const { user, isUserLoading, userError } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const roadmapsQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return collection(firestore, 'users', user.uid, 'career_roadmaps');
  }, [user, firestore]);

  const quizResponsesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return collection(firestore, 'users', user.uid, 'personality_quiz_responses');
  }, [user, firestore]);

  const { data: roadmaps, isLoading: isLoadingRoadmaps } = useCollection(roadmapsQuery);
  const { data: quizResponses, isLoading: isLoadingQuiz } = useCollection(quizResponsesQuery);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const latestRoadmap = useMemo(() => {
    if (!roadmaps || roadmaps.length === 0) return null;
    // Assuming roadmaps are sorted by date, with the latest first.
    // If not, you might need to sort them here.
    return roadmaps.sort((a, b) => new Date(b.generationDate).getTime() - new Date(a.generationDate).getTime())[0];
  }, [roadmaps]);
  
   const { userSkillsChartData, userSkillsList, userSkillsCount, chartConfig } = useMemo(() => {
    const defaultChartConfig = {
      skills: {
        label: 'Skills',
        color: 'hsl(var(--chart-1))',
      },
    } satisfies ChartConfig;

    if (!quizResponses || quizResponses.length === 0) {
      return { userSkillsChartData: [], userSkillsList: [], userSkillsCount: 0, chartConfig: defaultChartConfig };
    }

    const skillResponses = quizResponses.filter(r => r.questionId === 'skills' || r.category === 'skill');
    const skills = [...new Set(skillResponses.map(r => r.response))]; // Ensure unique skills
    
    // Assign a consistent value for the radial chart and a color
    const chartData = skills.map((skill, index) => ({
      name: skill,
      value: 100, // Use a consistent value for a clean radial look
      fill: `hsl(var(--chart-${(index % 5) + 1}))` // Cycle through 5 chart colors
    }));

    const dynamicConfig: ChartConfig = skills.reduce((acc, skill, index) => {
        const formattedSkillId = skill.toLowerCase().replace(/[^a-z0-9]/g, '');
        if (formattedSkillId) {
            acc[formattedSkillId] = {
                label: skill,
                color: `hsl(var(--chart-${(index % 5) + 1}))`
            };
        }
        return acc;
    }, {} as ChartConfig);
    
    return { 
        userSkillsChartData: chartData, 
        userSkillsList: skills,
        userSkillsCount: skills.length,
        chartConfig: dynamicConfig
    };
  }, [quizResponses]);


  if (isUserLoading || !user || isLoadingRoadmaps || isLoadingQuiz || isUserDataLoading) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  if (userError) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <p className="text-destructive-foreground">Error loading user data.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="space-y-2 mb-12">
        <h1 className="text-3xl font-bold font-headline">Welcome to your Dashboard!</h1>
        <p className="text-muted-foreground">Here you can see your progress and manage your account.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left column for profile */}
        <div className="md:col-span-1 space-y-8">
          <Card>
            <CardContent className="pt-6 flex flex-col items-center text-center">
               <Avatar className="h-24 w-24 mb-4">
                 <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                 <AvatarFallback className="text-3xl">
                   {user.displayName?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase() || 'U'}
                 </AvatarFallback>
               </Avatar>
              <h2 className="text-2xl font-bold">{user.displayName}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
                <CardTitle className="text-lg">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
                 <div className="flex items-center gap-3">
                    <Briefcase className="h-5 w-5 text-primary" />
                    <div>
                        <p className="font-semibold">Profile Type</p>
                        <p className="text-muted-foreground capitalize">{userData?.userType || 'Not Set'}</p>
                    </div>
                </div>
                 <div className="flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <div>
                        <p className="font-semibold">Currently Pursuing</p>
                        <p className="text-muted-foreground">{userData?.currentlyPursuing || 'Not Set'}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-primary" />
                    <div>
                        <p className="font-semibold">Language</p>
                        <p className="text-muted-foreground">{userData?.language || 'Not Set'}</p>
                    </div>
                </div>
                 <div className="flex items-center gap-3">
                    <Map className="h-5 w-5 text-primary" />
                    <div>
                        <p className="font-semibold">Country</p>
                        <p className="text-muted-foreground">{userData?.country || 'Not Set'}</p>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>

        {/* Right column for skills and careers */}
        <div className="md:col-span-2 space-y-8">
           <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BrainCircuit className="h-6 w-6 text-primary"/> Your {userSkillsCount > 0 ? `${userSkillsCount} ` : ''}Top Skills</CardTitle>
              <CardDescription>
                {userSkillsCount > 0 ? `These are your strengths identified from the quiz.` : `Take the quiz to discover your top skills!`}
              </CardDescription>
            </CardHeader>
            <CardContent>
                {userSkillsCount > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px]">
                            <RadialBarChart
                                data={userSkillsChartData}
                                startAngle={90}
                                endAngle={-270}
                                innerRadius="30%"
                                outerRadius="80%"
                            >
                                <PolarGrid gridType="circle" />
                                <PolarAngleAxis type="number" domain={[0, 100]} dataKey="value" tick={false} />
                                <RadialBar dataKey="value" background cornerRadius={5} />
                                 <ChartTooltip
                                    cursor={false}
                                    content={<ChartTooltipContent
                                      formatter={(value, name, payload) => payload.payload.name}
                                      hideIndicator
                                    />}
                                />
                            </RadialBarChart>
                        </ChartContainer>
                        <div>
                            <ul className="space-y-2 text-sm">
                                {userSkillsList.map((skill, index) => (
                                    <li key={skill} className="flex items-center gap-2">
                                        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: `hsl(var(--chart-${(index % 5) + 1}))` }} />
                                        <span className="font-medium">{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ) : (
                     <div className="text-center py-8">
                        <p className="text-muted-foreground mb-4">You haven't taken the quiz yet. Discover your skills!</p>
                        <Button asChild>
                            <Link href="/quiz">Take the Quiz</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
           </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Sparkles className="h-6 w-6 text-primary"/> Recommended Career Paths</CardTitle>
              <CardDescription>Based on your quiz results, here are some career paths you might enjoy.</CardDescription>
            </CardHeader>
            <CardContent>
              {latestRoadmap && latestRoadmap.roadmapData.careerPaths && latestRoadmap.roadmapData.careerPaths.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {latestRoadmap.roadmapData.careerPaths.map((path: any) => (
                    <Link href={`/careers/${path.slug}`} key={path.slug} className="block group">
                        <Card className="h-full hover:shadow-md transition-shadow">
                            <CardHeader>
                                <CardTitle className="text-lg">{path.title}</CardTitle>
                                <CardDescription>{path.description}</CardDescription>
                            </CardHeader>
                            <CardFooter>
                                 <span className="text-sm font-semibold text-primary group-hover:underline">
                                    Explore Path <ArrowRight className="inline-block ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </span>
                            </CardFooter>
                        </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">You haven't generated any roadmaps yet. Take the quiz to see your recommended careers!</p>
                    <Button asChild>
                        <Link href="/quiz">Take the Quiz</Link>
                    </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
