
'use client';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Puzzle,
  LayoutDashboard,
  Users,
  Code,
  Paintbrush,
  HeartPulse,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useLanguage } from '@/components/language-provider';
import { content } from '@/lib/home-content';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';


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
  const { language } = useLanguage();
  const pageContent = content[language];
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userData, isLoading: isUserDataLoading } = useDoc(userDocRef);

  const isLoading = isUserLoading || isUserDataLoading;
  const isMentor = !isLoading && userData?.userType === 'mentor';

  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl text-foreground dark:text-primary">
              {isMentor ? 'Guide the Next Generation' : pageContent.hero.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
             {isMentor ? 'Your expertise can make a world of difference. Connect with students, answer questions, and help shape the future.' : pageContent.hero.subtitle}
            </p>
            <div className="mt-8 flex justify-center gap-4">
               {isMentor ? (
                <>
                  <Button asChild size="lg" className="font-bold">
                    <Link href="/community">
                      Go to Community Hub <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="font-bold">
                    <Link href="/mentor/dashboard">Your Dashboard</Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild size="lg" className="font-bold">
                    <Link href="/quiz">
                      {pageContent.hero.cta1} <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="font-bold">
                    <Link href="/about">{pageContent.hero.cta2}</Link>
                  </Button>
                </>
              )}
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
                {pageContent.features.tag}
              </div>
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
                {pageContent.features.title}
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                {pageContent.features.subtitle}
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
            <Card className="shadow-lg hover:shadow-xl transition-shadow flex flex-col">
              <CardHeader className="flex flex-col items-center text-center">
                <div className="rounded-full bg-primary p-4">
                  <Puzzle className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="font-headline mt-4">
                  {pageContent.features.items[0].title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground flex-grow">
                {pageContent.features.items[0].description}
              </CardContent>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow flex flex-col">
              <CardHeader className="flex flex-col items-center text-center">
                <div className="rounded-full bg-primary p-4">
                  <LayoutDashboard className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="font-headline mt-4">
                  {pageContent.features.items[1].title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground flex-grow">
                {pageContent.features.items[1].description}
              </CardContent>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow flex flex-col">
              <CardHeader className="flex flex-col items-center text-center">
                <div className="rounded-full bg-primary p-4">
                  <Users className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="font-headline mt-4">
                  {pageContent.features.items[2].title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-muted-foreground flex-grow">
                Connect with professionals and educators, with multilingual support for all users.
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
                {pageContent.howItWorks.tag}
              </div>
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
                {pageContent.howItWorks.title}
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                {pageContent.howItWorks.subtitle}
              </p>
            </div>
          </div>
          <div className="mx-auto grid gap-12 pt-12 lg:grid-cols-3 lg:gap-16">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                1
              </div>
              <h3 className="mt-4 text-xl font-headline font-bold">
                {pageContent.howItWorks.steps[0].title}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {pageContent.howItWorks.steps[0].description}
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                2
              </div>
              <h3 className="mt-4 text-xl font-headline font-bold">
                {pageContent.howItWorks.steps[1].title}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {pageContent.howItWorks.steps[1].description}
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                3
              </div>
              <h3 className="mt-4 text-xl font-headline font-bold">
                {pageContent.howItWorks.steps[2].title}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {pageContent.howItWorks.steps[2].description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-careers" className="w-full py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                Discover Your Future
              </div>
              <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
                Explore Popular Career Paths
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Get a sneak peek at some of the exciting careers you can explore with Dream Bridge.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
            <Card className="shadow-lg hover:shadow-xl transition-shadow flex flex-col group">
              <CardHeader>
                <div className="p-3 bg-primary rounded-full w-fit mb-3">
                  <Code className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Software Engineer</CardTitle>
                <CardDescription>Design, build, and maintain the software that powers our world, from mobile apps to large-scale systems.</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow"></CardContent>
              <CardFooter>
                 <Button asChild variant="link" className="p-0 h-auto">
                   <Link href="/careers/software-engineer">Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                 </Button>
              </CardFooter>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow flex flex-col group">
              <CardHeader>
                 <div className="p-3 bg-primary rounded-full w-fit mb-3">
                  <Paintbrush className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Graphic Designer</CardTitle>
                <CardDescription>Use your creativity to make visual concepts that inspire, inform, and captivate audiences across all media.</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow"></CardContent>
              <CardFooter>
                 <Button asChild variant="link" className="p-0 h-auto">
                   <Link href="/careers/graphic-designer">Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                 </Button>
              </CardFooter>
            </Card>
            <Card className="shadow-lg hover:shadow-xl transition-shadow flex flex-col group">
              <CardHeader>
                 <div className="p-3 bg-primary rounded-full w-fit mb-3">
                  <HeartPulse className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Doctor</CardTitle>
                <CardDescription>Dedicate your skills to diagnosing illnesses, treating patients, and improving community health and well-being.</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow"></CardContent>
              <CardFooter>
                 <Button asChild variant="link" className="p-0 h-auto">
                   <Link href="/careers/doctor">Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
                 </Button>
              </CardFooter>
            </Card>
          </div>
           <div className="text-center mt-12">
                <Button asChild size="lg" variant="outline">
                    <Link href="/careers">View All Careers</Link>
                </Button>
            </div>
        </div>
      </section>

      <section id="testimonials" className="w-full py-16 md:py-24 lg:py-32 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl">
              {pageContent.testimonials.title}
            </h2>
            <p className="mt-2 text-muted-foreground text-sm">
                {pageContent.testimonials.subtitle}
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 pt-12 sm:grid-cols-2">
            <Card className="bg-background">
              <CardContent className="pt-6">
                <blockquote className="text-lg leading-relaxed">
                  {pageContent.testimonials.reviews[0].quote}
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
                  <p className="font-semibold">{pageContent.testimonials.reviews[0].name}</p>
                  <p className="text-sm text-muted-foreground">
                    {pageContent.testimonials.reviews[0].role}
                  </p>
                </div>
              </CardFooter>
            </Card>
            <Card className="bg-background">
              <CardContent className="pt-6">
                <blockquote className="text-lg leading-relaxed">
                 {pageContent.testimonials.reviews[1].quote}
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
                  <p className="font-semibold">{pageContent.testimonials.reviews[1].name}</p>
                  <p className="text-sm text-muted-foreground">
                    {pageContent.testimonials.reviews[1].role}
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
              {pageContent.finalCta.title}
            </h2>
            <p className="mx-auto max-w-[600px] md:text-xl">
              {pageContent.finalCta.subtitle}
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm space-y-2">
            <Button asChild size="lg" variant="secondary" className="font-bold w-full">
              <Link href="/quiz">{pageContent.finalCta.cta}</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
