import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Compass } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const aboutHeroImage = PlaceHolderImages.find((img) => img.id === 'about-hero');
const teamPhotoImage = PlaceHolderImages.find((img) => img.id === 'team-photo');

export default function AboutPage() {
  return (
    <div className="bg-background">
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Guiding the Next Generation of Innovators
              </h1>
              <p className="mt-4 max-w-[600px] text-muted-foreground md:text-xl">
                CareerCompass was founded on a simple belief: every student
                deserves a clear path to a fulfilling future. We leverage
                cutting-edge technology to make career discovery accessible,
                engaging, and personalized for young learners.
              </p>
            </div>
            <div className="w-full max-w-md mx-auto">
              {aboutHeroImage && (
                <Image
                  src={aboutHeroImage.imageUrl}
                  alt={aboutHeroImage.description}
                  data-ai-hint={aboutHeroImage.imageHint}
                  width={600}
                  height={400}
                  className="rounded-xl shadow-2xl"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
              Our Core Values
            </h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
              These principles are the compass that guides our work and our
              community.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="p-4 bg-primary rounded-full">
                <Compass className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="mt-4 text-xl font-headline font-semibold">
                Guidance
              </h3>
              <p className="mt-2 text-muted-foreground">
                We are committed to providing clear, unbiased, and supportive
                guidance to every user on their career journey.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="p-4 bg-primary rounded-full">
                <Target className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="mt-4 text-xl font-headline font-semibold">
                Empowerment
              </h3>
              <p className="mt-2 text-muted-foreground">
                We empower students with the knowledge and tools they need to
                make confident, informed decisions about their future.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="p-4 bg-primary rounded-full">
                <Users className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="mt-4 text-xl font-headline font-semibold">
                Inclusivity
              </h3>
              <p className="mt-2 text-muted-foreground">
                We believe potential is universal. Our platform is designed to
                be accessible and welcoming to all, regardless of background.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div>
                <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">
                    Meet the Team
                </h2>
                <p className="mt-4 max-w-[600px] text-muted-foreground md:text-lg">
                    We are a passionate group of educators, developers, and visionaries united by a common goal: to empower the next generation. We believe that with the right guidance, every student can find a career they love. Our diverse backgrounds in technology and education fuel our mission to build tools that are not only powerful but also empathetic and accessible to all.
                </p>
             </div>
            <div className="w-full max-w-md mx-auto">
                {teamPhotoImage && (
                    <Image
                    src={teamPhotoImage.imageUrl}
                    alt={teamPhotoImage.description}
                    data-ai-hint={teamPhotoImage.imageHint}
                    width={600}
                    height={400}
                    className="rounded-xl shadow-2xl"
                    />
                )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
