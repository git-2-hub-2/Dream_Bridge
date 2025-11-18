import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function MyRoadmapPage() {
    return (
        <div>
            <div className="space-y-0.5">
                <h2 className="text-2xl font-bold tracking-tight font-headline">My Roadmap</h2>
                <p className="text-muted-foreground">
                    Your personalized career roadmap based on your quiz results.
                </p>
            </div>
            <Separator className="my-6" />
            <Card className="mt-6">
                <CardHeader>
                    <CardTitle>Your Journey Awaits</CardTitle>
                    <CardDescription>
                        It looks like you haven't generated a roadmap yet. Take our quick and fun quiz to discover career paths tailored just for you!
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Link href="/quiz">
                        <Button>Take the Quiz</Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    )
}