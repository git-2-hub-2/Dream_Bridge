import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Puzzle,
  LayoutDashboard,
  Users,
  CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');
const featureQuizImage = PlaceHolderImages.find(
  (img) => img.id === 'feature-quiz'
);
const featureDashboardImage = PlaceHolderImages.find(
  (img) => img.id === 'feature-dashboard'
);
const featureCommunityImage = PlaceHolderImages.find(
  (img) => img.id === 'feature-community'
);
const testimonial1Image = PlaceHolderImages.find(
  (img) => img.id === 'testimonial-1'
);
const testimonial2Image = PlaceHolderImages.find(
  (img) => img.id === 'testimonial-2'
);

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary-foreground dark:text-primary">
              Find Your Future, Today.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              CareerCompass helps young minds discover their passion and potential.
              Our quiz-based platform provides a personalized roadmap for a
              successful future.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="font-bold">
                <Link href="/quiz">
                  Take the Free Quiz <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="font-bold">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover -z-10 opacity-10"
          />
        )}
      </section>

      <section id="features" className="w-full py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                Key Features
              </div>
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
                A Compass for Every Student
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                We provide powerful, easy-to-use tools to help students,
                teachers, and schools navigate the world of careers.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-col items-center text-center">
                <div className="rounded-full bg-primary p-4">
                  <Puzzle className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="font-headline mt-4">
                  AI-Powered Quiz
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                Our fun and engaging personality quiz generates a personalized
                career roadmap for early-schoolers.
              </CardContent>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-col items-center text-center">
                <div className="rounded-full bg-primary p-4">
                  <LayoutDashboard className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="font-headline mt-4">
                  Analytics Dashboard
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                Role-based dashboards for students, teachers, and schools to
                track progress and gain insights.
              </CardContent>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="flex flex-col items-center text-center">
                <div className="rounded-full bg-primary p-4">
                  <Users className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="font-headline mt-4">
                  Community & Support
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground">
                Connect with professionals and educators, with multilingual
                support for all users.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="w-full py-16 md:py-24 lg:py-32 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                How It Works
              </div>
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
                Your Journey in 3 Simple Steps
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Getting started with CareerCompass is as easy as one, two,
                three.
              </p>
            </div>
          </div>
          <div className="mx-auto grid gap-12 pt-12 lg:grid-cols-3 lg:gap-16">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                1
              </div>
              <h3 className="mt-4 text-xl font-headline font-bold">
                Take the Quiz
              </h3>
              <p className="mt-2 text-muted-foreground">
                Answer a few simple questions about your personality, interests,
                and skills. It only takes a few minutes!
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                2
              </div>
              <h3 className="mt-4 text-xl font-headline font-bold">
                Get Your Roadmap
              </h3>
              <p className="mt-2 text-muted-foreground">
                Our AI analyzes your answers to create a unique career roadmap
                with suggested paths.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                3
              </div>
              <h3 className="mt-4 text-xl font-headline font-bold">
                Explore & Grow
              </h3>
              <p className="mt-2 text-muted-foreground">
                Use your dashboard to explore careers, track your progress, and
                connect with mentors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="w-full py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-center">
            Loved by Students and Educators
          </h2>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 pt-12 sm:grid-cols-2">
            <Card className="bg-card">
              <CardContent className="pt-6">
                <blockquote className="text-lg leading-relaxed">
                  “CareerCompass opened my eyes to so many careers I never knew
                  existed! The quiz was fun and the roadmap is super helpful.”
                </blockquote>
              </CardContent>
              <CardFooter className="mt-4 flex items-center gap-4">
                {testimonial1Image && (
                  <Avatar>
                    <AvatarImage
                      src={testimonial1Image.imageUrl}
                      alt={testimonial1Image.description}
                      data-ai-hint={testimonial1Image.imageHint}
                    />
                    <AvatarFallback>S</AvatarFallback>
                  </Avatar>
                )}
                <div>
                  <p className="font-semibold">Sarah J., Student</p>
                  <p className="text-sm text-muted-foreground">8th Grade</p>
                </div>
              </CardFooter>
            </Card>
            <Card className="bg-card">
              <CardContent className="pt-6">
                <blockquote className="text-lg leading-relaxed">
                  “An invaluable tool for our school. The analytics dashboard
                  helps us guide our students more effectively than ever
                  before.”
                </blockquote>
              </CardContent>
              <CardFooter className="mt-4 flex items-center gap-4">
                {testimonial2Image && (
                  <Avatar>
                    <AvatarImage
                      src={testimonial2Image.imageUrl}
                      alt={testimonial2Image.description}
                      data-ai-hint={testimonial2Image.imageHint}
                    />
                    <AvatarFallback>M</AvatarFallback>
                  </Avatar>
                )}
                <div>
                  <p className="font-semibold">Mr. David Chen</p>
                  <p className="text-sm text-muted-foreground">
                    School Counselor
                  </p>
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-headline font-bold md:text-4xl/tight">
              Ready to Discover Your Path?
            </h2>
            <p className="mx-auto max-w-[600px] md:text-xl">
              Take the first step towards a future you're passionate about.
              Our quiz is free, quick, and made for you.
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm space-y-2">
            <Button asChild size="lg" variant="secondary" className="font-bold w-full">
              <Link href="/quiz">Start Your Journey Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
