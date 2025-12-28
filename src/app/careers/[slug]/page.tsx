
'use client';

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
import { useParams } from 'next/navigation';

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
    groundReality: 'Highs: The thrill of solving complex puzzles with code, building products that millions might use, and constant learning in an ever-evolving field. The collaborative environment can be very rewarding. Lows: Can involve long hours, especially before deadlines, and the pressure to keep skills updated is constant. Debugging complex issues can be frustrating.',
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
    groundReality: 'Highs: The creative satisfaction of bringing an idea to life, working in collaborative teams, and the flexibility that often comes with developer roles. Lows: The work can be repetitive at times, and dealing with vague requirements or difficult clients (in freelance/agency settings) can be challenging.',
    resources: [
      { title: 'HackerRank', link: 'https://www.hackerrank.com/' },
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
    groundReality: 'Highs: The excitement of uncovering hidden insights from data that can shape major business decisions. It feels like being a detective for numbers. The field is intellectually stimulating and highly valued. Lows: A significant portion of the job (often 80%) is "data janitor" work: cleaning and preparing messy data, which can be tedious. Communicating complex findings to non-technical audiences can also be a challenge.',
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
    groundReality: 'Highs: The satisfaction of being a digital protector, constantly outsmarting attackers. The field is dynamic, important, and always presents new puzzles to solve. Lows: It can be a high-stress, 24/7 responsibility, especially during a security breach. The need to constantly be aware of new threats can be mentally taxing.',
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
    groundReality: 'Highs: Seeing your tangible design come to life, whether it\'s a tiny component or a massive machine. It combines creativity with physics-based problem-solving. Lows: The design process can be slow and iterative, with many regulations and testing requirements. A mistake in calculations can have significant real-world consequences.',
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
    groundReality: 'Highs: The immense satisfaction of seeing a bridge, building, or dam you designed become part of the landscape for generations. The work has a very real, tangible impact on society. Lows: Projects can be extremely long-term, and dealing with government regulations, permits, and budget constraints can be a slow, bureaucratic process.',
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
    groundReality: 'Highs: The joy of visual problem-solving and seeing your creative ideas come to life. The work can be varied and allows for a lot of personal expression. Lows: Dealing with subjective client feedback ("I don\'t like it, but I don\'t know why") can be frustrating. The industry is competitive, and deadlines can be tight.',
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
    groundReality: 'Highs: The challenge of analyzing market trends and making predictions that can lead to significant financial gains. It\'s a role with a direct impact on business success. Lows: The pressure to make accurate forecasts can be high. The work can be very demanding, especially during reporting periods, and often involves long hours staring at spreadsheets.',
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
    groundReality: 'Highs: The satisfaction of bringing order to financial chaos and ensuring accuracy. It\'s a highly stable and respected profession. Lows: The work can be repetitive and detail-oriented, which some may find tedious. The pressure during tax season or quarter-end closing can be intense.',
    resources: [
      { title: 'AccountingCoach', link: '#' },
      { title: 'AICPA', link: '#' },
    ],
    exams: ['CPA (Certified Public Accountant) is a key certification for public accountants.'],
    keySkills: ['Attention to Detail', 'Tax Law', 'Auditing', 'Bookkeeping'],
  },
  'auditor': {
    title: 'Auditor',
    heroImageId: 'feature-dashboard',
    description: 'Auditors independently check and verify the financial records and statements of organizations to ensure they are accurate and comply with laws and regulations.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '8,50,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '6% (Faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Est. 10,000+/year)' },
    ],
    groundReality: 'Highs: It\'s like being a financial detective. You play a crucial role in maintaining trust and integrity in the business world. The work is stable and provides a strong foundation for a career in finance. Lows: The work can be highly repetitive and involves a lot of box-ticking. You are often seen as an outsider by the company you are auditing, and the travel can be extensive during busy season.',
    resources: [
      { title: 'The Institute of Internal Auditors (IIA)', link: '#' },
    ],
    exams: ['Certifications like Certified Internal Auditor (CIA) or Certified Public Accountant (CPA) are standard.'],
    keySkills: ['Attention to Detail', 'Skepticism', 'Accounting', 'Communication'],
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
    groundReality: 'Highs: The challenge of solving complex business problems and seeing your recommendations make a real impact. You get to work with different industries and learn constantly. Lows: The lifestyle can be demanding, often involving frequent travel and long hours. You constantly have to prove your value to clients, which can be high-pressure.',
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
    groundReality: 'Highs: The satisfaction of shaping a positive company culture and helping employees grow in their careers. You get to be at the center of the organization\'s people strategy. Lows: HR professionals often have to handle difficult situations, like employee disputes or layoffs, which can be emotionally taxing. Balancing the needs of the company with the needs of employees is a constant challenge.',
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
    groundReality: 'Highs: The thrill of working on high-stakes, multi-billion dollar deals that make headlines. The financial rewards and career progression can be exceptional. Lows: The work-life balance is notoriously poor, with extremely long hours and a high-pressure, "always-on" culture. The work is incredibly demanding and competitive.',
    resources: [
      { title: 'Mergers & Inquisitions', link: '#' },
      { title: 'Wall Street Oasis', link: '#' },
    ],
    exams: ['FINRA licenses like the Series 7 and Series 63 are often required.'],
    keySkills: ['Financial Modeling', 'Valuation', 'Negotiation', 'High Stamina'],
  },
    'doctor': {
    title: 'Doctor',
    heroImageId: 'feature-community',
    description: 'Doctors diagnose and treat injuries or illnesses. They examine patients; take medical histories; prescribe medications; and order, perform, and interpret diagnostic tests.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '18,00,000+ Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '3% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Est. 25,000+/year)' },
    ],
    groundReality: 'Highs: The profound satisfaction of helping and healing people. It\'s a highly respected and intellectually stimulating career where you make a direct impact on lives. Lows: The path to becoming a physician is incredibly long and expensive. The job involves high-stakes decisions, immense responsibility, and can be emotionally and physically draining.',
    resources: [
      { title: 'American Medical Association (AMA)', link: '#' },
      { title: 'Khan Academy - MCAT', link: '#' },
    ],
    exams: ['MCAT (Medical College Admission Test) is required for medical school. USMLE (United States Medical Licensing Examination) is required for licensure.'],
    keySkills: ['Empathy', 'Problem-Solving', 'Communication', 'Medical Knowledge'],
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
    groundReality: 'Highs: The profound satisfaction of helping and healing people. It\'s a highly respected and intellectually stimulating career where you make a direct impact on lives. Lows: The path to becoming a physician is incredibly long and expensive. The job involves high-stakes decisions, immense responsibility, and can be emotionally and physically draining.',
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
    groundReality: 'Highs: The unique ability to physically correct problems and save lives. It\'s a career that demands the highest levels of skill, precision, and focus, which can be incredibly rewarding. Lows: The training is among the longest and most demanding of any profession. The work is extremely high-pressure, with little room for error, and the physical and emotional toll can be immense.',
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
    groundReality: 'Highs: The deep personal connection with patients and the satisfaction of providing direct care and comfort. Nurses are often the heart of healthcare. Lows: The work can be physically and emotionally exhausting. Nurses often work long shifts and have to deal with difficult patients and high-stress situations.',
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
    groundReality: 'Highs: Being a trusted and accessible healthcare expert in the community. The role is critical for patient safety and involves a deep knowledge of pharmacology. Lows: The job can be repetitive, with a high volume of prescriptions to fill. Dealing with insurance companies and ensuring accuracy under pressure can be stressful.',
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
    groundReality: 'Highs: The deep reward of helping people navigate their mental health and improve their lives. The work is intellectually fascinating and deeply human. Lows: The work can be emotionally draining, as you absorb patients\' struggles (known as compassion fatigue). Progress can be slow, and the path to licensure requires many years of advanced education.',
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
    groundReality: 'Highs: The joy of seeing a student finally understand a concept (the "aha!" moment). You have a direct and lasting impact on the next generation. Lows: The work extends far beyond the school day, with lesson planning, grading, and parent communication. The job can be emotionally demanding and is often under-resourced.',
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
    groundReality: 'Highs: The freedom to become a world expert in a topic you love. You get to mentor students and contribute new knowledge to humanity. The schedule can be flexible. Lows: The path to becoming a tenured professor is extremely competitive ("publish or perish"). The job involves a constant juggle between teaching, research, and administrative duties.',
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
    groundReality: 'Highs: The satisfaction of helping professionals develop new skills. The role is often dynamic and involves interacting with many different people. Lows: It can be challenging to keep a diverse audience engaged. Corporate priorities can shift, and travel can be frequent, leading to an inconsistent schedule.',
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
    groundReality: 'Highs: A creative role that blends education, writing, and technology. You get to build effective learning solutions from scratch. Lows: The work is very project and deadline-driven. It can be challenging to translate complex topics from subject matter experts into clear, engaging content.',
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
    groundReality: 'Highs: The ability to influence educational systems on a large scale and solve complex problems. The work is strategic and impactful. Lows: This role typically requires years of experience in education first. Change in large systems can be slow and bureaucratic, and travel is often required.',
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
    groundReality: 'Highs: The thrill of breaking an important story and holding power accountable. It\'s a career for the curious and a cornerstone of democracy. Lows: The industry is highly competitive with declining job prospects. The hours are irregular, the deadlines are tight, and the work can be emotionally taxing.',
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
    groundReality: 'Highs: The unparalleled joy of performance and connecting with an audience. The work is creative, expressive, and can be incredibly fun. Lows: The industry is defined by constant rejection and financial instability. It requires immense resilience, and only a tiny fraction of actors achieve fame and fortune.',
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
    groundReality: 'Highs: A great blend of creativity and data analysis. Seeing a campaign you created succeed and drive business growth is very rewarding. Lows: The field is fast-paced, and it can be hard to keep up with new trends and technologies. Proving the direct impact (ROI) of your marketing efforts can be a constant pressure.',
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
    groundReality: 'Highs: The ultimate creative freedom to build your own brand and connect directly with an audience. The potential for growth is limitless. Lows: It\'s a huge grind. Success requires relentless consistency, and income can be very unstable, especially at the start. You are the writer, editor, marketer, and community manager all in one.',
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
    groundReality: 'Highs: The intellectual challenge of building a logical argument and the satisfaction of winning a case or achieving justice for a client. It\'s a highly respected profession. Lows: The education is expensive, and the work is incredibly demanding with long hours of detailed research and writing. The adversarial nature of the job can be stressful.',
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
    groundReality: 'Highs: A position of immense responsibility and respect, with the power to interpret law and deliver justice. It is the pinnacle of a legal career. Lows: Becoming a judge requires a long and distinguished career as a lawyer. The decisions you make have profound impacts on people\'s lives, which is a heavy burden, and you must remain isolated from public opinion.',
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
    groundReality: 'Highs: The ability to use research and data to influence important decisions and improve society. The work is intellectually stimulating and mission-driven. Lows: Change can be slow and political, and your well-researched recommendations may be ignored for political reasons. The work is often behind-the-scenes with little public recognition.',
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
    groundReality: 'Highs: The honor of representing your country and the opportunity to live abroad and experience different cultures. The work is high-stakes and globally important. Lows: It is an extremely competitive field to enter. The lifestyle involves constant relocation, which can be hard on personal and family life, and you may be posted in difficult or dangerous locations.',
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
    groundReality: 'Highs: The satisfaction of running programs that provide essential public services and improve communities. It\'s a career of public service with strong leadership opportunities. Lows: Navigating government bureaucracy and "red tape" can be slow and frustrating. Public scrutiny and budget limitations are constant challenges.',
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
    groundReality: 'Highs: The pure thrill of discovery and contributing to human knowledge. You are driven by curiosity and have intellectual freedom. Lows: Research is a process of frequent failure, and breakthroughs are rare. The career path is highly dependent on securing funding and grants, which is a constant, stressful cycle of writing and rejection.',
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
    groundReality: 'Highs: Working on cutting-edge science that can lead to new medicines or sustainable products. The lab work is precise and can feel like solving a biological puzzle. Lows: The work requires extreme precision and patience, as experiments can fail for tiny reasons. Progress can be slow, and many projects don\'t make it to a final product.',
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
    groundReality: 'Highs: The satisfaction of understanding and manipulating matter at a molecular level. The work is foundational to many industries, from pharmaceuticals to materials science. Lows: Lab work requires strict adherence to safety protocols and can involve handling hazardous materials. The process of developing new compounds can be long and full of trial and error.',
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
    groundReality: 'Highs: A career driven by passion for protecting the planet. The work can involve a rewarding mix of outdoor fieldwork and analytical lab work. Lows: The fieldwork can be physically demanding and in harsh conditions. It can be frustrating to see environmental problems up close, and progress on a large scale can feel slow.',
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
    groundReality: 'Highs: The joy of tackling the biggest questions about the universe. It\'s a career of pure, deep intellectual curiosity. Lows: The work is highly abstract and theoretical, with few immediate real-world applications. Career paths outside of academia are limited, and a Ph.D. is almost always a requirement.',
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
    groundReality: 'Highs: It\'s a dynamic, people-focused role. The satisfaction of creating a great experience for guests is very rewarding. Lows: It is not a 9-to-5 job. You are on call 24/7 to handle any issue that arises, from a plumbing emergency to a difficult guest. The work can be high-stress and the hours are long and irregular.',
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
    groundReality: 'Highs: The creative joy of working with food and the adrenaline rush of a busy dinner service. Seeing customers love your food is a huge reward. Lows: The work is extremely physically demanding, with long hours on your feet in a hot, high-pressure environment. The pay is often low, especially early in your career.',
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
    groundReality: 'Highs: The satisfaction of seeing a perfectly executed event come to life and creating memorable experiences for people. The work is social and dynamic. Lows: It is one of the most stressful jobs. You are the ultimate problem-solver, and something always goes wrong. The hours are long and irregular, including nights and weekends.',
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
    groundReality: 'Highs: You get paid to share your passion for a place or topic with new people every day. The work is active and social. Lows: The income can be seasonal and unstable. It can be repetitive to give the same tour over and over, and dealing with difficult or uninterested tourists can be draining.',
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
    groundReality: 'Highs: The joy of crafting dream vacations for people and using your expert knowledge of the world. Getting travel perks is a big plus. Lows: The industry is highly competitive with online booking sites. You are on the hook when things go wrong for your clients (e.g., cancelled flights), which can be very stressful.',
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
    groundReality: 'Highs: It\'s a respected, in-demand trade where you get to do hands-on problem-solving. You can earn a good living without a 4-year degree. Lows: The work is physically demanding and can be dangerous if safety protocols aren\'t followed. It can involve working in uncomfortable spaces like crawlspaces or attics.',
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
    groundReality: 'Highs: Plumbers are always in demand. It\'s a stable career with good earning potential where you solve essential, real-world problems. Lows: The work is often physically demanding and can be dirty. You are often on call for emergencies at all hours.',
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
    groundReality: 'Highs: The satisfaction of diagnosing and fixing a complex mechanical problem. It\'s a great career for those who love cars and working with their hands. Lows: The work environment can be noisy and physically dirty. Keeping up with the complex electronics in modern cars requires constant learning.',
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
    groundReality: 'Highs: The satisfaction of building things with your hands and seeing your work take shape. It\'s a skilled trade with a tangible output. Lows: The work is very physically demanding and has a high risk of injury. The job is often subject to weather conditions and the boom-and-bust cycles of the construction industry.',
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
    groundReality: 'Highs: Welding is a crucial, respected skill used in everything from skyscrapers to race cars. It\'s a craft that requires precision and a steady hand. Lows: The work is physically demanding and exposes you to heat, fumes, and bright light, requiring strict safety measures. It can be repetitive.',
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
    groundReality: 'Highs: A stable and respected career with the opportunity to have a large-scale impact on society. The job security and benefits are typically very good. Lows: Entry is through extremely competitive exams. The work can be bureaucratic and slow-moving, and you may face political pressure or public scrutiny.',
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
    groundReality: 'Highs: The honor of serving your country, unparalleled leadership training, and a strong sense of camaraderie. Lows: It is a career of immense personal sacrifice, requiring you to go wherever you are posted and potentially face life-threatening situations. The rigid hierarchy is not for everyone.',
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
    groundReality: 'Highs: Being on the front lines of national security, preventing illegal activities. The work is important and can be exciting. Lows: The work can be routine, involving a lot of checks and paperwork. You may have to deal with difficult or uncooperative people, and the hours can be irregular.',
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
    groundReality: 'Highs: The satisfaction of investigative work, ensuring fairness and compliance in the financial system. It\'s a stable government job with authority. Lows: The work is confrontational by nature, and people are generally not happy to see you. It requires meticulous attention to detail and can be stressful.',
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
    groundReality: 'Highs: The ability to shape the future of cities and communities for the better. The work is a creative and analytical blend of design, policy, and community engagement. Lows: Progress can be extremely slow, bogged down by public meetings and political processes. It\'s often impossible to please all stakeholders.',
    resources: [{ title: 'American Planning Association', link: '#' }],
    exams: ['A master\'s degree in urban planning is often required. AICP certification is the industry standard.'],
    keySkills: ['Data Analysis', 'Community Engagement', 'Design', 'Policy Knowledge'],
  },
  'agricultural-scientist': {
    title: 'Agricultural Scientist',
    heroImageId: 'about-hero',
    description: 'Agricultural scientists research ways to improve the efficiency and safety of agricultural products and processes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6L-14L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '6%' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Govt. & private sector)' },
    ],
    groundReality: 'Highs: Playing a key role in feeding the world and make farming more sustainable. The work can involve a satisfying mix of lab research and hands-on fieldwork. Lows: Research can be slow, and funding can be dependent on grants. The work is often tied to seasonal cycles.',
    resources: [{ title: 'American Society of Agronomy', link: '#' }],
    exams: ['A bachelor\'s degree in agricultural science is a starting point; many roles require advanced degrees.'],
    keySkills: ['Biology', 'Chemistry', 'Research', 'Problem-Solving'],
  },
  'horticulturist': {
    title: 'Horticulturist',
    heroImageId: 'about-hero',
    description: 'Horticulturists cultivate fruits, vegetables, nuts, and ornamental plants. They work to improve crop yield, quality, and resistance to disease.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4L-10L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '4%' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Diverse opportunities)' },
    ],
    groundReality: 'Highs: A career for those who genuinely love working with plants. You get to be outdoors and see the direct results of your care and effort. Lows: The work is physically demanding and subject to the whims of weather and pests. The pay may not be as high as in other scientific fields.',
    resources: [{ title: 'American Horticultural Society', link: '#' }],
    exams: ['Degrees in horticulture or botany are common.'],
    keySkills: ['Plant Knowledge', 'Patience', 'Physical Work', 'Problem-Solving'],
  },
  'environmental-consultant': {
    title: 'Environmental Consultant',
    heroImageId: 'about-hero',
    description: 'Environmental consultants advise organizations on how to comply with environmental regulations and reduce their environmental impact.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '7L-18L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '8% (Faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Growing field)' },
    ],
    groundReality: 'Highs: You get to be a problem-solver for the planet, helping companies become more sustainable. The work is important and varied. Lows: You often have to deliver bad news or costly recommendations to clients. The work can involve a lot of dense reports and navigating complex legal regulations.',
    resources: [{ title: 'National Association of Environmental Professionals', link: '#' }],
    exams: ['A degree in environmental science or a related field is required.'],
    keySkills: ['Scientific Knowledge', 'Report Writing', 'Regulatory Knowledge', 'Problem-Solving'],
  },
  'wildlife-conservationist': {
    title: 'Wildlife Conservationist',
    heroImageId: 'about-hero',
    description: 'Wildlife conservationists work to protect wildlife and their habitats. They may conduct research, manage protected areas, or work on policy and education.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '3L-7L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '5% (Little or no change)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Govt./NGO Limited)' },
    ],
    groundReality: 'Highs: A true passion-driven career for animal lovers. The fieldwork can take you to incredible, remote places. Lows: It\'s a very competitive field with low pay and high educational requirements. The work can be physically demanding and emotionally draining when conservation efforts fail.',
    resources: [{ title: 'Wildlife Conservation Society', link: '#' }],
    exams: ['A degree in biology, ecology, or a related field is necessary. Many roles require a master\'s or PhD.'],
    keySkills: ['Biology/Ecology', 'Field Research', 'Patience', 'Passion'],
  },
  'forestry-officer': {
    title: 'Forestry Officer',
    heroImageId: 'about-hero',
    description: 'Forestry officers manage forests for conservation, recreation, and timber production. They oversee activities like planting, harvesting, and fire prevention.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: ' 6L-12L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '1% (Little or no change)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Mainly government jobs)' },
    ],
    groundReality: 'Highs: A career spent largely outdoors, managing and protecting natural resources for future generations. Lows: The job can be physically demanding and may require living in remote areas. You may have to balance competing interests of conservation and commercial logging.',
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
    groundReality: 'Highs: The chance to get paid for playing a sport you love at the highest level. The potential for fame and high earnings. Lows: The odds of making it are astronomically small. The career is short, physically punishing, and the risk of a career-ending injury is always present. There is intense public pressure and scrutiny.',
    resources: [{ title: 'Player associations for specific sports (e.g., NFLPA, NBPA)', link: '#' }],
    exams: ['No exams. Performance is the only metric.'],
    keySkills: ['Talent', 'Discipline', 'Resilience', 'Physical Prowess'],
  },
  'coach': {
    title: 'Coach',
    heroImageId: 'feature-community',
    description: 'Coaches instruct athletes on the fundamentals of a sport and prepare them for competition.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4L-12L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '9% (Much faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Many levels)' },
    ],
    groundReality: 'Highs: The fulfillment of mentoring athletes and building a winning team. It\'s a career of leadership and strategy. Lows: The hours are long and often include nights and weekends. Your job security is often tied directly to your team\'s win-loss record.',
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
    groundReality: 'Highs: A dream job for sports fans who also love numbers. You get to find hidden truths in the games you love. Lows: It\'s a highly competitive, emerging field. The work is less about watching games and more about data cleaning and statistical modeling in front of a computer.',
    resources: [{ title: 'Sloan Sports Analytics Conference', link: '#' }],
    exams: ['A degree in statistics, math, or computer science is beneficial.'],
    keySkills: ['Data Analysis', 'Statistics', 'Programming (Python/R)', 'Sports Knowledge'],
  },
  'fitness-trainer': {
    title: 'Fitness Trainer',
    heroImageId: 'feature-community',
    description: 'Fitness trainers and instructors lead, instruct, and motivate individuals or groups in exercise activities.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '3L-8L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '14% (Much faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Gyms, freelance)' },
    ],
    groundReality: 'Highs: Helping people achieve their health goals is incredibly rewarding. The work is active and you can often set your own schedule. Lows: The income can be unstable, especially when starting out. You have to be a constant source of motivation, even on days you don\'t feel like it, and the hours can be very early or late.',
    resources: [{ title: 'American Council on Exercise (ACE)', link: '#' }],
    exams: ['Certifications from organizations like ACE, NASM, or ACSM are standard.'],
    keySkills: ['Motivation', 'Communication', 'Exercise Science', 'Anatomy'],
  },
  'physical-education-teacher': {
    title: 'Physical Education Teacher',
    heroImageId: 'hero',
    description: 'Physical education (PE) teachers instruct students in sports, physical fitness, and health.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4L-9L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '2-3% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (In schools)' },
    ],
    groundReality: 'Highs: A great way to share your love of sports and fitness with kids. You get to be active all day. Lows: It can be challenging to manage a large group of energetic kids. PE programs are often the first to face budget cuts in schools.',
    resources: [{ title: 'SHAPE America', link: '#' }],
    exams: ['A bachelor\'s degree in physical education and state teaching license are required.'],
    keySkills: ['Patience', 'Energy', 'Classroom Management', 'Sports Knowledge'],
  },
  'social-worker': {
    title: 'Social Worker',
    heroImageId: 'feature-community',
    description: 'Social workers help people solve and cope with problems in their everyday lives. They work with individuals, families, and communities.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '3L-4L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '7% (Faster than average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Govt. and NGOs)' },
    ],
    groundReality: 'Highs: A deeply meaningful career where you directly help people in need and advocate for vulnerable populations. Lows: The work is emotionally draining and can lead to burnout. Caseloads are often high, and resources are limited. The pay is low for the level of stress and education required.',
    resources: [{ title: 'National Association of Social Workers', link: '#' }],
    exams: ['A Master of Social Work (MSW) and state licensure are typically required for clinical roles.'],
    keySkills: ['Empathy', 'Problem-Solving', 'Advocacy', 'Resilience'],
  },
  'ngo-program-manager': {
    title: 'NGO Program Manager',
    heroImageId: 'feature-community',
    description: 'Program managers in non-governmental organizations (NGOs) plan, execute, and oversee programs that aim to achieve the organization\'s mission.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6L-9L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '6%' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Competitive & Funding Dependent)' },
    ],
    groundReality: 'Highs: You get to lead projects that are directly aligned with a cause you care about. The work is mission-driven and impactful. Lows: The non-profit world is often under-funded, so you have to do more with less. The pressure to achieve results and report to donors can be intense.',
    resources: [{ title: 'InsideNGO', link: '#' }],
    exams: ['A master\'s degree in a relevant field (like public health or international development) is often preferred.'],
    keySkills: ['Project Management', 'Budgeting', 'Leadership', 'Passion'],
  },
  'community-organizer': {
    title: 'Community Organizer',
    heroImageId: 'feature-community',
    description: 'Community organizers work to build power within communities to bring about social change. They identify common problems and unite people to take action.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4L-8L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '5%' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Mainly non-profits)' },
    ],
    groundReality: 'Highs: Empowering people to fight for change in their own communities is incredibly rewarding. It\'s grassroots activism at its finest. Lows: The pay is very low, and the hours are long and irregular. The work is often a slow, uphill battle against powerful interests, which can be frustrating.',
    resources: [{ title: 'Center for Community Change', link: '#' }],
    exams: ['No formal exams. Experience in activism and volunteering is key.'],
    keySkills: ['Leadership', 'Communication', 'Advocacy', 'Persistence'],
  },
  'fundraising-specialist': {
    title: 'Fundraising Specialist',
    heroImageId: 'feature-dashboard',
    description: 'Fundraising specialists (or development officers) raise money for non-profit organizations from individuals, foundations, and corporations.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5L-12L Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '9% (Faster than average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Demand in non-profits)' },
    ],
    groundReality: 'Highs: You are directly responsible for funding the mission of an organization you believe in. The work is social and relationship-focused. Lows: You face constant pressure to meet fundraising goals. Hearing "no" is a regular part of the job, and it can be stressful when your organization\'s budget is on the line.',
    resources: [{ title: 'Association of Fundraising Professionals', link: '#' }],
    exams: ['Certifications like the CFRE (Certified Fundraising Executive) are available.'],
    keySkills: ['Communication', 'Relationship Building', 'Persuasion', 'Writing'],
  },
  'human-rights-advocate': {
    title: 'Human Rights Advocate',
    heroImageId: 'feature-community',
    description: 'Human rights advocates work to protect and promote human rights around the world through research, advocacy, and litigation.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5L-12L(Varies Widely)' },
      { icon: BarChart, label: 'Job Growth', value: '4%' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Highly competitive)' },
    ],
    groundReality: 'Highs: A deeply meaningful career fighting for justice and giving a voice to the voiceless. Lows: The work is emotionally harrowing, as you are exposed to the worst of human behavior. The field is highly competitive, the pay is often low, and the risk of burnout is very high.',
    resources: [{ title: 'Human Rights Watch', link: '#' }],
    exams: ['A law degree (JD) or master\'s in a related field is common.'],
    keySkills: ['Advocacy', 'Research', 'Writing', 'Passion for Justice'],
  },
  'pilot': {
    title: 'Pilot',
    heroImageId: 'hero',
    description: 'Pilots fly and navigate airplanes, helicopters, and other aircraft.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '20L-60L rupees per year' },
      { icon: BarChart, label: 'Job Growth', value: '4% (As fast as average)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (High training cost)' },
    ],
    groundReality: 'Highs: The amazing experience of flying and the incredible views from the "office." It\'s a respected profession with good pay. Lows: The training is extremely expensive and rigorous. The lifestyle involves a lot of time away from home, irregular schedules, and the immense responsibility for hundreds of lives.',
    resources: [{ title: 'Federal Aviation Administration (FAA)', link: '#' }],
    exams: ['FAA licenses (Private, Commercial, ATP) and type ratings are required, involving written, oral, and practical exams.'],
    keySkills: ['Responsibility', 'Spatial Awareness', 'Decision-Making', 'Calm Under Pressure'],
  },
  'supply-chain-manager': {
    title: 'Supply Chain Manager',
    heroImageId: 'feature-dashboard',
    description: 'Supply chain managers oversee and coordinate the entire process of getting a product from supplier to consumer.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '10L-22L rupees/year' },
      { icon: BarChart, label: 'Job Growth', value: '10%' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High (Integral to business)' },
    ],
    groundReality: 'Highs: You are the mastermind behind a complex global puzzle. The work is crucial for any business that makes or sells a product. Lows: It\'s a high-stress job. When one link in the chain breaks (e.g., a storm, a factory shutdown), you are responsible for fixing it, often under intense pressure.',
    resources: [{ title: 'Association for Supply Chain Management (ASCM)', link: '#' }],
    exams: ['Certifications like CSCP (Certified Supply Chain Professional) are highly valued.'],
    keySkills: ['Logistics', 'Planning', 'Negotiation', 'Problem-Solving'],
  },
  'logistics-analyst': {
    title: 'Logistics Analyst',
    heroImageId: 'feature-dashboard',
    description: 'Logistics analysts analyze and coordinate an organization\'s supply chain. They manage the entire life cycle of a product, from acquisition to distribution.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '₹6L-14L rupees/year' },
      { icon: BarChart, label: 'Job Growth', value: '18%' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Tech-driven logistics)' },
    ],
    groundReality: 'Highs: A data-driven role where you can use analytics to make processes more efficient and save your company money. Lows: The work can be a grind of spreadsheets and data analysis. You are often the one who has to figure out what went wrong when a shipment is late or lost.',
    resources: [{ title: 'SOLE - The International Society of Logistics', link: '#' }],
    exams: ['A degree in supply chain management or a related field is common.'],
    keySkills: ['Data Analysis', 'Problem-Solving', 'Logistics Software', 'Attention to Detail'],
  },
  'transport-planner': {
    title: 'Transport Planner',
    heroImageId: 'about-hero',
    description: 'Transport planners develop strategies to meet the transportation needs of people and goods, working on projects like public transit systems, road networks, and cycling infrastructure.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '7L-15L rupees/year' },
      { icon: BarChart, label: 'Job Growth', value: '6%' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Public & private sector)' },
    ],
    groundReality: 'Highs: You get to design the systems that shape how people move through a city. The work has a long-term, visible impact on the community. Lows: The planning process is often slow and involves a lot of public meetings and political debate. It can be hard to please everyone.',
    resources: [{ title: 'Institute of Transportation Engineers', link: '#' }],
    exams: ['A degree in urban planning, civil engineering, or geography is common.'],
    keySkills: ['Data Analysis', 'Modeling', 'Policy Knowledge', 'Communication'],
  },
  'shipping-coordinator': {
    title: 'Shipping Coordinator',
    heroImageId: 'feature-dashboard',
    description: 'Shipping coordinators manage the logistics of sending and receiving products, preparing shipping documents, and tracking shipments.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4L-8L rupees/year' },
      { icon: BarChart, label: 'Job Growth', value: '5%' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Core to commerce)' },
    ],
    groundReality: 'Highs: You play a critical, hands-on role in the flow of commerce. There is satisfaction in ensuring everything gets where it needs to go on time. Lows: The job is detail-oriented and can be stressful when shipments are delayed or lost. It involves a lot of paperwork and coordination.',
    resources: [{ title: 'Logistics & Supply Chain Education', link: '#' }],
    exams: ['No specific exams, but experience in logistics or a related field is beneficial.'],
    keySkills: ['Organization', 'Attention to Detail', 'Problem-Solving', 'Communication'],
  },
  'renewable-energy-engineer': {
    title: 'Renewable Energy Engineer',
    heroImageId: 'hero',
    description: 'Renewable energy engineers design and develop systems that harness energy from sources like the sun, wind, and water.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '6,00,000-12,00,000 rupees/year' },
      { icon: BarChart, label: 'Job Growth', value: '9% (High Growth)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Growing sector)' },
    ],
    groundReality: 'Highs: A mission-driven engineering career where you directly contribute to solving climate change. The field is new, growing, and innovative. Lows: The technology is still evolving, and some projects may not be economically viable. The work can be subject to changes in government policy and subsidies.',
    resources: [{ title: 'American Solar Energy Society', link: '#' }],
    exams: ['A degree in mechanical, electrical, or chemical engineering is common.'],
    keySkills: ['Engineering Principles', 'Problem-Solving', 'Project Management', 'Passion for Sustainability'],
  },
  'petroleum-engineer': {
    title: 'Petroleum Engineer',
    heroImageId: 'hero',
    description: 'Petroleum engineers design and develop methods for extracting oil and gas from deposits below the Earth\'s surface.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '8,00,000-18,00,000 rupees/year' },
      { icon: BarChart, label: 'Job Growth', value: '2%' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Cyclical industry)' },
    ],
    groundReality: 'Highs: The pay is traditionally very high. The technical challenges of extracting resources from deep within the earth are immense and can be intellectually rewarding. Lows: It\'s a "boom and bust" industry, with job security tied to global oil prices. The work can be in remote locations and faces increasing criticism due to environmental concerns.',
    resources: [{ title: 'Society of Petroleum Engineers', link: '#' }],
    exams: ['A degree in petroleum engineering is required.'],
    keySkills: ['Geology', 'Physics', 'Mathematics', 'Problem-Solving'],
  },
  'utility-operations-manager': {
    title: 'Utility Operations Manager',
    heroImageId: 'feature-dashboard',
    description: 'Utility operations managers oversee the generation, transmission, and distribution of electricity, gas, or water.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '12,00,000-25,00,000 rupees/year' },
      { icon: BarChart, label: 'Job Growth', value: '5%' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Aging workforce)' },
    ],
    groundReality: 'Highs: You are in charge of an essential service that powers communities. It\'s a stable, high-responsibility leadership role. Lows: The pressure is immense, especially during power outages or emergencies. The infrastructure is often old, and you must operate within a heavily regulated environment.',
    resources: [{ title: 'American Public Power Association', link: '#' }],
    exams: ['Experience in the utility industry and often an engineering or business degree are required.'],
    keySkills: ['Leadership', 'Project Management', 'Technical Knowledge', 'Safety Management'],
  },
  'ehs-specialist': {
    title: 'Environmental Health & Safety Specialist',
    heroImageId: 'feature-community',
    description: 'EHS specialists ensure that organizations comply with environmental regulations and maintain a safe workplace for employees.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,00,000-11,00,000 rupees/year' },
      { icon: BarChart, label: 'Job Growth', value: '7% (As fast as average)' },
       { icon: Briefcase, label: 'Job Availability', value: 'high (Required in many industries)' },
    ],
    groundReality: 'Highs: You are a protector, ensuring both the environment and your colleagues are kept safe. It\'s a role with a strong moral compass. Lows: You are often seen as the "rule police" and have to enforce regulations that can be costly or inconvenient for the company. The job involves a lot of paperwork and attention to legal detail.',
    resources: [{ title: 'Board of Certified Safety Professionals', link: '#' }],
    exams: ['Certifications like the CSP (Certified Safety Professional) are highly valued.'],
    keySkills: ['Regulatory Knowledge', 'Attention to Detail', 'Communication', 'Problem-Solving'],
  },
  'power-plant-technician': {
    title: 'Power Plant Technician',
    heroImageId: 'hero',
    description: 'Power plant operators and technicians control the machinery that generates electricity. They monitor and maintain systems in power plants.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4,00,000-8,00,000 rupees/year' },
      { icon: BarChart, label: 'Job Growth', value: '3%' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (but stable)' },
    ],
    groundReality: 'Highs: A highly skilled, stable job responsible for keeping the lights on for everyone. The work is hands-on and technical. Lows: The job often requires working in shifts (including nights) in a loud, industrial environment. The responsibility is high, as a small mistake can cause major outages.',
    resources: [{ title: 'Energy.gov', link: '#' }],
    exams: ['Vocational training or an associate\'s degree is common, along with extensive on-the-job training.'],
    keySkills: ['Technical Skills', 'Problem-Solving', 'Attention to Detail', 'Calm Under Pressure'],
  },
  'fashion-designer': {
    title: 'Fashion Designer',
    heroImageId: 'career-graphic-designer',
    description: 'Fashion designers create original clothing, accessories, and footwear. They sketch designs, select fabrics and patterns, and give instructions on how to make the products they designed.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '3,50,000-7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '5% (steady but highly competitive)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Highly competitive)' },
    ],
    groundReality: 'HIGHS:Creative Fulfillment: Seeing a 2D sketch evolve into a tangible garment worn by people.

