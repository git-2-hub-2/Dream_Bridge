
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
    'physician': {
    title: 'Physician',
    heroImageId: 'feature-community',
    description: 'Physicians diagnose and treat injuries or illnesses. They examine patients; take medical histories; prescribe medications; and order, perform, and interpret diagnostic tests.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$208,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: '3% (As fast as average)' },
    ],
    groundReality: 'Being a physician is a demanding but rewarding career. It involves long hours, continuous learning, and a deep commitment to patient care. The work can be emotionally challenging but offers the opportunity to make a significant impact on people\'s lives.',
    resources: [
      { title: 'American Medical Association (AMA)', link: '#' },
      { title: 'Khan Academy - MCAT', link: '#' },
    ],
    exams: ['MCAT (Medical College Admission Test) is required for medical school. USMLE (United States Medical Licensing Examination) is required for licensure.'],
    keySkills: ['Empathy', 'Problem-Solving', 'Communication', 'Medical Knowledge'],
  },
  'surgeon': {
    title: 'Surgeon',
    heroImageId: 'feature-community',
    description: 'Surgeons treat injuries, diseases, and deformities through operations. Using a variety of instruments, a surgeon corrects physical deformities, repairs bone and tissue after injuries, or performs preventive surgeries on patients.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$208,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: '3% (As fast as average)' },
    ],
    groundReality: 'The life of a surgeon is high-stakes and requires precision, stamina, and the ability to work well under pressure. It involves long, complex procedures and a commitment to lifelong learning to keep up with new technologies and techniques.',
    resources: [
      { title: 'American College of Surgeons', link: '#' },
    ],
    exams: ['Requires successful completion of medical school and a multi-year surgical residency program.'],
    keySkills: ['Manual Dexterity', 'Decision-Making', 'Teamwork', 'Attention to Detail'],
  },
  'nurse': {
    title: 'Nurse',
    heroImageId: 'feature-community',
    description: 'Registered nurses (RNs) provide and coordinate patient care, educate patients and the public about various health conditions, and provide advice and emotional support to patients and their families.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$77,600 / year' },
      { icon: BarChart, label: 'Job Growth', value: '6% (Faster than average)' },
    ],
    groundReality: 'Nursing is a fast-paced, challenging, and deeply rewarding profession. Nurses are on the front lines of patient care, often working long shifts and making critical decisions. It requires compassion, resilience, and excellent communication skills.',
    resources: [
      { title: 'American Nurses Association', link: '#' },
    ],
    exams: ['NCLEX-RN exam is required for licensure as a registered nurse.'],
    keySkills: ['Compassion', 'Stamina', 'Communication', 'Clinical Skills'],
  },
  'pharmacist': {
    title: 'Pharmacist',
    heroImageId: 'feature-community',
    description: 'Pharmacists dispense prescription medications to patients and offer expertise in the safe use of prescriptions. They also may conduct health and wellness screenings, provide immunizations, and oversee the medications given to patients.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$128,710 / year' },
      { icon: BarChart, label: 'Job Growth', value: '2% (Slower than average)' },
    ],
    groundReality: 'Pharmacists play a critical role in healthcare. The job requires meticulous attention to detail to ensure patient safety, as well as strong communication skills to counsel patients on their medications. They work in a variety of settings, from retail pharmacies to hospitals.',
    resources: [
      { title: 'American Pharmacists Association', link: '#' },
    ],
    exams: ['NAPLEX (North American Pharmacist Licensure Exam) is required for licensure.'],
    keySkills: ['Attention to Detail', 'Medical Knowledge', 'Communication', 'Integrity'],
  },
  'psychologist': {
    title: 'Psychologist',
    heroImageId: 'feature-community',
    description: 'Psychologists study cognitive, emotional, and social processes and behavior by observing, interpreting, and recording how individuals relate to one another and to their environments.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$82,180 / year' },
      { icon: BarChart, label: 'Job Growth', value: '6% (Faster than average)' },
    ],
    groundReality: 'A career in psychology can be emotionally demanding but also incredibly rewarding. It involves deep listening, empathy, and applying scientific principles to help people with their mental health. It typically requires advanced education (a Master\'s or Doctorate).',
    resources: [
      { title: 'American Psychological Association', link: '#' },
    ],
    exams: ['Graduate Record Examinations (GRE) for graduate school. Examination for Professional Practice in Psychology (EPPP) for licensure.'],
    keySkills: ['Empathy', 'Listening', 'Analytical Skills', 'Patience'],
  },
  'school-teacher': {
    title: 'School Teacher',
    heroImageId: 'hero',
    description: 'Teachers instruct students in a wide variety of academic and non-academic subjects. They prepare lesson plans, grade assignments, and work with students to help them succeed.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$61,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '4-5% (As fast as average)' },
    ],
    groundReality: 'Teaching is a vocation that requires passion, patience, and a genuine love for learning. It involves much more than just the time spent in the classroom, including lesson planning, grading, and communicating with parents.',
    resources: [
      { title: 'National Education Association', link: '#' },
      { title: 'Edutopia', link: '#' },
    ],
    exams: ['State-specific teaching certification exams (e.g., Praxis series) are required.'],
    keySkills: ['Patience', 'Communication', 'Organization', 'Subject-Matter Expertise'],
  },
  'university-professor': {
    title: 'University Professor',
    heroImageId: 'hero',
    description: 'University professors teach academic subjects to undergraduate and graduate students. They also conduct research and publish scholarly papers and books.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$80,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: '8% (Faster than average)' },
    ],
    groundReality: 'The life of a professor is a balance between teaching, research, and service to their institution. It requires a deep passion for a specific subject and the drive to contribute new knowledge to the field. A PhD is typically required.',
    resources: [
      { title: 'The Chronicle of Higher Education', link: '#' },
    ],
    exams: ['Graduate Record Examinations (GRE) for PhD programs.'],
    keySkills: ['Research', 'Public Speaking', 'Writing', 'Mentoring'],
  },
  'corporate-trainer': {
    title: 'Corporate Trainer',
    heroImageId: 'about-hero',
    description: 'Corporate trainers are responsible for teaching skills and knowledge to employees. They create training programs, materials, and lead workshops to improve performance and productivity.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$62,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '7% (Faster than average)' },
    ],
    groundReality: 'This role is about adult education in a business context. It requires excellent presentation and communication skills, as well as the ability to design engaging and effective learning experiences. Trainers often travel and work with diverse groups of people.',
    resources: [
      { title: 'Association for Talent Development (ATD)', link: '#' },
    ],
    exams: ['Certifications like CPTD (Certified Professional in Talent Development) are valued.'],
    keySkills: ['Presentation Skills', 'Instructional Design', 'Communication', 'Adaptability'],
  },
  'instructional-designer': {
    title: 'Instructional Designer',
    heroImageId: 'about-hero',
    description: 'Instructional designers create learning experiences and materials. They work with subject matter experts to design effective and engaging courses, videos, and other educational content.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$75,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '7% (Faster than average)' },
    ],
    groundReality: 'This is a creative and analytical role that blends education theory with technology. It involves a lot of project management, writing, and using various software tools to build learning modules. It\'s a key role in both education and corporate training.',
    resources: [
      { title: 'eLearning Heroes (Articulate)', link: '#' },
    ],
    exams: ['Various certifications in specific eLearning software or instructional design methodologies are common.'],
    keySkills: ['Instructional Design', 'Project Management', 'Writing', 'Technology'],
  },
  'education-consultant': {
    title: 'Education Consultant',
    heroImageId: 'about-hero',
    description: 'Education consultants provide advice and guidance to schools, districts, and other educational organizations to help them improve their performance and educational outcomes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '$70,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies by specialty' },
    ],
    groundReality: 'Consultants are expert problem-solvers. This role often requires significant experience in the education field. It involves analyzing data, identifying challenges, and presenting strategic solutions to school leaders. Travel is often a component of the job.',
    resources: [
      { title: 'ASCD (formerly the Association for Supervision and Curriculum Development)', link: '#' },
    ],
    exams: ['No single exam; extensive experience and often advanced degrees (Master\'s or Doctorate) are required.'],
    keySkills: ['Problem-Solving', 'Data Analysis', 'Communication', 'Educational Expertise'],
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
