import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, BarChart, BookOpen, User, Star } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const careerData: Record<string, any> = {
  'software-engineer': {
    title: 'Software Engineer',
    heroImageId: 'career-software-engineer',
    description: 'Software engineers design, develop, and maintain software applications. They are the architects of the digital world, creating everything from mobile apps to large-scale systems.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$110,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '22% (Much faster than average)' },
    ],
    groundReality: 'While often seen as a purely technical role, software engineering is highly collaborative, involving teamwork, problem-solving, and constant learning. Days can be spent coding, but also in meetings, planning sessions, and debugging complex issues with a team.',
    resources: [
      { title: 'Codecademy', link: '#' },
      { title: 'freeCodeCamp', link: '#' },
      { title: 'The Odin Project', link: '#' },
    ],
    exams: ['No single exam; proficiency is demonstrated through portfolios and technical interviews.'],
    keySkills: ['Problem-Solving', 'Java/Python', 'Data Structures', 'Teamwork'],
  },
  'graphic-designer': {
    title: 'Graphic Designer',
    heroImageId: 'career-graphic-designer',
    description: 'Graphic designers create visual concepts to communicate ideas that inspire, inform, or captivate consumers. They develop the overall layout and production design for advertisements, brochures, magazines, and corporate reports.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$53,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '3% (Slower than average)' },
    ],
    groundReality: 'A graphic designer\'s life is a balance of creativity and client feedback. It involves understanding client needs, iterating on designs, and meeting deadlines. It\'s not just about making things look pretty; it\'s about visual problem-solving.',
    resources: [
      { title: 'Adobe Creative Cloud Tutorials', link: '#' },
      { title: 'Canva Design School', link: '#' },
      { title: 'Behance', link: '#' },
    ],
    exams: ['Certifications like Adobe Certified Expert (ACE) can be valuable.'],
    keySkills: ['Creativity', 'Adobe Suite', 'Typography', 'Communication'],
  },
};

const getCareerData = (slug: string) => {
  const data = careerData[slug] || {
    title: "Career Not Found",
    description: "Please check the slug and try again.",
    heroImageId: 'feature-quiz', // A default image
    stats: [],
    groundReality: '',
    resources: [],
    exams: [],
    keySkills: []
  };
  const image = PlaceHolderImages.find(img => img.id === data.heroImageId);
  return { ...data, image };
};


export default function CareerPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const data = getCareerData(slug);

  return (
    <div className="bg-background">
      <section className="relative h-[400px] flex items-center justify-center text-center text-primary-foreground">
        {data.image && (
             <Image
                src={data.image.imageUrl}
                alt={data.image.description}
                data-ai-hint={data.image.imageHint}
                fill
                className="object-cover -z-10"
            />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl">{data.title}</h1>
            <p className="mt-4 max-w-3xl mx-auto text-lg md:text-xl">{data.description}</p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {data.stats.map(stat => (
              <Card key={stat.label} className="text-center">
                <CardHeader>
                    <div className="p-3 bg-primary rounded-full w-fit mx-auto mb-2">
                        <stat.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                  <CardDescription>{stat.label}</CardDescription>
                  <CardTitle className="text-2xl">{stat.value}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><User className="text-primary"/> The Ground Reality</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{data.groundReality}</p>
                    </CardContent>
                </Card>
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><BookOpen className="text-primary"/> Learning Resources</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            {data.resources.map(res => (
                                <li key={res.title}>
                                    <a href={res.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{res.title}</a>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
            <div>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Star className="text-primary"/> Key Skills</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2">
                        {data.keySkills.map(skill => (
                            <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                    </CardContent>
                </Card>
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle>Exams & Certifications</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                            {data.exams.map((exam, i) => (
                                <li key={i}>{exam}</li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
