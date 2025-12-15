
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
  'software-developer': {
    title: 'Software Developer',
    heroImageId: 'career-software-engineer',
    description: 'Software developers are the creative minds behind computer programs. They create applications that allow users to do specific tasks on a computer or another device.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$107,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '22% (Much faster than average)' },
    ],
    groundReality: 'A developer\'s role can vary greatly, from building mobile apps to enterprise software. The core is problem-solving through code, often working in agile teams to deliver features and fix bugs.',
    resources: [
      { title: 'HackerRank', link: '#' },
      { title: 'LeetCode', link: '#' },
      { title: 'GitHub', link: '#' },
    ],
    exams: ['Certifications like AWS Certified Developer can be beneficial.'],
    keySkills: ['Coding', 'Problem-Solving', 'Git', 'Databases'],
  },
  'data-scientist': {
    title: 'Data Scientist',
    heroImageId: 'feature-dashboard',
    description: 'Data scientists use their analytical, statistical, and programming skills to collect, analyze, and interpret large data sets. They use this information to develop data-driven solutions to difficult business challenges.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$122,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '36% (Much faster than average)' },
    ],
    groundReality: 'Data scientists spend their time cleaning and manipulating data, building predictive models, and communicating their findings to stakeholders. It requires a blend of technical skill and business acumen.',
    resources: [
      { title: 'Kaggle', link: '#' },
      { title: 'DataCamp', link: '#' },
    ],
    exams: ['Certifications from Google or IBM in Data Science are popular.'],
    keySkills: ['Python/R', 'Machine Learning', 'Statistics', 'Data Visualization'],
  },
   'cybersecurity-specialist': {
    title: 'Cybersecurity Specialist',
    heroImageId: 'feature-community',
    description: 'Cybersecurity specialists protect computer systems and networks from cyberattacks. They identify vulnerabilities, monitor for threats, and respond to security incidents.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$103,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '33% (Much faster than average)' },
    ],
    groundReality: 'This role is about staying one step ahead of attackers. It involves a lot of analysis, monitoring logs, and implementing security measures. The field is constantly evolving, requiring continuous learning.',
    resources: [
      { title: 'Cybrary', link: '#' },
      { title: 'TryHackMe', link: '#' },
    ],
    exams: ['Certifications like CompTIA Security+ or CISSP are highly valued.'],
    keySkills: ['Network Security', 'Penetration Testing', 'Incident Response', 'Cryptography'],
  },
  'mechanical-engineer': {
    title: 'Mechanical Engineer',
    heroImageId: 'hero',
    description: 'Mechanical engineers design, develop, build, and test mechanical and thermal sensors and devices, including tools, engines, and machines.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$90,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
    ],
    groundReality: 'Work can range from designing a small component to overseeing the manufacturing of a large machine. It involves a lot of physics, mathematics, and hands-on problem-solving with tools like CAD software.',
    resources: [
      { title: 'ASME (American Society of Mechanical Engineers)', link: '#' },
      { title: 'GrabCAD', link: '#' },
    ],
    exams: ['Professional Engineer (PE) license is a key milestone for career advancement.'],
    keySkills: ['CAD', 'Thermodynamics', 'Problem-Solving', 'Mathematics'],
  },
  'civil-engineer': {
    title: 'Civil Engineer',
    heroImageId: 'about-hero',
    description: 'Civil engineers conceive, design, build, supervise, operate, construct, and maintain infrastructure projects and systems in the public and private sector, including roads, buildings, airports, tunnels, dams, bridges, and systems for water supply and sewage treatment.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$88,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '2% (Slower than average)' },
    ],
    groundReality: 'Civil engineers often split their time between an office, where they design projects, and the construction site, where they oversee the work. It\'s a role with a tangible impact on the world around us.',
    resources: [
      { title: 'ASCE (American Society of Civil Engineers)', link: '#' },
      { title: 'AutoCAD Tutorials', link: '#' },
    ],
    exams: ['Professional Engineer (PE) license is essential for many roles.'],
    keySkills: ['Project Management', 'AutoCAD', 'Structural Analysis', 'Mathematics'],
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
  'financial-analyst': {
    title: 'Financial Analyst',
    heroImageId: 'career-software-engineer',
    description: 'Financial analysts guide businesses and individuals in decisions about spending money to attain profit. They assess the performance of stocks, bonds, and other types of investments.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$85,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '5% (As fast as average)' },
    ],
    groundReality: 'A financial analyst\'s day is filled with data. It involves reading financial statements, analyzing market trends, and building complex models in Excel. Strong analytical skills and attention to detail are crucial.',
    resources: [
      { title: 'Investopedia', link: '#' },
      { title: 'Wall Street Oasis', link: '#' },
    ],
    exams: ['CFA (Chartered Financial Analyst) is the gold standard certification.'],
    keySkills: ['Financial Modeling', 'Excel', 'Valuation', 'Analytical Skills'],
  },
  'accountant': {
    title: 'Accountant',
    heroImageId: 'career-software-engineer',
    description: 'Accountants prepare and examine financial records. They ensure financial records are accurate and that taxes are paid properly and on time. Accountants and auditors perform overviews of the financial operations of a business.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$73,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
    ],
    groundReality: 'Being an accountant is more than just crunching numbers. It involves understanding complex financial regulations, advising clients on financial strategies, and maintaining a high level of integrity.',
    resources: [
      { title: 'AccountingCoach', link: '#' },
      { title: 'AICPA', link: '#' },
    ],
    exams: ['CPA (Certified Public Accountant) is a key certification for public accountants.'],
    keySkills: ['Attention to Detail', 'Tax Law', 'Auditing', 'Bookkeeping'],
  },
  'business-consultant': {
    title: 'Business Consultant',
    heroImageId: 'career-software-engineer',
    description: 'Business consultants, also known as management analysts, advise managers on how to improve their organization\'s performance. They advise managers on how to make organizations more profitable through reduced costs and increased revenues.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$92,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '11% (Much faster than average)' },
    ],
    groundReality: 'Life as a consultant is project-based and often involves travel. It requires excellent problem-solving, communication, and presentation skills to effectively convey recommendations to clients.',
    resources: [
      { title: 'CaseInterview.com', link: '#' },
      { title: 'McKinsey Insights', link: '#' },
    ],
    exams: ['PMP (Project Management Professional) or CMC (Certified Management Consultant) can be beneficial.'],
    keySkills: ['Problem-Solving', 'Communication', 'Project Management', 'Data Analysis'],
  },
  'human-resources-manager': {
    title: 'Human Resources Manager',
    heroImageId: 'career-software-engineer',
    description: 'Human resources managers plan, coordinate, and direct the administrative functions of an organization. They oversee the recruiting, interviewing, and hiring of new staff; consult with top executives on strategic planning; and serve as a link between an organization’s management and its employees.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$121,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '6% (Faster than average)' },
    ],
    groundReality: 'HR is about people. A typical day involves handling employee relations, managing recruitment processes, and ensuring the company complies with labor laws. Strong interpersonal and conflict-resolution skills are essential.',
    resources: [
      { title: 'SHRM (Society for Human Resource Management)', link: '#' },
      { title: 'HR.com', link: '#' },
    ],
    exams: ['SHRM-CP or SHRM-SCP certifications are highly respected.'],
    keySkills: ['Interpersonal Skills', 'Recruiting', 'Employee Relations', 'Conflict Resolution'],
  },
  'investment-banker': {
    title: 'Investment Banker',
    heroImageId: 'career-software-engineer',
    description: 'Investment bankers help companies, governments, and other entities plan and manage the financial aspects of large projects. They are financial advisory experts who assist with things like mergers and acquisitions, and raising capital.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$100,000+ / year (plus bonus)' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
    ],
    groundReality: 'Investment banking is known for its demanding, high-pressure environment with long hours. It requires exceptional analytical, quantitative, and sales skills. The work is challenging but can be financially rewarding.',
    resources: [
      { title: 'Mergers & Inquisitions', link: '#' },
      { title: 'Wall Street Oasis', link: '#' },
    ],
    exams: ['FINRA licenses like the Series 7 and Series 63 are often required.'],
    keySkills: ['Financial Modeling', 'Valuation', 'Negotiation', 'High Stamina'],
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