Cultural Influence: The potential to define the "look" of a generation or start a global trend.',
    resources: [{ title: 'Council of Fashion Designers of America (CFDA)', link: '#' }],
    exams: ['A degree in fashion design is the typical path. A strong portfolio is essential.'],
    keySkills: ['Creativity', 'Drawing', 'Sewing/Draping', 'Trend Awareness'],
  },
  'textile-specialist': {
    title: 'Textile Specialist',
    heroImageId: 'career-graphic-designer',
    description: 'Textile specialists (or technologists) work on the development and production of fabrics. They research and develop new fibers, yarns, and finishes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '4,00,000-8,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value:'6% (Varies)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Niche field)' },
    ],
    groundReality: 'Highs: A fascinating blend of science and art. You could be developing innovative new fabrics, like waterproof breathable materials or sustainable textiles. Lows: It\'s a niche field with fewer job openings. The work can be highly technical and lab-based, which may not appeal to everyone.',
    resources: [{ title: 'American Association of Textile Chemists and Colorists', link: '#' }],
    exams: ['A degree in textile science, chemistry, or a related field is usually required.'],
    keySkills: ['Chemistry', 'Material Science', 'Problem-Solving', 'Attention to Detail'],
  },
  'interior-designer': {
    title: 'Interior Designer',
    heroImageId: 'about-hero',
    description: 'Interior designers make interior spaces functional, safe, and beautiful by determining space requirements and selecting decorative items, such as colors, lighting, and materials.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '3,00,000-7,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '3%-5% (Little or no change)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Many freelance)' },
    ],
    groundReality: 'Highs: The joy of transforming a space and seeing how it improves a client\'s life or business. It\'s a highly creative and visual career. Lows: Managing client expectations, budgets, and tastes can be very challenging. The work is project-based, and finding a steady stream of clients can be difficult for freelancers.',
    resources: [{ title: 'American Society of Interior Designers (ASID)', link: '#' }],
    exams: ['A degree in interior design is standard. NCIDQ certification is the professional benchmark.'],
    keySkills: ['Creativity', 'Spatial Awareness', 'Project Management', 'CAD'],
  },
  'industrial-product-designer': {
    title: 'Industrial/Product Designer',
    heroImageId: 'hero',
    description: 'Industrial designers develop the concepts for manufactured products, such as cars, home appliances, and toys. They combine art, business, and engineering to make products that people use every day.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '5,00,000-9,00,000 Rupees / year' },
      { icon: BarChart, label: 'Job Growth', value: '5-7% (rapidly growing in the tech/EV sector)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Competitive)' },
    ],
    groundReality: 'Highs: You get to design the physical products that people interact with every day. It\'s a perfect blend of artistic creativity and engineering problem-solving. Lows: It can be frustrating when your best designs are rejected for being too expensive to manufacture. You must balance creativity with practical constraints.',
    resources: [{ title: 'Industrial Designers Society of America (IDSA)', link: '#' }],
    exams: ['A bachelor\'s degree in industrial design, architecture, or engineering is usually required.'],
    keySkills: ['Creativity', 'Problem-Solving', '3D Modeling/CAD', 'Sketching'],
  },
  'stylist': {
    title: 'Stylist',
    heroImageId: 'career-graphic-designer',
    description: 'Stylists select the clothing and accessories for published editorial features, print or television advertising campaigns, music videos, concert performances, and any public appearances made by celebrities.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: '2,50,000-5,00,000 rupees/year but Varies Widely' },
      { icon: BarChart, label: 'Job Growth', value: '3%(low but growing rapidly' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Network-based)' },
    ],
    groundReality: 'Highs: You get to express your creativity through fashion and work with influential people and brands. Lows: It\'s a highly competitive, network-driven industry that is difficult to break into. The work is often freelance, with unstable income and long, hectic hours, especially during events like fashion week.',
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


export default function CareerPage() {
  const params = useParams();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const data = getCareerData(slug as string);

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
