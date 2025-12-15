
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, BarChart, BookOpen, User, Star, Briefcase } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const careerData: Record<string, any> = {
  'software-engineer': {
    title: 'Software Engineer',
    heroImageId: 'career-software-engineer',
    description: 'Software engineers design, develop, and maintain software applications. They are the architects of the digital world, creating everything from mobile apps to large-scale systems.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '12,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '22% (Much faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Est. 50,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '12,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '22% (Much faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Very High (Est. 80,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '14,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '36% (Much faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Est. 20,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '10,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '33% (Much faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Est. 15,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 10,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '6,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '2% (Slower than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 8,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '5,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '3% (Slower than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 7,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '8,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '5% (As fast as average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Est. 12,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Very High (Est. 60,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '11,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '11% (Much faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 9,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '10,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '6% (Faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 8,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '15,00,000+ Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Est. 2,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '18,00,000+ Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '3% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Est. 25,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '25,00,000+ Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '3% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 5,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '4,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '6% (Faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High (Est. 100,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '4,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '2% (Slower than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 10,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '7,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '6% (Faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 6,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '6,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '4-5% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High (Est. 150,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '9,00,000+ Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '8% (Faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 10,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '6,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '7% (Faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 5,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '7% (Faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 4,000+/year)' },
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
      { icon: DollarSign, label: 'Average Salary', value: '8,00,000+ Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies by specialty' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Est. 1,000+/year)' },
    ],
    groundReality: 'Consultants are expert problem-solvers. This role often requires significant experience in the education field. It involves analyzing data, identifying challenges, and presenting strategic solutions to school leaders. Travel is often a component of the job.',
    resources: [
      { title: 'ASCD (formerly the Association for Supervision and Curriculum Development)', link: '#' },
    ],
    exams: ['No single exam; extensive experience and often advanced degrees (Master\'s or Doctorate) are required.'],
    keySkills: ['Problem-Solving', 'Data Analysis', 'Communication', 'Educational Expertise'],
  },
  'journalist': {
    title: 'Journalist',
    heroImageId: 'feature-community',
    description: 'Journalists investigate, gather, and report news and events to the public.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '-9% (Decline)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Est. 2,000+/year)' },
    ],
    groundReality: 'Journalism is a fast-paced field that requires strong writing skills, curiosity, and a commitment to truth. It can involve tight deadlines and irregular hours.',
    resources: [{ title: 'Society of Professional Journalists', link: '#' }],
    exams: ['No single required exam. A portfolio of work is crucial.'],
    keySkills: ['Writing', 'Interviewing', 'Research', 'Ethics'],
  },
  'actor-performer': {
    title: 'Actor/Performer',
    heroImageId: 'feature-community',
    description: 'Actors and performers use their talent to entertain audiences on stage, in films, or on television.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies Widely' },
      { icon: BarChart, label: 'Job Growth', value: '5% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very Low (Project-based)' },
    ],
    groundReality: 'This is a highly competitive field requiring resilience, as rejection is common. It involves auditions, rehearsals, and networking.',
    resources: [{ title: 'Actors\' Equity Association', link: '#' }],
    exams: ['No formal exams. Auditions and experience are key.'],
    keySkills: ['Creativity', 'Memorization', 'Public Speaking', 'Resilience'],
  },
  'marketing-specialist': {
    title: 'Marketing Specialist',
    heroImageId: 'feature-dashboard',
    description: 'Marketing specialists develop and implement marketing campaigns to promote products or services.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '10% (Faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Est. 20,000+/year)' },
    ],
    groundReality: 'This role blends creativity with data analysis to understand customers and market trends. It\'s a dynamic field with many specializations like digital marketing, content marketing, and SEO.',
    resources: [{ title: 'American Marketing Association', link: '#' }],
    exams: ['Certifications like Google Ads or HubSpot Inbound Marketing are valuable.'],
    keySkills: ['Creativity', 'Data Analysis', 'Communication', 'SEO/SEM'],
  },
  'content-creator': {
    title: 'Content Creator',
    heroImageId: 'feature-community',
    description: 'Content creators produce entertaining or educational material for online audiences, such as videos, blogs, or social media posts.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies Widely' },
      { icon: BarChart, label: 'Job Growth', value: 'High Growth' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High (Freelance/Gig)' },
    ],
    groundReality: 'Being a successful content creator requires consistency, creativity, and an understanding of your audience. It often involves being a writer, editor, marketer, and community manager all at once.',
    resources: [{ title: 'YouTube Creator Academy', link: '#' }],
    exams: ['No formal exams. A strong portfolio and audience engagement are key.'],
    keySkills: ['Creativity', 'Video/Photo Editing', 'Social Media', 'Consistency'],
  },
  'lawyer': {
    title: 'Lawyer',
    heroImageId: 'feature-community',
    description: 'Lawyers advise and represent individuals, businesses, and government agencies on legal issues and disputes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '10,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 15,000+/year)' },
    ],
    groundReality: 'The legal profession is demanding, requiring long hours of research, writing, and client interaction. It requires strong analytical and communication skills.',
    resources: [{ title: 'American Bar Association', link: '#' }],
    exams: ['LSAT for law school admission, and the Bar Exam for licensure.'],
    keySkills: ['Analytical Skills', 'Research', 'Writing', 'Negotiation'],
  },
  'judge': {
    title: 'Judge',
    heroImageId: 'feature-community',
    description: 'Judges preside over legal proceedings, interpret the law, and make impartial decisions to resolve disputes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '20,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '1% (Little or no change)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very Low (Requires experience)' },
    ],
    groundReality: 'Becoming a judge is a long-term career path that typically requires extensive experience as a lawyer. It demands impartiality, deep legal knowledge, and strong decision-making skills.',
    resources: [{ title: 'National Center for State Courts', link: '#' }],
    exams: ['Requires a law degree and passing the Bar Exam. Appointment or election process varies.'],
    keySkills: ['Impartiality', 'Decision-Making', 'Legal Knowledge', 'Judicial Temperament'],
  },
  'policy-analyst': {
    title: 'Policy Analyst',
    heroImageId: 'feature-dashboard',
    description: 'Policy analysts research and analyze social, economic, and political issues to advise governments and organizations on potential policies and legislation.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '6% (Faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Est. 2,000+/year)' },
    ],
    groundReality: 'This role involves a great deal of research, writing, and data analysis. Policy analysts work in government agencies, think tanks, and non-profit organizations.',
    resources: [{ title: 'Association for Public Policy Analysis and Management', link: '#' }],
    exams: ['No single exam. Advanced degrees in public policy or a related field are common.'],
    keySkills: ['Research', 'Writing', 'Data Analysis', 'Critical Thinking'],
  },
  'diplomat': {
    title: 'Diplomat',
    heroImageId: 'feature-community',
    description: 'Diplomats represent their country\'s interests abroad, negotiating with foreign governments and fostering international relations.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by country and rank' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Very Low (Highly competitive)' },
    ],
    groundReality: 'A career as a diplomat involves extensive travel, cross-cultural communication, and a deep understanding of international politics. It\'s a highly competitive field.',
    resources: [{ title: 'U.S. Department of State Careers', link: '#' }],
    exams: ['Foreign Service Officer Test (FSOT) in the U.S. and similar exams in other countries.'],
    keySkills: ['Cross-Cultural Communication', 'Negotiation', 'Language Skills', 'Adaptability'],
  },
  'public-administrator': {
    title: 'Public Administrator',
    heroImageId: 'feature-community',
    description: 'Public administrators manage government agencies and non-profit organizations, implementing policies and overseeing public services.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '9,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Varies by dept.)' },
    ],
    groundReality: 'This role requires strong leadership and management skills to navigate the complexities of public service. It involves budgeting, planning, and managing personnel.',
    resources: [{ title: 'American Society for Public Administration', link: '#' }],
    exams: ['A Master of Public Administration (MPA) degree is often required.'],
    keySkills: ['Leadership', 'Budgeting', 'Project Management', 'Communication'],
  },
  'research-scientist': {
    title: 'Research Scientist',
    heroImageId: 'feature-dashboard',
    description: 'Research scientists conduct experiments and analyze data to expand human knowledge in a particular field of science.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '9,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies by field' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (grant-dependent)' },
    ],
    groundReality: 'This career is driven by curiosity and requires patience, as research can be a long and often frustrating process. It involves writing grant proposals, publishing papers, and collaborating with other scientists.',
    resources: [{ title: 'National Science Foundation', link: '#' }],
    exams: ['A Ph.D. is typically required for independent research positions.'],
    keySkills: ['Scientific Method', 'Data Analysis', 'Writing', 'Patience'],
  },
  'biotechnologist': {
    title: 'Biotechnologist',
    heroImageId: 'feature-dashboard',
    description: 'Biotechnologists use biological systems to develop or create products, such as medicines, fuels, and food.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '5% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 4,000+/year)' },
    ],
    groundReality: 'Work is typically lab-based and involves precise experimental techniques. It\'s a rapidly evolving field with applications in medicine, agriculture, and industry.',
    resources: [{ title: 'Biotechnology Innovation Organization (BIO)', link: '#' }],
    exams: ['A strong background in biology and chemistry is essential. Advanced degrees are common.'],
    keySkills: ['Lab Techniques', 'Genetics', 'Biochemistry', 'Problem-Solving'],
  },
  'chemist': {
    title: 'Chemist',
    heroImageId: 'feature-dashboard',
    description: 'Chemists study the properties, composition, and structure of matter. They use this knowledge to develop new products and processes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '3% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Est. 2,000+/year)' },
    ],
    groundReality: 'Chemists work in labs, developing everything from new drugs to advanced materials. The work requires precision, safety consciousness, and strong analytical skills.',
    resources: [{ title: 'American Chemical Society', link: '#' }],
    exams: ['A bachelor\'s degree in chemistry is the minimum requirement. Many roles require advanced degrees.'],
    keySkills: ['Analytical Chemistry', 'Organic Chemistry', 'Lab Safety', 'Data Analysis'],
  },
  'environmental-scientist': {
    title: 'Environmental Scientist',
    heroImageId: 'about-hero',
    description: 'Environmental scientists use their knowledge of the natural sciences to protect the environment and human health.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '6% (Faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Est. 5,000+/year)' },
    ],
    groundReality: 'This career often involves a mix of fieldwork, lab work, and office work. It requires a passion for the environment and the ability to analyze data and write reports.',
    resources: [{ title: 'National Association of Environmental Professionals', link: '#' }],
    exams: ['A bachelor\'s degree in a natural science is typically required.'],
    keySkills: ['Ecology', 'Data Collection', 'Report Writing', 'GIS'],
  },
  'physicist': {
    title: 'Physicist',
    heroImageId: 'feature-dashboard',
    description: 'Physicists study the fundamental principles of the universe, from the smallest particles to the largest galaxies.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '12,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '5% (As fast as average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Primarily academic)' },
    ],
    groundReality: 'A career in physics is highly theoretical and mathematical. Most physicists work in research or academia and a Ph.D. is almost always required for advanced positions.',
    resources: [{ title: 'American Institute of Physics', link: '#' }],
    exams: ['Ph.D. in Physics is the standard for most research careers.'],
    keySkills: ['Mathematics', 'Theoretical Modeling', 'Problem-Solving', 'Quantum Mechanics'],
  },
  'hotel-manager': {
    title: 'Hotel Manager',
    heroImageId: 'feature-community',
    description: 'Hotel managers are responsible for the day-to-day management of a hotel and its staff.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Varies by location)' },
    ],
    groundReality: 'This is a customer-service-oriented role that requires strong leadership and organizational skills. The hours can be long and irregular, including nights and weekends.',
    resources: [{ title: 'American Hotel & Lodging Association', link: '#' }],
    exams: ['A degree in hospitality management is beneficial.'],
    keySkills: ['Customer Service', 'Leadership', 'Budgeting', 'Problem-Solving'],
  },
  'chef': {
    title: 'Chef',
    heroImageId: 'feature-community',
    description: 'Chefs oversee the daily food production in a restaurant or other foodservice establishment.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '15% (Much faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (High turnover)' },
    ],
    groundReality: 'Being a chef is a physically demanding job with long hours in a high-pressure environment. It requires creativity, passion for food, and strong leadership skills.',
    resources: [{ title: 'Culinary Institute of America', link: '#' }],
    exams: ['Culinary school is common. Experience is paramount.'],
    keySkills: ['Creativity', 'Stamina', 'Leadership', 'Knife Skills'],
  },
  'event-planner': {
    title: 'Event Planner',
    heroImageId: 'feature-community',
    description: 'Event planners coordinate all aspects of professional meetings and events, from weddings to corporate conferences.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '18% (Much faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Many freelance)' },
    ],
    groundReality: 'This job requires excellent organizational skills, attention to detail, and the ability to stay calm under pressure. It often involves irregular hours and working on weekends.',
    resources: [{ title: 'Meeting Professionals International', link: '#' }],
    exams: ['Certifications like CMP (Certified Meeting Professional) are available.'],
    keySkills: ['Organization', 'Budgeting', 'Negotiation', 'Problem-Solving'],
  },
  'tour-guide': {
    title: 'Tour Guide',
    heroImageId: 'feature-community',
    description: 'Tour guides lead groups of people through historical sites, museums, or natural landscapes, providing information and commentary.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by location and season' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Seasonal / Location-dependent' },
    ],
    groundReality: 'This job is perfect for people who love history, nature, and storytelling. It requires excellent public speaking skills and the ability to engage with diverse groups of people.',
    resources: [{ title: 'National Association of Interpretation', link: '#' }],
    exams: ['Licenses may be required in certain cities or locations.'],
    keySkills: ['Public Speaking', 'Storytelling', 'Customer Service', 'Historical Knowledge'],
  },
  'travel-consultant': {
    title: 'Travel Consultant',
    heroImageId: 'feature-community',
    description: 'Travel consultants (or agents) help clients plan and book all aspects of their travel, from flights and hotels to tours and excursions.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Many online competitors)' },
    ],
    groundReality: 'In the age of online booking, travel consultants must provide expert advice and personalized service. It requires deep knowledge of destinations and strong organizational skills.',
    resources: [{ title: 'American Society of Travel Advisors', link: '#' }],
    exams: ['Certifications from The Travel Institute are available.'],
    keySkills: ['Destination Knowledge', 'Customer Service', 'Organization', 'Sales'],
  },
  'electrician': {
    title: 'Electrician',
    heroImageId: 'hero',
    description: 'Electricians install, maintain, and repair electrical power, communications, lighting, and control systems in homes, businesses, and factories.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '3,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '7% (Faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Skilled trade demand)' },
    ],
    groundReality: 'This is a hands-on, problem-solving job that requires a deep understanding of electrical systems and safety procedures. It often involves physical work in various environments.',
    resources: [{ title: 'National Electrical Contractors Association (NECA)', link: '#' }],
    exams: ['Apprenticeship programs and state licensing are typically required.'],
    keySkills: ['Problem-Solving', 'Technical Skills', 'Attention to Detail', 'Safety'],
  },
  'plumber': {
    title: 'Plumber',
    heroImageId: 'hero',
    description: 'Plumbers install and repair pipes and fixtures that carry water, gas, or other fluids in homes, businesses, and factories.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '3,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '5% (As fast as average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Essential service)' },
    ],
    groundReality: 'Plumbing is a critical trade that involves problem-solving and manual dexterity. It can be physically demanding and sometimes involves working in tight or dirty spaces.',
    resources: [{ title: 'Plumbing-Heating-Cooling Contractors Association', link: '#' }],
    exams: ['Apprenticeship programs and state licensing are typically required.'],
    keySkills: ['Problem-Solving', 'Manual Dexterity', 'Customer Service', 'Technical Skills'],
  },
  'automotive-technician': {
    title: 'Automotive Technician',
    heroImageId: 'hero',
    description: 'Automotive service technicians and mechanics inspect, maintain, and repair cars and light trucks.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '3,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '2% (Little or no change)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Constant demand)' },
    ],
    groundReality: 'Modern cars are complex machines, so this job requires strong diagnostic and problem-solving skills. The work environment can be noisy and greasy.',
    resources: [{ title: 'National Institute for Automotive Service Excellence (ASE)', link: '#' }],
    exams: ['ASE certifications are the industry standard.'],
    keySkills: ['Problem-Solving', 'Diagnostics', 'Mechanical Skills', 'Customer Service'],
  },
  'carpenter': {
    title: 'Carpenter',
    heroImageId: 'hero',
    description: 'Carpenters construct, repair, and install building frameworks and structures made from wood and other materials.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '2% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Construction demand)' },
    ],
    groundReality: 'Carpentry is a skilled trade that combines manual labor with precision and mathematics. The work can be physically demanding and is often outdoors.',
    resources: [{ title: 'United Brotherhood of Carpenters', link: '#' }],
    exams: ['Apprenticeship is the most common path to becoming a skilled carpenter.'],
    keySkills: ['Manual Dexterity', 'Mathematics', 'Problem-Solving', 'Physical Stamina'],
  },
  'welder': {
    title: 'Welder',
    heroImageId: 'hero',
    description: 'Welders use hand-held or remotely controlled equipment to join or cut metal parts. They also fill holes, indentations, or seams of metal products.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '2% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Specialized skill)' },
    ],
    groundReality: 'Welding is a highly skilled trade that requires precision and a steady hand. It is essential in manufacturing, construction, and many other industries. Safety is a top priority.',
    resources: [{ title: 'American Welding Society', link: '#' }],
    exams: ['Vocational training and certifications (like AWS Certified Welder) are common.'],
    keySkills: ['Precision', 'Manual Dexterity', 'Attention to Detail', 'Safety'],
  },
  'civil-servant': {
    title: 'Civil Servant',
    heroImageId: 'feature-community',
    description: 'Civil servants work for government departments, implementing policy and delivering public services. (e.g., IAS/IPS in India).',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by rank' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Highly Competitive Exams)' },
    ],
    groundReality: 'A career in civil service is about serving the public. It can be a stable and rewarding career path, but often involves navigating bureaucracy.',
    resources: [{ title: 'UPSC (for India)', link: '#' }],
    exams: ['Highly competitive civil service examinations are the primary entry point.'],
    keySkills: ['Leadership', 'Problem-Solving', 'Integrity', 'Public Administration'],
  },
  'military-officer': {
    title: 'Military Officer',
    heroImageId: 'feature-community',
    description: 'Military officers lead and manage members of the armed forces, planning and executing missions to protect national security.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by rank' },
      { icon: BarChart, label: 'Job Growth', value: 'N/A' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Selective recruitment)' },
    ],
    groundReality: 'This is a career of service and sacrifice, requiring discipline, leadership, and the ability to perform under extreme pressure. It involves extensive training and potential deployment to conflict zones.',
    resources: [{ title: 'Indian Army/Navy/Air Force Careers', link: '#' }],
    exams: ['Varies by country, but typically involves physical fitness tests, aptitude tests, and officer training school.'],
    keySkills: ['Leadership', 'Discipline', 'Teamwork', 'Physical Fitness'],
  },
  'customs-officer': {
    title: 'Customs Officer',
    heroImageId: 'feature-community',
    description: 'Customs officers control the flow of goods, including animals, transport, personal effects, and hazardous items, into and out of a country.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by rank' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Government recruitment)' },
    ],
    groundReality: 'This law enforcement role involves inspecting baggage, cargo, and documents to prevent illegal activities like smuggling and terrorism. It requires attention to detail and a strong sense of integrity.',
    resources: [{ title: 'Central Board of Indirect Taxes and Customs (India)', link: '#' }],
    exams: ['Government entrance exams and background checks are required.'],
    keySkills: ['Attention to Detail', 'Integrity', 'Observation Skills', 'Law Enforcement'],
  },
  'tax-inspector': {
    title: 'Tax Inspector',
    heroImageId: 'feature-dashboard',
    description: 'Tax inspectors review financial records of individuals and businesses to ensure they are complying with tax laws.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by rank' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Government recruitment)' },
    ],
    groundReality: 'This role requires strong analytical and investigative skills, as well as a deep understanding of accounting and tax law. It can involve both office work and field audits.',
    resources: [{ title: 'Income Tax Department of India Careers', link: '#' }],
    exams: ['A degree in accounting or a related field is typically required, along with government exams.'],
    keySkills: ['Accounting', 'Analytical Skills', 'Investigative Skills', 'Attention to Detail'],
  },
  'urban-planner': {
    title: 'Urban Planner',
    heroImageId: 'about-hero',
    description: 'Urban planners develop land use plans and programs that help create communities, accommodate population growth, and revitalize physical facilities in towns, cities, counties, and metropolitan areas.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Est. 1,000+/year)' },
    ],
    groundReality: 'This field combines design, data analysis, and public policy to shape the future of our cities. It involves working with community members, developers, and government officials.',
    resources: [{ title: 'American Planning Association', link: '#' }],
    exams: ['A master\'s degree in urban planning is often required. AICP certification is the industry standard.'],
    keySkills: ['Data Analysis', 'Community Engagement', 'Design', 'Policy Knowledge'],
  },
  'agricultural-scientist': {
    title: 'Agricultural Scientist',
    heroImageId: 'about-hero',
    description: 'Agricultural scientists research ways to improve the efficiency and safety of agricultural products and processes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Govt. & private sector)' },
    ],
    groundReality: 'This career can involve lab research, fieldwork, and consulting with farmers. It plays a key role in feeding the world and making agriculture more sustainable.',
    resources: [{ title: 'American Society of Agronomy', link: '#' }],
    exams: ['A bachelor\'s degree in agricultural science is a starting point; many roles require advanced degrees.'],
    keySkills: ['Biology', 'Chemistry', 'Research', 'Problem-Solving'],
  },
  'horticulturist': {
    title: 'Horticulturist',
    heroImageId: 'about-hero',
    description: 'Horticulturists cultivate fruits, vegetables, nuts, and ornamental plants. They work to improve crop yield, quality, and resistance to disease.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Diverse opportunities)' },
    ],
    groundReality: 'This is a hands-on career for people with a green thumb and a love for plants. It can involve working in greenhouses, farms, or botanical gardens.',
    resources: [{ title: 'American Horticultural Society', link: '#' }],
    exams: ['Degrees in horticulture or botany are common.'],
    keySkills: ['Plant Knowledge', 'Patience', 'Physical Work', 'Problem-Solving'],
  },
  'environmental-consultant': {
    title: 'Environmental Consultant',
    heroImageId: 'about-hero',
    description: 'Environmental consultants advise organizations on how to comply with environmental regulations and reduce their environmental impact.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '6% (Faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Growing field)' },
    ],
    groundReality: 'This role combines scientific knowledge with business acumen. It involves site assessments, data analysis, and report writing to help clients with issues like pollution and waste management.',
    resources: [{ title: 'National Association of Environmental Professionals', link: '#' }],
    exams: ['A degree in environmental science or a related field is required.'],
    keySkills: ['Scientific Knowledge', 'Report Writing', 'Regulatory Knowledge', 'Problem-Solving'],
  },
  'wildlife-conservationist': {
    title: 'Wildlife Conservationist',
    heroImageId: 'about-hero',
    description: 'Wildlife conservationists work to protect wildlife and their habitats. They may conduct research, manage protected areas, or work on policy and education.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '1% (Little or no change)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Highly competitive)' },
    ],
    groundReality: 'This is a passion-driven field for animal and nature lovers. The work can be physically demanding and often takes place in remote locations. Funding can be competitive.',
    resources: [{ title: 'Wildlife Conservation Society', link: '#' }],
    exams: ['A degree in biology, ecology, or a related field is necessary. Many roles require a master\'s or PhD.'],
    keySkills: ['Biology/Ecology', 'Field Research', 'Patience', 'Passion'],
  },
  'forestry-officer': {
    title: 'Forestry Officer',
    heroImageId: 'about-hero',
    description: 'Forestry officers manage forests for conservation, recreation, and timber production. They oversee activities like planting, harvesting, and fire prevention.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '1% (Little or no change)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Mainly government jobs)' },
    ],
    groundReality: 'This job is perfect for those who love the outdoors and want to manage natural resources. It involves a mix of scientific knowledge and practical, hands-on work.',
    resources: [{ title: 'Society of American Foresters', link: '#' }],
    exams: ['A bachelor\'s degree in forestry is typically required.'],
    keySkills: ['Forest Management', 'Biology', 'GIS', 'Physical Fitness'],
  },
  'professional-athlete': {
    title: 'Professional Athlete',
    heroImageId: 'feature-community',
    description: 'Professional athletes compete in sports for payment. They dedicate their lives to training and peak performance.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies Extremely' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very Rarely (Extremely competitive)' },
    ],
    groundReality: 'Becoming a professional athlete is incredibly difficult and requires immense talent, dedication, and sacrifice. Careers are often short and the risk of injury is high.',
    resources: [{ title: 'Player associations for specific sports (e.g., NFLPA, NBPA)', link: '#' }],
    exams: ['No exams. Performance is the only metric.'],
    keySkills: ['Talent', 'Discipline', 'Resilience', 'Physical Prowess'],
  },
  'coach': {
    title: 'Coach',
    heroImageId: 'feature-community',
    description: 'Coaches instruct athletes on the fundamentals of a sport and prepare them for competition.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '11% (Much faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Many levels)' },
    ],
    groundReality: 'Coaching is about leadership, strategy, and motivation. It involves long hours, including nights and weekends, and a deep passion for the sport.',
    resources: [{ title: 'National High School Coaches Association', link: '#' }],
    exams: ['Certifications are often required, depending on the level and sport.'],
    keySkills: ['Leadership', 'Strategy', 'Communication', 'Motivation'],
  },
  'sports-analyst': {
    title: 'Sports Analyst',
    heroImageId: 'feature-dashboard',
    description: 'Sports analysts use data to evaluate player performance and team strategies. They work for teams, media outlets, or betting companies.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '7,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High Growth' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Emerging field)' },
    ],
    groundReality: 'This is the intersection of sports and data science. It requires a deep understanding of the sport, as well as strong statistical and programming skills.',
    resources: [{ title: 'Sloan Sports Analytics Conference', link: '#' }],
    exams: ['A degree in statistics, math, or computer science is beneficial.'],
    keySkills: ['Data Analysis', 'Statistics', 'Programming (Python/R)', 'Sports Knowledge'],
  },
  'fitness-trainer': {
    title: 'Fitness Trainer',
    heroImageId: 'feature-community',
    description: 'Fitness trainers and instructors lead, instruct, and motivate individuals or groups in exercise activities.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '14% (Much faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Gyms, freelance)' },
    ],
    groundReality: 'This career is about helping people achieve their health and fitness goals. It requires excellent communication and motivational skills, as well as a deep knowledge of exercise science.',
    resources: [{ title: 'American Council on Exercise (ACE)', link: '#' }],
    exams: ['Certifications from organizations like ACE, NASM, or ACSM are standard.'],
    keySkills: ['Motivation', 'Communication', 'Exercise Science', 'Anatomy'],
  },
  'physical-education-teacher': {
    title: 'Physical Education Teacher',
    heroImageId: 'hero',
    description: 'Physical education (PE) teachers instruct students in sports, physical fitness, and health.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (In schools)' },
    ],
    groundReality: 'This role is about making fitness fun and accessible for all students. It requires patience, energy, and the ability to manage a classroom in a non-traditional setting.',
    resources: [{ title: 'SHAPE America', link: '#' }],
    exams: ['A bachelor\'s degree in physical education and state teaching license are required.'],
    keySkills: ['Patience', 'Energy', 'Classroom Management', 'Sports Knowledge'],
  },
  'social-worker': {
    title: 'Social Worker',
    heroImageId: 'feature-community',
    description: 'Social workers help people solve and cope with problems in their everyday lives. They work with individuals, families, and communities.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '7% (Faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Govt. and NGOs)' },
    ],
    groundReality: 'This can be an emotionally demanding but incredibly rewarding career. It requires empathy, resilience, and strong problem-solving skills to help vulnerable populations.',
    resources: [{ title: 'National Association of Social Workers', link: '#' }],
    exams: ['A Master of Social Work (MSW) and state licensure are typically required for clinical roles.'],
    keySkills: ['Empathy', 'Problem-Solving', 'Advocacy', 'Resilience'],
  },
  'ngo-program-manager': {
    title: 'NGO Program Manager',
    heroImageId: 'feature-community',
    description: 'Program managers in non-governmental organizations (NGOs) plan, execute, and oversee programs that aim to achieve the organization\'s mission.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Competitive)' },
    ],
    groundReality: 'This role requires a blend of passion for a cause and strong project management skills. It involves budgeting, staff management, and reporting on program outcomes.',
    resources: [{ title: 'InsideNGO', link: '#' }],
    exams: ['A master\'s degree in a relevant field (like public health or international development) is often preferred.'],
    keySkills: ['Project Management', 'Budgeting', 'Leadership', 'Passion'],
  },
  'community-organizer': {
    title: 'Community Organizer',
    heroImageId: 'feature-community',
    description: 'Community organizers work to build power within communities to bring about social change. They identify common problems and unite people to take action.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '3,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Mainly non-profits)' },
    ],
    groundReality: 'This is grassroots work that requires strong interpersonal skills, a deep commitment to social justice, and the ability to mobilize volunteers. The hours can be long and irregular.',
    resources: [{ title: 'Center for Community Change', link: '#' }],
    exams: ['No formal exams. Experience in activism and volunteering is key.'],
    keySkills: ['Leadership', 'Communication', 'Advocacy', 'Persistence'],
  },
  'fundraising-specialist': {
    title: 'Fundraising Specialist',
    heroImageId: 'feature-dashboard',
    description: 'Fundraising specialists (or development officers) raise money for non-profit organizations from individuals, foundations, and corporations.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '9% (Faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Demand in non-profits)' },
    ],
    groundReality: 'This career is about building relationships and telling compelling stories to inspire giving. It requires strong communication and networking skills.',
    resources: [{ title: 'Association of Fundraising Professionals', link: '#' }],
    exams: ['Certifications like the CFRE (Certified Fundraising Executive) are available.'],
    keySkills: ['Communication', 'Relationship Building', 'Persuasion', 'Writing'],
  },
  'human-rights-advocate': {
    title: 'Human Rights Advocate',
    heroImageId: 'feature-community',
    description: 'Human rights advocates work to protect and promote human rights around the world through research, advocacy, and litigation.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies Widely' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Highly competitive)' },
    ],
    groundReality: 'This is a mission-driven field that can be emotionally challenging. It often requires an advanced degree in law or international relations and may involve working in difficult or dangerous environments.',
    resources: [{ title: 'Human Rights Watch', link: '#' }],
    exams: ['A law degree (JD) or master\'s in a related field is common.'],
    keySkills: ['Advocacy', 'Research', 'Writing', 'Passion for Justice'],
  },
  'pilot': {
    title: 'Pilot',
    heroImageId: 'hero',
    description: 'Pilots fly and navigate airplanes, helicopters, and other aircraft.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '15,00,000+ Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (High training cost)' },
    ],
    groundReality: 'Becoming a pilot requires extensive training and a high level of responsibility. The lifestyle can involve irregular schedules and significant time away from home.',
    resources: [{ title: 'Federal Aviation Administration (FAA)', link: '#' }],
    exams: ['FAA licenses (Private, Commercial, ATP) and type ratings are required, involving written, oral, and practical exams.'],
    keySkills: ['Responsibility', 'Spatial Awareness', 'Decision-Making', 'Calm Under Pressure'],
  },
  'supply-chain-manager': {
    title: 'Supply Chain Manager',
    heroImageId: 'feature-dashboard',
    description: 'Supply chain managers oversee and coordinate the entire process of getting a product from supplier to consumer.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '12,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Integral to business)' },
    ],
    groundReality: 'This is a logistics-heavy role that involves planning, procurement, inventory management, and transportation. It requires excellent organizational and problem-solving skills.',
    resources: [{ title: 'Association for Supply Chain Management (ASCM)', link: '#' }],
    exams: ['Certifications like CSCP (Certified Supply Chain Professional) are highly valued.'],
    keySkills: ['Logistics', 'Planning', 'Negotiation', 'Problem-Solving'],
  },
  'logistics-analyst': {
    title: 'Logistics Analyst',
    heroImageId: 'feature-dashboard',
    description: 'Logistics analysts analyze and coordinate an organization\'s supply chain. They manage the entire life cycle of a product, from acquisition to distribution.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Data-driven logistics)' },
    ],
    groundReality: 'This is a data-driven role focused on optimizing processes, reducing costs, and improving efficiency within the supply chain.',
    resources: [{ title: 'SOLE - The International Society of Logistics', link: '#' }],
    exams: ['A degree in supply chain management or a related field is common.'],
    keySkills: ['Data Analysis', 'Problem-Solving', 'Logistics Software', 'Attention to Detail'],
  },
  'transport-planner': {
    title: 'Transport Planner',
    heroImageId: 'about-hero',
    description: 'Transport planners develop strategies to meet the transportation needs of people and goods, working on projects like public transit systems, road networks, and cycling infrastructure.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '8,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Public & private sector)' },
    ],
    groundReality: 'This role is similar to urban planning but with a specific focus on transportation. It involves data analysis, modeling, and public consultation.',
    resources: [{ title: 'Institute of Transportation Engineers', link: '#' }],
    exams: ['A degree in urban planning, civil engineering, or geography is common.'],
    keySkills: ['Data Analysis', 'Modeling', 'Policy Knowledge', 'Communication'],
  },
  'shipping-coordinator': {
    title: 'Shipping Coordinator',
    heroImageId: 'feature-dashboard',
    description: 'Shipping coordinators manage the logistics of sending and receiving products, preparing shipping documents, and tracking shipments.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Core to commerce)' },
    ],
    groundReality: 'This is a hands-on logistics role that requires strong organizational skills and attention to detail to ensure that shipments are sent and received accurately and on time.',
    resources: [{ title: 'Logistics & Supply Chain Education', link: '#' }],
    exams: ['No specific exams, but experience in logistics or a related field is beneficial.'],
    keySkills: ['Organization', 'Attention to Detail', 'Problem-Solving', 'Communication'],
  },
  'renewable-energy-engineer': {
    title: 'Renewable Energy Engineer',
    heroImageId: 'hero',
    description: 'Renewable energy engineers design and develop systems that harness energy from sources like the sun, wind, and water.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '8,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High Growth' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Growing sector)' },
    ],
    groundReality: 'This is a rapidly growing field for engineers passionate about sustainability. It involves a mix of design, research, and project management.',
    resources: [{ title: 'American Solar Energy Society', link: '#' }],
    exams: ['A degree in mechanical, electrical, or chemical engineering is common.'],
    keySkills: ['Engineering Principles', 'Problem-Solving', 'Project Management', 'Passion for Sustainability'],
  },
  'petroleum-engineer': {
    title: 'Petroleum Engineer',
    heroImageId: 'hero',
    description: 'Petroleum engineers design and develop methods for extracting oil and gas from deposits below the Earth\'s surface.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '12,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Cyclical industry)' },
    ],
    groundReality: 'This is a highly technical and often lucrative field, but it is also subject to the boom and bust cycles of the energy market. It can involve working in remote locations.',
    resources: [{ title: 'Society of Petroleum Engineers', link: '#' }],
    exams: ['A degree in petroleum engineering is required.'],
    keySkills: ['Geology', 'Physics', 'Mathematics', 'Problem-Solving'],
  },
  'utility-operations-manager': {
    title: 'Utility Operations Manager',
    heroImageId: 'feature-dashboard',
    description: 'Utility operations managers oversee the generation, transmission, and distribution of electricity, gas, or water.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '10,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Requires experience)' },
    ],
    groundReality: 'This is a critical management role that ensures essential services are delivered reliably and safely. It requires technical knowledge and strong leadership skills.',
    resources: [{ title: 'American Public Power Association', link: '#' }],
    exams: ['Experience in the utility industry and often an engineering or business degree are required.'],
    keySkills: ['Leadership', 'Project Management', 'Technical Knowledge', 'Safety Management'],
  },
  'ehs-specialist': {
    title: 'Environmental Health & Safety Specialist',
    heroImageId: 'feature-community',
    description: 'EHS specialists ensure that organizations comply with environmental regulations and maintain a safe workplace for employees.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Required in many industries)' },
    ],
    groundReality: 'This role is crucial in many industries, especially manufacturing, energy, and construction. It involves inspections, training, and policy development.',
    resources: [{ title: 'Board of Certified Safety Professionals', link: '#' }],
    exams: ['Certifications like the CSP (Certified Safety Professional) are highly valued.'],
    keySkills: ['Regulatory Knowledge', 'Attention to Detail', 'Communication', 'Problem-Solving'],
  },
  'power-plant-technician': {
    title: 'Power Plant Technician',
    heroImageId: 'hero',
    description: 'Power plant operators and technicians control the machinery that generates electricity. They monitor and maintain systems in power plants.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Essential service)' },
    ],
    groundReality: 'This is a highly skilled technical role that requires a deep understanding of mechanical and electrical systems. The work is often done in shifts to ensure 24/7 operation.',
    resources: [{ title: 'Energy.gov', link: '#' }],
    exams: ['Vocational training or an associate\'s degree is common, along with extensive on-the-job training.'],
    keySkills: ['Technical Skills', 'Problem-Solving', 'Attention to Detail', 'Calm Under Pressure'],
  },
  'fashion-designer': {
    title: 'Fashion Designer',
    heroImageId: 'career-graphic-designer',
    description: 'Fashion designers create original clothing, accessories, and footwear. They sketch designs, select fabrics and patterns, and give instructions on how to make the products they designed.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '1% (Little or no change)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Highly competitive)' },
    ],
    groundReality: 'This is a highly creative and competitive field. It requires a strong artistic sense, knowledge of fashion history and trends, and technical skills in sewing and pattern-making.',
    resources: [{ title: 'Council of Fashion Designers of America (CFDA)', link: '#' }],
    exams: ['A degree in fashion design is the typical path. A strong portfolio is essential.'],
    keySkills: ['Creativity', 'Drawing', 'Sewing/Draping', 'Trend Awareness'],
  },
  'textile-specialist': {
    title: 'Textile Specialist',
    heroImageId: 'career-graphic-designer',
    description: 'Textile specialists (or technologists) work on the development and production of fabrics. They research and develop new fibers, yarns, and finishes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Niche field)' },
    ],
    groundReality: 'This role combines science and creativity. It can involve lab work, testing fabric properties, and working with designers and manufacturers.',
    resources: [{ title: 'American Association of Textile Chemists and Colorists', link: '#' }],
    exams: ['A degree in textile science, chemistry, or a related field is usually required.'],
    keySkills: ['Chemistry', 'Material Science', 'Problem-Solving', 'Attention to Detail'],
  },
  'interior-designer': {
    title: 'Interior Designer',
    heroImageId: 'about-hero',
    description: 'Interior designers make interior spaces functional, safe, and beautiful by determining space requirements and selecting decorative items, such as colors, lighting, and materials.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '1% (Little or no change)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Many freelance)' },
    ],
    groundReality: 'This career requires both creativity and technical knowledge. It involves working closely with clients, architects, and contractors to bring a vision to life.',
    resources: [{ title: 'American Society of Interior Designers (ASID)', link: '#' }],
    exams: ['A degree in interior design is standard. NCIDQ certification is the professional benchmark.'],
    keySkills: ['Creativity', 'Spatial Awareness', 'Project Management', 'CAD'],
  },
  'industrial-product-designer': {
    title: 'Industrial/Product Designer',
    heroImageId: 'hero',
    description: 'Industrial designers develop the concepts for manufactured products, such as cars, home appliances, and toys. They combine art, business, and engineering to make products that people use every day.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Competitive)' },
    ],
    groundReality: 'This field is about problem-solving on a physical level. It involves sketching, 3D modeling, and prototyping to create products that are both functional and aesthetically pleasing.',
    resources: [{ title: 'Industrial Designers Society of America (IDSA)', link: '#' }],
    exams: ['A bachelor\'s degree in industrial design, architecture, or engineering is usually required.'],
    keySkills: ['Creativity', 'Problem-Solving', '3D Modeling/CAD', 'Sketching'],
  },
  'stylist': {
    title: 'Stylist',
    heroImageId: 'career-graphic-designer',
    description: 'Stylists select the clothing and accessories for published editorial features, print or television advertising campaigns, music videos, concert performances, and any public appearances made by celebrities.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies Widely' },
      { icon: BarChart, label: 'Job Growth', value: 'Varies' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Network-based)' },
    ],
    groundReality: 'This is a fast-paced, networking-heavy career in the fashion industry. It requires an excellent eye for style, knowledge of trends, and strong interpersonal skills.',
    resources: [{ title: 'Fashionista.com', link: '#' }],
    exams: ['No formal exams. Experience, networking, and a strong portfolio are key.'],
    keySkills: ['Fashion Knowledge', 'Networking', 'Creativity', 'Communication'],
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {data.stats.map((stat: any) => (
              <Card key={stat.label} className="text-center flex flex-col">
                <CardHeader>
                    <div className="p-3 bg-primary rounded-full w-fit mx-auto mb-2">
                        <stat.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                  <CardDescription>{stat.label}</CardDescription>
                  <CardTitle className="text-2xl">{stat.value}</CardTitle>
                </CardHeader>
                 {(stat.label === 'Average Salary' || stat.label === 'Job Availability' || stat.label === 'Job Growth') && (
                    <CardFooter className="justify-center pt-0 mt-auto">
                        <p className="text-xs text-muted-foreground">
                          {stat.label === 'Job Growth' ? 'Projected 10-year outlook' : 'Source: Industry averages (estimate)'}
                        </p>
                    </CardFooter>
                 )}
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
                            {data.resources.map((res: any) => (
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
                        {data.keySkills.map((skill: any) => (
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
                            {data.exams.map((exam: any, i: number) => (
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

