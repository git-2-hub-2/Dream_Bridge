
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
import { DollarSign, BarChart, BookOpen, User, Star, Briefcase, Map as MapIcon } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useParams } from 'next/navigation';

const careerData: Record<string, any> = {
  'software-engineer': {
    title: 'Software Engineer',
    heroImageId: 'career-software-engineer',
    description: 'Software engineers design, develop, and maintain software applications. They are the architects of the digital world, creating everything from mobile apps to large-scale systems.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs12,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '20-25% (Very High)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: The thrill of solving complex puzzles with code, building products that millions might use, and constant learning in an ever-evolving field. The collaborative environment can be very rewarding. Lows: Can involve long hours, especially before deadlines, and the pressure to keep skills updated is constant. Debugging complex issues can be frustrating.',
    roadmap: 'Typically requires a Bachelor\'s degree in Computer Science or a related field (B.Tech/B.E.). Admission to top engineering colleges in India is through competitive entrance exams like JEE Main, JEE Advanced, BITSAT, or state-level exams (MHTCET, WBJEE). A strong portfolio of projects is crucial for placements.',
    resources: [
      { title: 'Codecademy', link: 'https://www.codecademy.com/' },
      { title: 'freeCodeCamp', link: 'https://www.freecodecamp.org/' },
      { title: 'The Odin Project', link: 'https://www.theodinproject.com/' },
      { title: 'W3 Schools', link: 'https://www.w3schools.com/' },
    ],
    exams: ['JEE Main & Advanced', 'BITSAT', 'State-level CETs'],
    keySkills: ['Problem-Solving', 'Java/Python/C++', 'Data Structures', 'Algorithms', 'Teamwork'],
  },
  'software-developer': {
    title: 'Software Developer',
    heroImageId: 'career-software-engineer',
    description: 'Software developers are the creative minds behind computer programs. They create applications that allow users to do specific tasks on a computer or another device.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs8,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '20-25% (Very High)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Very High' },
    ],
    groundReality: 'Highs: The creative satisfaction of bringing an idea to life, working in collaborative teams, and the flexibility that often comes with developer roles. Lows: The work can be repetitive at times, and dealing with vague requirements or difficult clients (in freelance/agency settings) can be challenging.',
    roadmap: 'The path is similar to a Software Engineer, often starting with a B.Tech, BCA, or B.Sc in IT/Computer Science. Many developers also come from coding bootcamps or are self-taught. A strong portfolio of personal projects on platforms like GitHub is highly valued by employers.',
    resources: [
      { title: 'HackerRank', link: 'https://www.hackerrank.com/' },
      { title: 'LeetCode', link: 'https://leetcode.com/' },
      { title: 'GitHub', link: 'https://github.com/' },
    ],
    exams: ['Certifications like AWS Certified Developer can be beneficial.'],
    keySkills: ['Coding', 'Problem-Solving', 'Git', 'Databases'],
  },
  'data-scientist': {
    title: 'Data Scientist',
    heroImageId: 'feature-dashboard',
    description: 'Data scientists use their analytical, statistical, and programming skills to collect, analyze, and interpret large data sets. They use this information to develop data-driven solutions to difficult business challenges.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs14,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '30%+ (Extremely High)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: The excitement of uncovering hidden insights from data that can shape major business decisions. It feels like being a detective for numbers. The field is intellectually stimulating and highly valued. Lows: A significant portion of the job is "data janitor" work: cleaning and preparing messy data, which can be tedious. Communicating complex findings to non-technical audiences can also be a challenge.',
    roadmap: 'Most Data Scientists hold a Master\'s or PhD in Statistics, Mathematics, Computer Science, or a related field. However, entry-level roles are possible with a B.Tech. Specializing in data science or completing postgraduate diplomas and online certifications is a common route. Participation in Kaggle competitions is highly regarded.',
    resources: [
      { title: 'Kaggle', link: 'https://www.kaggle.com/' },
      { title: 'DataCamp', link: 'https://www.datacamp.com/' },
    ],
    exams: ['GATE for postgraduate courses. Certifications from Google or IBM in Data Science are popular.'],
    keySkills: ['Python/R', 'Machine Learning', 'Statistics', 'Data Visualization'],
  },
   'cybersecurity-specialist': {
    title: 'Cybersecurity Specialist',
    heroImageId: 'feature-community',
    description: 'Cybersecurity specialists protect computer systems and networks from cyberattacks. They identify vulnerabilities, monitor for threats, and respond to security incidents.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs10,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '30%+ (Extremely High)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Very High' },
    ],
    groundReality: 'Highs: The satisfaction of being a digital protector, constantly outsmarting attackers. The field is dynamic, important, and always presents new puzzles to solve. Lows: It can be a high-stress, 24/7 responsibility, especially during a security breach. The need to constantly be aware of new threats can be mentally taxing.',
    roadmap: 'A Bachelor\'s degree in IT, Computer Science, or a related field is the usual starting point. Many professionals pursue specialized certifications like CompTIA Security+, CEH (Certified Ethical Hacker), or CISSP to advance their careers. Practical experience through internships and platforms like TryHackMe is critical.',
    resources: [
      { title: 'Cybrary', link: 'https://www.cybrary.it/' },
      { title: 'TryHackMe', link: 'https://tryhackme.com/' },
    ],
    exams: ['CompTIA Security+', 'CEH (Certified Ethical Hacker)', 'CISSP'],
    keySkills: ['Network Security', 'Penetration Testing', 'Incident Response', 'Cryptography'],
  },
  'mechanical-engineer': {
    title: 'Mechanical Engineer',
    heroImageId: 'hero',
    description: 'Mechanical engineers design, develop, build, and test mechanical and thermal sensors and devices, including tools, engines, and machines.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs7,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '5-7% (Steady)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (in core sectors)' },
    ],
    groundReality: 'Highs: Seeing your tangible design come to life, whether it\'s a tiny component or a massive machine. It combines creativity with physics-based problem-solving. Lows: The design process can be slow and iterative, with many regulations and testing requirements. A mistake in calculations can have significant real-world consequences.',
    roadmap: 'Requires a 4-year B.Tech or B.E. in Mechanical Engineering. Admission is through entrance exams like JEE Main/Advanced. For public sector jobs (PSUs), the GATE exam is crucial. Specializing in areas like robotics, automobile, or thermal engineering can open up more opportunities.',
    resources: [
      { title: 'ASME (American Society of Mechanical Engineers)', link: 'https://www.asme.org/' },
      { title: 'GrabCAD', link: 'https://grabcad.com/' },
    ],
    exams: ['JEE Main & Advanced', 'GATE (for M.Tech & PSUs)'],
    keySkills: ['CAD (AutoCAD, SolidWorks)', 'Thermodynamics', 'Problem-Solving', 'Mathematics'],
  },
  'civil-engineer': {
    title: 'Civil Engineer',
    heroImageId: 'about-hero',
    description: 'Civil engineers conceive, design, build, supervise, operate, construct, and maintain infrastructure projects and systems in the public and private sector, including roads, buildings, airports, tunnels, dams, bridges, and systems for water supply and sewage treatment.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '5-6% (Steady)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Govt. & Private)' },
    ],
    groundReality: 'Highs: The immense satisfaction of seeing a bridge, building, or dam you designed become part of the landscape for generations. The work has a very real, tangible impact on society. Lows: Projects can be extremely long-term, and dealing with government regulations, permits, and budget constraints can be a slow, bureaucratic process.',
    roadmap: 'A B.Tech or B.E. in Civil Engineering is required. Entry is through JEE or state-level exams. For government jobs, clearing exams like the Engineering Services Examination (ESE) conducted by UPSC or State PSCs is necessary. A Master\'s degree (M.Tech) can lead to specialized roles in structural or environmental engineering.',
    resources: [
      { title: 'ASCE (American Society of Civil Engineers)', link: 'https://www.asce.org/' },
      { title: 'AutoCAD Tutorials', link: 'https://www.autodesk.com/learn/ondemand/curated/autocad-quick-start-guide' },
    ],
    exams: ['JEE Main & Advanced', 'GATE', 'ESE (for govt. jobs)'],
    keySkills: ['Project Management', 'AutoCAD', 'Structural Analysis', 'Mathematics'],
  },
  'graphic-designer': {
    title: 'Graphic Designer',
    heroImageId: 'career-graphic-designer',
    description: 'Graphic designers create visual concepts to communicate ideas that inspire, inform, or captivate consumers. They develop the overall layout and production design for advertisements, brochures, magazines, and corporate reports.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs5,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '10-12% (High)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (especially freelance)' },
    ],
    groundReality: 'Highs: The joy of visual problem-solving and seeing your creative ideas come to life. The work can be varied and allows for a lot of personal expression. Lows: Dealing with subjective client feedback ("I don\'t like it, but I don\'t know why") can be frustrating. The industry is competitive, and deadlines can be tight.',
    roadmap: 'A Bachelor of Design (B.Des) from institutions like NID, NIFT, or IIT-IDC is a top path. Admission is through competitive exams like NID DAT, UCEED, or NIFT Entrance Exam. Many successful designers also have degrees in Fine Arts (BFA) or are self-taught with a very strong portfolio on platforms like Behance.',
    resources: [
      { title: 'Adobe Creative Cloud Tutorials', link: 'https://www.adobe.com/learn' },
      { title: 'Canva Design School', link: 'https://www.canva.com/design-school/' },
      { title: 'Behance', link: 'https://www.behance.net/' },
    ],
    exams: ['NID DAT', 'UCEED', 'NIFT Entrance Exam'],
    keySkills: ['Creativity', 'Adobe Suite (Photoshop, Illustrator)', 'Typography', 'Communication'],
  },
  'financial-analyst': {
    title: 'Financial Analyst',
    heroImageId: 'career-software-engineer',
    description: 'Financial analysts guide businesses and individuals in decisions about spending money to attain profit. They assess the performance of stocks, bonds, and other types of investments.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs8,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '10% (High)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: The challenge of analyzing market trends and making predictions that can lead to significant financial gains. It\'s a role with a direct impact on business success. Lows: The pressure to make accurate forecasts can be high. The work can be very demanding, especially during reporting periods, and often involves long hours staring at spreadsheets.',
    roadmap: 'A Bachelor\'s degree in Commerce (B.Com), Business Administration (BBA), Economics, or a related field is the typical starting point. Many pursue an MBA in Finance or professional certifications like CFA (Chartered Financial Analyst) or FRM (Financial Risk Manager) for better prospects. Strong skills in Excel and financial modeling are crucial.',
    resources: [
      { title: 'Investopedia', link: 'https://www.investopedia.com/' },
      { title: 'Wall Street Oasis', link: 'https://www.wallstreetoasis.com/' },
    ],
    exams: ['CFA (Chartered Financial Analyst)', 'NISM certifications'],
    keySkills: ['Financial Modeling', 'Excel', 'Valuation', 'Analytical Skills'],
  },
  'accountant': {
    title: 'Accountant',
    heroImageId: 'career-software-engineer',
    description: 'Accountants prepare and examine financial records. They ensure financial records are accurate and that taxes are paid properly and on time. Accountants and auditors perform overviews of the financial operations of a business.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs7,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '10% (High)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Very High' },
    ],
    groundReality: 'Highs: The satisfaction of bringing order to financial chaos and ensuring accuracy. It\'s a highly stable and respected profession. Lows: The work can be repetitive and detail-oriented, which some may find tedious. The pressure during tax season or quarter-end closing can be intense.',
    roadmap: 'The most common path in India is to become a Chartered Accountant (CA) by clearing exams conducted by the ICAI, alongside a B.Com degree. Other options include Cost and Management Accountant (CMA) or Company Secretary (CS). An MBA in Finance is also a viable route.',
    resources: [
      { title: 'AccountingCoach', link: 'https://www.accountingcoach.com/' },
      { title: 'ICAI (The Institute of Chartered Accountants of India)', link: 'https://www.icai.org/' },
    ],
    exams: ['CA Foundation, Intermediate, and Final exams'],
    keySkills: ['Attention to Detail', 'Tax Law', 'Auditing', 'Bookkeeping'],
  },
  'auditor': {
    title: 'Auditor',
    heroImageId: 'feature-dashboard',
    description: 'Auditors independently check and verify the financial records and statements of organizations to ensure they are accurate and comply with laws and regulations.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs8,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '8% (High)' },
      { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: It\'s like being a financial detective. You play a crucial role in maintaining trust and integrity in the business world. The work is stable and provides a strong foundation for a career in finance. Lows: The work can be highly repetitive and involves a lot of box-ticking. You are often seen as an outsider by the company you are auditing, and the travel can be extensive during busy season.',
    roadmap: 'Similar to accounting, the Chartered Accountant (CA) qualification is the gold standard for auditors in India. Many auditors work for large accounting firms (like the "Big Four"). Certifications like CISA (Certified Information Systems Auditor) are valuable for IT audits.',
    resources: [
      { title: 'The Institute of Internal Auditors (IIA)', link: 'https://www.theiia.org/' },
    ],
    exams: ['CA exams', 'CISA (for IT Audit)'],
    keySkills: ['Attention to Detail', 'Skepticism', 'Accounting', 'Communication'],
  },
  'business-consultant': {
    title: 'Business Consultant',
    heroImageId: 'career-software-engineer',
    description: 'Business consultants, also known as management analysts, advise managers on how to improve their organization\'s performance. They advise managers on how to make organizations more profitable through reduced costs and increased revenues.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs11,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '10-12% (High)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate' },
    ],
    groundReality: 'Highs: The challenge of solving complex business problems and seeing your recommendations make a real impact. You get to work with different industries and learn constantly. Lows: The lifestyle can be demanding, often involving frequent travel and long hours. You constantly have to prove your value to clients, which can be high-pressure.',
    roadmap: 'The most prestigious entry point is through an MBA from a top-tier business school (like IIMs, ISB). Undergraduates from top engineering or commerce colleges can also get hired as analysts. Strong case study preparation is key for interviews with major consulting firms.',
    resources: [
      { title: 'CaseInterview.com', link: 'https://caseinterview.com/' },
      { title: 'McKinsey Insights', link: 'https://www.mckinsey.com/featured-insights' },
    ],
    exams: ['CAT (for IIMs)', 'GMAT (for ISB and international schools)'],
    keySkills: ['Problem-Solving', 'Communication', 'Project Management', 'Data Analysis'],
  },
  'human-resources-manager': {
    title: 'Human Resources Manager',
    heroImageId: 'career-software-engineer',
    description: 'Human resources managers plan, coordinate, and direct the administrative functions of an organization. They oversee the recruiting, interviewing, and hiring of new staff; consult with top executives on strategic planning; and serve as a link between an organization’s management and its employees.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs10,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '7-8% (High)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: The satisfaction of shaping a positive company culture and helping employees grow in their careers. You get to be at the center of the organization\'s people strategy. Lows: HR professionals often have to handle difficult situations, like employee disputes or layoffs, which can be emotionally taxing. Balancing the needs of the company with the needs of employees is a constant challenge.',
    roadmap: 'A Bachelor\'s degree in any field can be a start, but a specialized MBA in HR from institutions like XLRI or TISS is highly valued. A BBA with an HR specialization is also a good foundation. Certifications in HR analytics or labor law can be beneficial.',
    resources: [
      { title: 'SHRM (Society for Human Resource Management)', link: 'https://www.shrm.org/' },
      { title: 'HR.com', link: 'https://www.hr.com/en?t=/Default/spl_login' },
    ],
    exams: ['CAT, XAT (for MBA)', 'TISSNET'],
    keySkills: ['Interpersonal Skills', 'Recruiting', 'Employee Relations', 'Conflict Resolution'],
  },
  'investment-banker': {
    title: 'Investment Banker',
    heroImageId: 'career-software-engineer',
    description: 'Investment bankers help companies, governments, and other entities plan and manage the financial aspects of large projects. They are financial advisory experts who assist with things like mergers and acquisitions, and raising capital.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs15,00,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: '5-7% (Steady)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Highly competitive)' },
    ],
    groundReality: 'Highs: The thrill of working on high-stakes, multi-billion dollar deals that make headlines. The financial rewards and career progression can be exceptional. Lows: The work-life balance is notoriously poor, with extremely long hours and a high-pressure, "always-on" culture. The work is incredibly demanding and competitive.',
    roadmap: 'This is a highly competitive field. The most common entry points are an MBA in Finance from a top IIM or being a freshly qualified Chartered Accountant (CA). Some firms also hire top graduates from IITs and other elite undergraduate colleges for analyst roles. Requires exceptional academic performance and networking.',
    resources: [
      { title: 'Mergers & Inquisitions', link: 'https://mergersandinquisitions.com/' },
      { title: 'Wall Street Oasis', link: 'https://www.wallstreetoasis.com/' },
    ],
    exams: ['CAT (for IIMs)', 'CA exams'],
    keySkills: ['Financial Modeling', 'Valuation', 'Negotiation', 'High Stamina'],
  },
    'doctor': {
    title: 'Doctor',
    heroImageId: 'feature-community',
    description: 'Doctors diagnose and treat injuries or illnesses. They examine patients; take medical histories; prescribe medications; and order, perform, and interpret diagnostic tests.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs12,00,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High' },
    ],
    groundReality: 'Highs: The profound satisfaction of helping and healing people. It\'s a highly respected and intellectually stimulating career where you make a direct impact on lives. Lows: The path to becoming a physician is incredibly long and expensive. The job involves high-stakes decisions, immense responsibility, and can be emotionally and physically draining.',
    roadmap: 'The path starts with clearing the NEET-UG exam after Class 12 (with Physics, Chemistry, Biology). This leads to a 5.5-year MBBS degree. After MBBS, doctors must clear the NEET-PG exam for a 3-year postgraduate specialization (MD/MS) to become a specialist. The journey is long and requires immense dedication.',
    resources: [
      { title: 'National Medical Commission', link: 'https://www.nmc.org.in/' },
      { title: 'Khan Academy - NEET', link: 'https://support.khanacademy.org/hc/en-us/community/posts/115006896067-NEET-course' },
    ],
    exams: ['NEET-UG (for MBBS)', 'NEET-PG (for MD/MS)'],
    keySkills: ['Empathy', 'Problem-Solving', 'Medical Knowledge', 'Stamina'],
  },
    'physician': {
    title: 'Physician',
    heroImageId: 'feature-community',
    description: 'Physicians diagnose and treat injuries or illnesses. They examine patients; take medical histories; prescribe medications; and order, perform, and interpret diagnostic tests.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs12,00,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High' },
    ],
    groundReality: 'Highs: The profound satisfaction of helping and healing people. It\'s a highly respected and intellectually stimulating career where you make a direct impact on lives. Lows: The path to becoming a physician is incredibly long and expensive. The job involves high-stakes decisions, immense responsibility, and can be emotionally and physically draining.',
    roadmap: 'The path starts with clearing the NEET-UG exam after Class 12 (with Physics, Chemistry, Biology). This leads to a 5.5-year MBBS degree. After MBBS, doctors must clear the NEET-PG exam for a 3-year postgraduate specialization (MD/MS) to become a specialist physician.',
    resources: [
      { title: 'National Medical Commission', link: 'https://www.nmc.org.in/' },
      { title: 'Khan Academy - NEET', link: 'https://support.khanacademy.org/hc/en-us/community/posts/115006896067-NEET-course' },
    ],
    exams: ['NEET-UG (for MBBS)', 'NEET-PG (for MD/MS)'],
    keySkills: ['Empathy', 'Problem-Solving', 'Medical Knowledge', 'Stamina'],
  },
  'surgeon': {
    title: 'Surgeon',
    heroImageId: 'feature-community',
    description: 'Surgeons treat injuries, diseases, and deformities through operations. Using a variety of instruments, a surgeon corrects physical deformities, repairs bone and tissue after injuries, or performs preventive surgeries on patients.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs25,00,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: The unique ability to physically correct problems and save lives. It\'s a career that demands the highest levels of skill, precision, and focus, which can be incredibly rewarding. Lows: The training is among the longest and most demanding of any profession. The work is extremely high-pressure, with little room for error, and the physical and emotional toll can be immense.',
    roadmap: 'The journey is similar to a Physician. After completing an MBBS degree via NEET-UG, one must secure a top rank in NEET-PG to get a Master of Surgery (MS) seat, which is a 3-year program. Further super-specialization (M.Ch) is possible, requiring more years of study.',
    resources: [
      { title: 'Association of Surgeons of India', link: 'https://asiindia.org/' },
    ],
    exams: ['NEET-UG', 'NEET-PG'],
    keySkills: ['Manual Dexterity', 'Decision-Making', 'Teamwork', 'Attention to Detail'],
  },
  'nurse': {
    title: 'Nurse',
    heroImageId: 'feature-community',
    description: 'Registered nurses (RNs) provide and coordinate patient care, educate patients and the public about various health conditions, and provide advice and emotional support to patients and their families.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High' },
    ],
    groundReality: 'Highs: The deep personal connection with patients and the satisfaction of providing direct care and comfort. Nurses are often the heart of healthcare. Lows: The work can be physically and emotionally exhausting. Nurses often work long shifts and have to deal with difficult patients and high-stress situations.',
    roadmap: 'The primary path is a 4-year B.Sc. in Nursing degree, for which admission is through exams like NEET or state-level nursing entrance tests. Alternatively, a 3-year General Nursing and Midwifery (GNM) diploma is also an option. After graduation, one must register with the State Nursing Council to practice.',
    resources: [
      { title: 'Indian Nursing Council', link: 'https://www.indiannursingcouncil.org/' },
    ],
    exams: ['NEET-UG or State-level Nursing Entrance Exams'],
    keySkills: ['Compassion', 'Stamina', 'Communication', 'Clinical Skills'],
  },
  'pharmacist': {
    title: 'Pharmacist',
    heroImageId: 'feature-community',
    description: 'Pharmacists dispense prescription medications to patients and offer expertise in the safe use of prescriptions. They also may conduct health and wellness screenings, provide immunizations, and oversee the medications given to patients.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: Being a trusted and accessible healthcare expert in the community. The role is critical for patient safety and involves a deep knowledge of pharmacology. Lows: The job can be repetitive, with a high volume of prescriptions to fill. Dealing with insurance companies and ensuring accuracy under pressure can be stressful.',
    roadmap: 'The main paths are a 4-year Bachelor of Pharmacy (B.Pharm) degree or a 6-year Doctor of Pharmacy (Pharm.D). Admission is based on entrance exams like NEET, MHT-CET, or other state-level exams. After the degree, registration with the Pharmacy Council of India (PCI) is required to practice.',
    resources: [
      { title: 'Pharmacy Council of India', link: 'https://www.pci.nic.in/' },
    ],
    exams: ['NEET, State-level Pharmacy Entrance Exams'],
    keySkills: ['Attention to Detail', 'Medical Knowledge', 'Communication', 'Integrity'],
  },
  'psychologist': {
    title: 'Psychologist',
    heroImageId: 'feature-community',
    description: 'Psychologists study cognitive, emotional, and social processes and behavior by observing, interpreting, and recording how individuals relate to one another and to their environments.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs7,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate' },
    ],
    groundReality: 'Highs: The deep reward of helping people navigate their mental health and improve their lives. The work is intellectually fascinating and deeply human. Lows: The work can be emotionally draining, as you absorb patients\' struggles (known as compassion fatigue). Progress can be slow, and the path to licensure requires many years of advanced education.',
    roadmap: 'A Bachelor\'s degree (B.A. or B.Sc.) in Psychology is the first step. To practice as a clinical psychologist, a 2-year Master\'s degree (M.A. or M.Sc.) in Psychology is required, followed by an M.Phil in Clinical Psychology from an RCI-recognized institution. This is a long but necessary path for professional practice.',
    resources: [
      { title: 'Rehabilitation Council of India (RCI)', link: 'https://rehabcouncil.nic.in/' },
      { title: 'Naukri.com: Everything about becoming a Psychologist in India', link: 'https://www.naukri.com/campus/career-guidance/how-to-become-psychologist-india' },
    ],
    exams: ['University entrance exams for B.A./M.A. programs.'],
    keySkills: ['Empathy', 'Listening', 'Analytical Skills', 'Patience'],
  },
  'school-teacher': {
    title: 'School Teacher',
    heroImageId: 'hero',
    description: 'Teachers instruct students in a wide variety of academic and non-academic subjects. They prepare lesson plans, grade assignments, and work with students to help them succeed.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High' },
    ],
    groundReality: 'Highs: The joy of seeing a student finally understand a concept (the "aha!" moment). You have a direct and lasting impact on the next generation. Lows: The work extends far beyond the school day, with lesson planning, grading, and parent communication. The job can be emotionally demanding and is often under-resourced.',
    roadmap: 'Requires a Bachelor\'s degree in the relevant subject followed by a Bachelor of Education (B.Ed) degree. To be eligible to teach in government schools, one must also clear the Central Teacher Eligibility Test (CTET) or a State Teacher Eligibility Test (TET).',
    resources: [
      { title: 'National Council for Teacher Education (NCTE)', link: 'https://ncte.gov.in/' },
      { title: 'Edutopia', link: 'https://www.edutopia.org/' },
    ],
    exams: ['CTET / State TETs'],
    keySkills: ['Patience', 'Communication', 'Organization', 'Subject-Matter Expertise'],
  },
  'university-professor': {
    title: 'University Professor',
    heroImageId: 'hero',
    description: 'University professors teach academic subjects to undergraduate and graduate students. They also conduct research and publish scholarly papers and books.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs9,00,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Competitive)' },
    ],
    groundReality: 'Highs: The freedom to become a world expert in a topic you love. You get to mentor students and contribute new knowledge to humanity. The schedule can be flexible. Lows: The path to becoming a tenured professor is extremely competitive ("publish or perish"). The job involves a constant juggle between teaching, research, and administrative duties.',
    roadmap: 'The standard path is to complete a Master\'s degree in your field, clear the UGC-NET or CSIR-NET exam, and then pursue a Ph.D. A Ph.D. is generally mandatory for permanent professor positions in Indian universities. The journey is long and research-focused.',
    resources: [
      { title: 'University Grants Commission (UGC)', link: 'https://www.ugc.gov.in/' },
    ],
    exams: ['UGC-NET or CSIR-NET', 'GATE (for some PhD programs)'],
    keySkills: ['Research', 'Public Speaking', 'Writing', 'Mentoring'],
  },
  'corporate-trainer': {
    title: 'Corporate Trainer',
    heroImageId: 'about-hero',
    description: 'Corporate trainers are responsible for teaching skills and knowledge to employees. They create training programs, materials, and lead workshops to improve performance and productivity.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: The satisfaction of helping professionals develop new skills. The role is often dynamic and involves interacting with many different people. Lows: It can be challenging to keep a diverse audience engaged. Corporate priorities can shift, and travel can be frequent, leading to an inconsistent schedule.',
    roadmap: 'There\'s no single path. Many start with a degree in HR, communications, or psychology. An MBA can be very beneficial. Experience in a specific industry followed by a move into training is a common route. Strong presentation skills and certifications in instructional design are key.',
    resources: [
      { title: 'Association for Talent Development (ATD)', link: 'https://www.td.org/' },
    ],
    exams: ['Certifications like CPTD (Certified Professional in Talent Development) are valued.'],
    keySkills: ['Presentation Skills', 'Instructional Design', 'Communication', 'Adaptability'],
  },
  'instructional-designer': {
    title: 'Instructional Designer',
    heroImageId: 'about-hero',
    description: 'Instructional designers create learning experiences and materials. They work with subject matter experts to design effective and engaging courses, videos, and other educational content.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs7,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: A creative role that blends education, writing, and technology. You get to build effective learning solutions from scratch. Lows: The work is very project and deadline-driven. It can be challenging to translate complex topics from subject matter experts into clear, engaging content.',
    roadmap: 'A background in education, mass communication, or design is common. Many professionals have a postgraduate diploma or certification in instructional design. A portfolio showcasing created courses and learning materials is essential for job hunting.',
    resources: [
      { title: 'eLearning Heroes (Articulate)', link: 'https://community.articulate.com/' },
    ],
    exams: ['Various certifications in specific eLearning software or instructional design methodologies are common.'],
    keySkills: ['Instructional Design', 'Project Management', 'Writing', 'Technology'],
  },
  'education-consultant': {
    title: 'Education Consultant',
    heroImageId: 'about-hero',
    description: 'Education consultants provide advice and guidance to schools, districts, and other educational organizations to help them improve their performance and educational outcomes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs8,00,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Moderate' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Niche)' },
    ],
    groundReality: 'Highs: The ability to influence educational systems on a large scale and solve complex problems. The work is strategic and impactful. Lows: This role typically requires years of experience in education first. Change in large systems can be slow and bureaucratic, and travel is often required.',
    roadmap: 'This is not an entry-level role. Most education consultants are experienced teachers or school administrators who have completed a Master\'s or Doctorate in Education. They often start their own practice or work for large educational firms after a long career in schools.',
    resources: [
      { title: 'ASCD (formerly the Association for Supervision and Curriculum Development)', link: 'https://www.ascd.org/' },
    ],
    exams: ['Not applicable; based on experience and advanced degrees.'],
    keySkills: ['Problem-Solving', 'Data Analysis', 'Communication', 'Educational Expertise'],
  },
  'journalist': {
    title: 'Journalist',
    heroImageId: 'feature-community',
    description: 'Journalists investigate, gather, and report news and events to the public.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Moderate (Digital media growing)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate' },
    ],
    groundReality: 'Highs: The thrill of breaking an important story and holding power accountable. It\'s a career for the curious and a cornerstone of democracy. Lows: The industry is highly competitive. The hours are irregular, the deadlines are tight, and the work can be emotionally taxing, especially for crime or conflict reporters.',
    roadmap: 'A Bachelor\'s degree in Journalism or Mass Communication (BJMC) is the standard route. Top institutes include IIMC, ACJ, and Symbiosis. Building a strong portfolio of published articles (even in college newspapers or blogs) and completing internships is critical to landing a job.',
    resources: [{ title: 'Press Council of India', link: 'https://mib.gov.in/ministry/organizations/press-council-india' }],
    exams: ['University-specific entrance exams for journalism programs.'],
    keySkills: ['Writing', 'Interviewing', 'Research', 'Ethics'],
  },
  'actor-performer': {
    title: 'Actor/Performer',
    heroImageId: 'feature-community',
    description: 'Actors and performers use their talent to entertain audiences on stage, in films, or on television.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies Widely' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Project-based & highly competitive)' },
    ],
    groundReality: 'Highs: The unparalleled joy of performance and connecting with an audience. The work is creative, expressive, and can be incredibly fun. Lows: The industry is defined by constant rejection and financial instability. It requires immense resilience, and only a tiny fraction of actors achieve fame and fortune.',
    roadmap: 'Formal training from institutions like the National School of Drama (NSD) or FTII is highly prestigious. Many actors also start through local theatre groups and workshops. Building a network and continuously auditioning in cities like Mumbai is the primary way to get work. There is no single defined path.',
    resources: [{ title: 'National School of Drama (NSD)', link:'https://nsd.gov.in/delhi/' }],
    exams: ['NSD Entrance Exam', 'FTII Entrance Exam'],
    keySkills: ['Creativity', 'Memorization', 'Public Speaking', 'Resilience'],
  },
  'marketing-specialist': {
    title: 'Marketing Specialist',
    heroImageId: 'feature-dashboard',
    description: 'Marketing specialists develop and implement marketing campaigns to promote products or services.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '15%+ (Very High)' },
      { icon: Briefcase, label: 'Job Availability', value: 'Very High' },
    ],
    groundReality: 'Highs: A great blend of creativity and data analysis. Seeing a campaign you created succeed and drive business growth is very rewarding. Lows: The field is fast-paced, and it can be hard to keep up with new trends and technologies. Proving the direct impact (ROI) of your marketing efforts can be a constant pressure.',
    roadmap: 'A Bachelor\'s degree in Business Administration (BBA) with a marketing specialization is a common start. An MBA in Marketing from a top B-school is a significant advantage. In the digital age, certifications in Google Ads, SEO, and social media marketing are extremely valuable and can even be a primary entry point.',
    resources: [{ title: 'Google Digital Garage', link: 'https://skillshop.exceedlms.com/student/catalog/list?category_ids=7879-google-digital-garage' }],
    exams: ['Google Ads/Analytics Certifications', 'HubSpot Inbound Marketing'],
    keySkills: ['Creativity', 'Data Analysis', 'Communication', 'SEO/SEM'],
  },
  'content-creator': {
    title: 'Content Creator',
    heroImageId: 'feature-community',
    description: 'Content creators produce entertaining or educational material for online audiences, such as videos, blogs, or social media posts.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies Widely' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High (Freelance/Gig economy)' },
    ],
    groundReality: 'Highs: The ultimate creative freedom to build your own brand and connect directly with an audience. The potential for growth is limitless. Lows: It\'s a huge grind. Success requires relentless consistency, and income can be very unstable, especially at the start. You are the writer, editor, marketer, and community manager all in one.',
    roadmap: 'There is no formal path. It is entirely skill and portfolio-based. Starts with choosing a platform (YouTube, Instagram, etc.) and consistently creating high-quality content in a specific niche. Learning skills like video editing, graphic design, and social media marketing is essential.',
    resources: [{ title: 'YouTube Creator Academy', link: 'https://newsinitiative.withgoogle.com/en-gb/resources/trainings/youtube-creator-academy-improve-your-youtube-skills/' }],
    exams: ['No formal exams. A strong portfolio and audience engagement are key.'],
    keySkills: ['Creativity', 'Video/Photo Editing', 'Social Media', 'Consistency'],
  },
  'lawyer': {
    title: 'Lawyer',
    heroImageId: 'feature-community',
    description: 'Lawyers advise and represent individuals, businesses, and government agencies on legal issues and disputes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs10,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: '10% (High)' },
       { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: The intellectual challenge of building a logical argument and the satisfaction of winning a case or achieving justice for a client. It\'s a highly respected profession. Lows: The education is expensive, and the work is incredibly demanding with long hours of detailed research and writing. The adversarial nature of the job can be stressful.',
    roadmap: 'In India, the path is to clear the CLAT (Common Law Admission Test) after Class 12 for admission into a 5-year integrated LLB program at a National Law University (NLU). Alternatively, one can pursue a 3-year LLB after completing a Bachelor\'s degree in any field. After the LLB, one must clear the All India Bar Examination (AIBE) to practice law.',
    resources: [{ title: 'Bar Council of India', link: 'https://www.barcouncilofindia.org/home' }],
    exams: ['CLAT', 'AILET (for NLU Delhi)', 'AIBE (after LLB)'],
    keySkills: ['Analytical Skills', 'Research', 'Writing', 'Negotiation'],
  },
  'judge': {
    title: 'Judge',
    heroImageId: 'feature-community',
    description: 'Judges preside over legal proceedings, interpret the law, and make impartial decisions to resolve disputes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs20,00,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Low' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very Low (Requires experience)' },
    ],
    groundReality: 'Highs: A position of immense responsibility and respect, with the power to interpret law and deliver justice. It is the pinnacle of a legal career. Lows: Becoming a judge requires a long and distinguished career as a lawyer. The decisions you make have profound impacts on people\'s lives, which is a heavy burden, and you must remain isolated from public opinion.',
    roadmap: 'This is not an entry-level position. To become a judge, one must first be a successful lawyer. The most common route is to clear the Judicial Services Examination (PCS-J) after getting an LLB degree. This leads to appointment as a magistrate or subordinate judge. Higher judicial positions are filled by promotion or direct appointment from experienced advocates.',
    resources: [{ title: 'National Judicial Academy', link: 'https://nja.gov.in/default.htm' }],
    exams: ['Judicial Services Examination (PCS-J)'],
    keySkills: ['Impartiality', 'Decision-Making', 'Legal Knowledge', 'Judicial Temperament'],
  },
  'policy-analyst': {
    title: 'Policy Analyst',
    heroImageId: 'feature-dashboard',
    description: 'Policy analysts research and analyze social, economic, and political issues to advise governments and organizations on potential policies and legislation.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Govt. & NGOs)' },
    ],
    groundReality: 'Highs: The ability to use research and data to influence important decisions and improve society. The work is intellectually stimulating and mission-driven. Lows: Change can be slow and political, and your well-researched recommendations may be ignored for political reasons. The work is often behind-the-scenes with little public recognition.',
    roadmap: 'A Bachelor\'s degree in Economics, Political Science, or Public Policy is a good start. However, a Master\'s degree in Public Policy (MPP) or a related field is often required for serious roles. Internships with think tanks, NGOs, or government bodies are crucial for gaining experience.',
    resources: [{ title: 'PRS Legislative Research', link: 'https://prsindia.org/' }],
    exams: ['Entrance exams for specific Master\'s programs in Public Policy.'],
    keySkills: ['Research', 'Writing', 'Data Analysis', 'Critical Thinking'],
  },
  'diplomat': {
    title: 'Diplomat',
    heroImageId: 'feature-community',
    description: 'Diplomats represent their country\'s interests abroad, negotiating with foreign governments and fostering international relations.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by rank (Govt. pay scales)' },
      { icon: BarChart, label: 'Job Growth', value: 'Low' },
      { icon: Briefcase, label: 'Job Availability', value: 'Very Low (Highly competitive)' },
    ],
    groundReality: 'Highs: The honor of representing your country and the opportunity to live abroad and experience different cultures. The work is high-stakes and globally important. Lows: It is an extremely competitive field to enter. The lifestyle involves constant relocation, which can be hard on personal and family life, and you may be posted in difficult or dangerous locations.',
    roadmap: 'In India, becoming a diplomat means joining the Indian Foreign Service (IFS). This requires clearing the highly competitive Civil Services Examination (CSE) conducted by UPSC. After a Bachelor\'s degree in any field, candidates prepare for this three-stage exam (Prelims, Mains, Interview).',
    resources: [{ title: 'LevelUpIAS', link: 'https://www.levelupias.com/life-of-a-diplomat-ifs/' }],
    exams: ['UPSC Civil Services Examination (CSE)'],
    keySkills: ['Cross-Cultural Communication', 'Negotiation', 'Language Skills', 'Adaptability'],
  },
  'public-administrator': {
    title: 'Public Administrator',
    heroImageId: 'feature-community',
    description: 'Public administrators manage government agencies and non-profit organizations, implementing policies and overseeing public services.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs9,00,000+ / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (in government)' },
    ],
    groundReality: 'Highs: The satisfaction of running programs that provide essential public services and improve communities. It\'s a career of public service with strong leadership opportunities. Lows: Navigating government bureaucracy and "red tape" can be slow and frustrating. Public scrutiny and budget limitations are constant challenges.',
    roadmap: 'Similar to a diplomat, the premier route in India is to join the Indian Administrative Service (IAS) by clearing the UPSC Civil Services Examination (CSE). State Public Service Commissions (PSCs) also conduct exams for administrative roles at the state level.',
    resources: [{ title: 'UPSC Official Website', link: 'https://upsc.gov.in/index.php' }],
    exams: ['UPSC CSE', 'State PSC exams'],
    keySkills: ['Leadership', 'Budgeting', 'Project Management', 'Communication'],
  },
  'research-scientist': {
    title: 'Research Scientist',
    heroImageId: 'feature-dashboard',
    description: 'Research scientists conduct experiments and analyze data to expand human knowledge in a particular field of science.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs9,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (grant-dependent)' },
    ],
    groundReality: 'Highs: The pure thrill of discovery and contributing to human knowledge. You are driven by curiosity and have intellectual freedom. Lows: Research is a process of frequent failure, and breakthroughs are rare. The career path is highly dependent on securing funding and grants, which is a constant, stressful cycle of writing and rejection.',
    roadmap: 'The path begins with a B.Sc in a science subject, followed by an M.Sc. To become an independent scientist, a Ph.D. is essential. Admission to Ph.D. programs in India is through exams like CSIR-UGC NET, GATE, or institute-specific tests. Postdoctoral research abroad is a common step.',
    resources: [{ title: 'Council of Scientific & Industrial Research (CSIR)', link: 'https://www.csir.res.in/en' }],
    exams: ['CSIR-UGC NET', 'GATE', 'DBT-JRF'],
    keySkills: ['Scientific Method', 'Data Analysis', 'Writing', 'Patience'],
  },
  'biotechnologist': {
    title: 'Biotechnologist',
    heroImageId: 'feature-dashboard',
    description: 'Biotechnologists use biological systems to develop or create products, such as medicines, fuels, and food.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: Working on cutting-edge science that can lead to new medicines or sustainable products. The lab work is precise and can feel like solving a biological puzzle. Lows: The work requires extreme precision and patience, as experiments can fail for tiny reasons. Progress can be slow, and many projects don\'t make it to a final product.',
    roadmap: 'A B.Tech in Biotechnology or a B.Sc in a life science field is the starting point. A Master\'s degree (M.Tech or M.Sc) is often needed for R&D roles. The GATE exam is important for admission to postgraduate courses in top institutes like IITs.',
    resources: [{ title: 'Department of Biotechnology, Govt. of India', link: 'https://dbtindia.gov.in/' }],
    exams: ['GATE', 'University-specific entrance exams'],
    keySkills: ['Lab Techniques', 'Genetics', 'Biochemistry', 'Problem-Solving'],
  },
  'chemist': {
    title: 'Chemist',
    heroImageId: 'feature-dashboard',
    description: 'Chemists study the properties, composition, and structure of matter. They use this knowledge to develop new products and processes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs5,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Moderate' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate' },
    ],
    groundReality: 'Highs: The satisfaction of understanding and manipulating matter at a molecular level. The work is foundational to many industries, from pharmaceuticals to materials science. Lows: Lab work requires strict adherence to safety protocols and can involve handling hazardous materials. The process of developing new compounds can be long and full of trial and error.',
    roadmap: 'A B.Sc in Chemistry followed by an M.Sc in a specialized field (Organic, Inorganic, Physical) is the standard path. For research roles, clearing CSIR-UGC NET or GATE for a Ph.D. is necessary. Jobs are available in pharmaceutical, chemical, and materials companies.',
    resources: [{ title: 'Indian Chemical Society', link: 'https://indianchemicalsociety.com/' }],
    exams: ['CSIR-UGC NET', 'GATE'],
    keySkills: ['Analytical Chemistry', 'Organic Chemistry', 'Lab Safety', 'Data Analysis'],
  },
  'environmental-scientist': {
    title: 'Environmental Scientist',
    heroImageId: 'about-hero',
    description: 'Environmental scientists use their knowledge of the natural sciences to protect the environment and human health.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs5,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Govt. & NGOs)' },
    ],
    groundReality: 'Highs: A career driven by passion for protecting the planet. The work can involve a rewarding mix of outdoor fieldwork and analytical lab work. Lows: The fieldwork can be physically demanding and in harsh conditions. It can be frustrating to see environmental problems up close, and progress on a large scale can feel slow.',
    roadmap: 'A Bachelor\'s degree in Environmental Science/Engineering is the ideal start. Many professionals pursue a Master\'s degree for specialization. Jobs are available in government bodies like the Central Pollution Control Board (CPCB), NGOs, and as consultants for private industries.',
    resources: [{ title: 'Ministry of Environment, Forest and Climate Change', link: 'https://moef.gov.in/' }],
    exams: ['GATE (for M.Tech in Environmental Engg.)'],
    keySkills: ['Ecology', 'Data Collection', 'Report Writing', 'GIS'],
  },
  'physicist': {
    title: 'Physicist',
    heroImageId: 'feature-dashboard',
    description: 'Physicists study the fundamental principles of the universe, from the smallest particles to the largest galaxies.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs12,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Moderate' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Primarily academic/research)' },
    ],
    groundReality: 'Highs: The joy of tackling the biggest questions about the universe. It\'s a career of pure, deep intellectual curiosity. Lows: The work is highly abstract and theoretical, with few immediate real-world applications. Career paths outside of academia are limited, and a Ph.D. is almost always a requirement.',
    roadmap: 'A B.Sc in Physics from a top university is the first step, followed by an M.Sc. Clearing exams like JEST or JAM is crucial for admission into integrated Ph.D. programs at premier research institutes like TIFR, IISc, or IITs. A Ph.D. is a must for a career in physics research.',
    resources: [{ title: 'Indian Physics Association', link: 'https://www.tifr.res.in/~ipa1970/' }],
    exams: ['JEST', 'JAM', 'CSIR-UGC NET'],
    keySkills: ['Mathematics', 'Theoretical Modeling', 'Problem-Solving', 'Quantum Mechanics'],
  },
  'hotel-manager': {
    title: 'Hotel Manager',
    heroImageId: 'feature-community',
    description: 'Hotel managers are responsible for the day-to-day management of a hotel and its staff.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: It\'s a dynamic, people-focused role. The satisfaction of creating a great experience for guests is very rewarding. Lows: It is not a 9-to-5 job. You are on call 24/7 to handle any issue that arises, from a plumbing emergency to a difficult guest. The work can be high-stress and the hours are long and irregular.',
    roadmap: 'A degree in Hotel Management (BHM) from an institute affiliated with the NCHMCT is the gold standard. Admission is through the NCHMCT-JEE exam. Many top private hotel chains also have their own management trainee programs for graduates.',
    resources: [{ title: 'National Council for Hotel Management & Catering Technology (NCHMCT)', link: 'https://nchm.gov.in/' }],
    exams: ['NCHMCT-JEE'],
    keySkills: ['Customer Service', 'Leadership', 'Budgeting', 'Problem-Solving'],
  },
  'chef': {
    title: 'Chef',
    heroImageId: 'feature-community',
    description: 'Chefs oversee the daily food production in a restaurant or other foodservice establishment.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs5,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High (High turnover)' },
    ],
    groundReality: 'Highs: The creative joy of working with food and the adrenaline rush of a busy dinner service. Seeing customers love your food is a huge reward. Lows: The work is extremely physically demanding, with long hours on your feet in a hot, high-pressure environment. The pay is often low, especially early in your career.',
    roadmap: 'Similar to Hotel Management, a degree from an IHM (Institute of Hotel Management) is the top path, with admission via NCHMCT-JEE. Many chefs also learn through apprenticeships, working their way up from the bottom in professional kitchens. Experience is paramount.',
    resources: [{ title: 'Indian Culinary Forum', link: 'https://indianculinaryforum.org/' }],
    exams: ['NCHMCT-JEE'],
    keySkills: ['Creativity', 'Stamina', 'Leadership', 'Knife Skills'],
  },
  'event-planner': {
    title: 'Event Planner',
    heroImageId: 'feature-community',
    description: 'Event planners coordinate all aspects of professional meetings and events, from weddings to corporate conferences.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Many freelance)' },
    ],
    groundReality: 'Highs: The satisfaction of seeing a perfectly executed event come to life and creating memorable experiences for people. The work is social and dynamic. Lows: It is one of the most stressful jobs. You are the ultimate problem-solver, and something always goes wrong. The hours are long and irregular, including nights and weekends.',
    roadmap: 'A degree in Event Management or Public Relations is a common starting point. However, many successful planners start by volunteering or interning at event management companies to gain hands-on experience. A strong network of vendors and clients is crucial for success.',
    resources: [{ title: 'tertainment Management Association (EEMA)', link: 'https://www.eemaindia.com/' }],
    exams: ['Certifications in event management are available and can be Event and Enbeneficial.'],
    keySkills: ['Organization', 'Budgeting', 'Negotiation', 'Problem-Solving'],
  },
  'tour-guide': {
    title: 'Tour Guide',
    heroImageId: 'feature-community',
    description: 'Tour guides lead groups of people through historical sites, museums, or natural landscapes, providing information and commentary.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by location and season' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'Seasonal / Location-dependent' },
    ],
    groundReality: 'Highs: You get paid to share your passion for a place or topic with new people every day. The work is active and social. Lows: The income can be seasonal and unstable. It can be repetitive to give the same tour over and over, and dealing with difficult or uninterested tourists can be draining.',
    roadmap: 'A license from the Ministry of Tourism is required to be an official guide at historical monuments. A degree in History, Archaeology, or Tourism can be very helpful. Strong communication skills and deep knowledge of the subject matter are essential.',
    resources: [{ title: 'Ministry of Tourism, India', link: 'https://tourism.gov.in/' }],
    exams: ['Tour Guide License Exam'],
    keySkills: ['Public Speaking', 'Storytelling', 'Customer Service', 'Historical Knowledge'],
  },
  'travel-consultant': {
    title: 'Travel Consultant',
    heroImageId: 'feature-community',
    description: 'Travel consultants (or agents) help clients plan and book all aspects of their travel, from flights and hotels to tours and excursions.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Moderate' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate' },
    ],
    groundReality: 'Highs: The joy of crafting dream vacations for people and using your expert knowledge of the world. Getting travel perks is a big plus. Lows: The industry is highly competitive with online booking sites. You are on the hook when things go wrong for your clients (e.g., cancelled flights), which can be very stressful.',
    roadmap: 'A diploma or degree in Travel and Tourism is a common path. Certifications from IATA (International Air Transport Association) are highly valued. Strong geographical knowledge and sales skills are crucial.',
    resources: [{ title: 'Travel Agents Association of India (TAAI)', link: 'https://www.travelagentsofindia.com/' }],
    exams: ['IATA certification exams'],
    keySkills: ['Destination Knowledge', 'Customer Service', 'Organization', 'Sales'],
  },
  'electrician': {
    title: 'Electrician',
    heroImageId: 'hero',
    description: 'Electricians install, maintain, and repair electrical power, communications, lighting, and control systems in homes, businesses, and factories.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs3,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High (Skilled trade demand)' },
    ],
    groundReality: 'Highs: It\'s a respected, in-demand trade where you get to do hands-on problem-solving. You can earn a good living without a 4-year degree. Lows: The work is physically demanding and can be dangerous if safety protocols aren\'t followed. It can involve working in uncomfortable spaces like crawlspaces or attics.',
    roadmap: 'The most common path is a 2-year diploma from an Industrial Training Institute (ITI) in the Electrician trade. This is often followed by an apprenticeship to gain practical experience. A government-issued license is required to practice as a certified electrician.',
    resources: [{ title: 'National Skill Development Corporation (NSDC)', link: 'https://nsdcindia.org/' }],
    exams: ['ITI Final Exams', 'State-level licensing exams'],
    keySkills: ['Problem-Solving', 'Technical Skills', 'Attention to Detail', 'Safety'],
  },
  'plumber': {
    title: 'Plumber',
    heroImageId: 'hero',
    description: 'Plumbers install and repair pipes and fixtures that carry water, gas, or other fluids in homes, businesses, and factories.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs3,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'Very High (Essential service)' },
    ],
    groundReality: 'Highs: Plumbers are always in demand. It\'s a stable career with good earning potential where you solve essential, real-world problems. Lows: The work is often physically demanding and can be dirty. You are often on call for emergencies at all hours.',
    roadmap: 'Similar to electricians, a diploma from an ITI in the Plumber trade is the standard route. Gaining experience through an apprenticeship is key. This is a skill-based profession where practical knowledge is more important than higher-education degrees.',
    resources: [{ title: 'Indian Plumbing Skills Council', link: 'https://wmpsc.in/' }],
    exams: ['ITI Final Exams'],
    keySkills: ['Problem-Solving', 'Manual Dexterity', 'Customer Service', 'Technical Skills'],
  },
  'automotive-technician': {
    title: 'Automotive Technician',
    heroImageId: 'hero',
    description: 'Automotive service technicians and mechanics inspect, maintain, and repair cars and light trucks.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs3,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: The satisfaction of diagnosing and fixing a complex mechanical problem. It\'s a great career for those who love cars and working with their hands. Lows: The work environment can be noisy and physically dirty. Keeping up with the complex electronics in modern cars requires constant learning.',
    roadmap: 'A diploma in Automobile Engineering from a polytechnic or an ITI certificate in Motor Vehicle Mechanic is the common path. Many vehicle manufacturers (like Maruti, Hyundai) have their own training programs and certifications which are highly valued.',
    resources: [{ title: 'Automotive Skills Development Council (ASDC)', link: 'https://nsdcindia.org/nos-listing/4' }],
    exams: ['ITI Final Exams', 'Manufacturer-specific certifications'],
    keySkills: ['Problem-Solving', 'Diagnostics', 'Mechanical Skills', 'Customer Service'],
  },
  'carpenter': {
    title: 'Carpenter',
    heroImageId: 'hero',
    description: 'Carpenters construct, repair, and install building frameworks and structures made from wood and other materials.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High' },
    ],
    groundReality: 'Highs: The satisfaction of building things with your hands and seeing your work take shape. It\'s a skilled trade with a tangible output. Lows: The work is very physically demanding and has a high risk of injury. The job is often subject to weather conditions and the boom-and-bust cycles of the construction industry.',
    roadmap: 'This is primarily a skill learned through apprenticeship. A certificate course from an ITI in the Carpenter trade provides a formal foundation. Most carpenters learn on the job under the guidance of a senior craftsman. Finesse and experience are highly valued.',
    resources: [{ title: 'Furniture & Fittings Skill Council', link: 'https://ffsc.in/' }],
    exams: ['ITI Final Exams'],
    keySkills: ['Manual Dexterity', 'Mathematics', 'Problem-Solving', 'Physical Stamina'],
  },
  'welder': {
    title: 'Welder',
    heroImageId: 'hero',
    description: 'Welders use hand-held or remotely controlled equipment to join or cut metal parts. They also fill holes, indentations, or seams of metal products.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (in manufacturing)' },
    ],
    groundReality: 'Highs: Welding is a crucial, respected skill used in everything from skyscrapers to race cars. It\'s a craft that requires precision and a steady hand. Lows: The work is physically demanding and exposes you to heat, fumes, and bright light, requiring strict safety measures. It can be repetitive.',
    roadmap: 'An ITI certificate in the Welder trade is the most common educational path. Different types of welding (Arc, TIG, MIG) require specific training and certification. Jobs are plentiful in manufacturing, construction, and automotive industries.',
    resources: [{ title: 'Indian Institute of Welding', link: 'https://iiwindia.com/' }],
    exams: ['ITI Final Exams', 'Welder-specific certifications'],
    keySkills: ['Precision', 'Manual Dexterity', 'Attention to Detail', 'Safety'],
  },
  'civil-servant': {
    title: 'Civil Servant (IAS/IPS)',
    heroImageId: 'feature-community',
    description: 'Civil servants in services like IAS or IPS work for government departments, implementing policy and delivering public services.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by rank (Govt. pay scales)' },
      { icon: BarChart, label: 'Job Growth', value: 'Stable' },
      { icon: Briefcase, label: 'Job Availability', value: 'Very Low (Extremely competitive)' },
    ],
    groundReality: 'Highs: A stable and highly respected career with the opportunity to have a large-scale impact on society. The job security and benefits are typically very good. Lows: Entry is through one of the world\'s most competitive exams. The work can be bureaucratic and slow-moving, and you may face political pressure or public scrutiny.',
    roadmap: 'The only path is to clear the UPSC Civil Services Examination (CSE), which is a three-stage exam (Prelims, Mains, Interview). Candidates can have a Bachelor\'s degree in any field. The preparation is intense and can take several years.',
    resources: [{ title: 'UPSC (Union Public Service Commission)', link: 'https://upsc.gov.in/index.php' }],
    exams: ['UPSC Civil Services Examination (CSE)'],
    keySkills: ['Leadership', 'Problem-Solving', 'Integrity', 'Public Administration'],
  },
  'military-officer': {
    title: 'Military Officer',
    heroImageId: 'feature-community',
    description: 'Military officers lead and manage members of the armed forces, planning and executing missions to protect national security.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by rank (Govt. pay scales)' },
      { icon: BarChart, label: 'Job Growth', value: 'Stable' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Selective recruitment)' },
    ],
    groundReality: 'Highs: The honor of serving your country, unparalleled leadership training, and a strong sense of camaraderie. Lows: It is a career of immense personal sacrifice, requiring you to go wherever you are posted and potentially face life-threatening situations. The rigid hierarchy is not for everyone.',
    roadmap: 'There are several paths. After Class 12, one can take the NDA exam. After graduation, one can take the CDS exam or enter through technical graduate schemes. All paths lead to training at respective academies (NDA, IMA, AFA, INA) and require passing a rigorous Services Selection Board (SSB) interview.',
    resources: [{ title: 'Join Indian Army/Navy/Air Force Websites', link: 'https://www.joinindianarmy.nic.in/Authentication.aspx' }],
    exams: ['NDA Exam', 'CDS Exam', 'AFCAT'],
    keySkills: ['Leadership', 'Discipline', 'Teamwork', 'Physical Fitness'],
  },
  'customs-officer': {
    title: 'Customs Officer',
    heroImageId: 'feature-community',
    description: 'Customs officers control the flow of goods, including animals, transport, personal effects, and hazardous items, into and out of a country.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by rank (Govt. pay scales)' },
      { icon: BarChart, label: 'Job Growth', value: 'Stable' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Government recruitment)' },
    ],
    groundReality: 'Highs: Being on the front lines of national security, preventing illegal activities. The work is important and can be exciting. Lows: The work can be routine, involving a lot of checks and paperwork. You may have to deal with difficult or uncooperative people, and the hours can be irregular.',
    roadmap: 'In India, Customs Officers are recruited through the SSC CGL (Staff Selection Commission - Combined Graduate Level) exam for inspector roles. A Bachelor\'s degree in any discipline is the required qualification. Higher-level officers (Group A) are recruited through the UPSC Civil Services Exam.',
    resources: [{ title: 'Central Board of Indirect Taxes and Customs (CBIC)', link: 'https://www.cbic.gov.in/' }],
    exams: ['SSC CGL', 'UPSC CSE'],
    keySkills: ['Attention to Detail', 'Integrity', 'Observation Skills', 'Law Enforcement'],
  },
  'tax-inspector': {
    title: 'Tax Inspector',
    heroImageId: 'feature-dashboard',
    description: 'Tax inspectors review financial records of individuals and businesses to ensure they are complying with tax laws.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies by rank (Govt. pay scales)' },
      { icon: BarChart, label: 'Job Growth', value: 'Stable' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Government recruitment)' },
    ],
    groundReality: 'Highs: The satisfaction of investigative work, ensuring fairness and compliance in the financial system. It\'s a stable government job with authority. Lows: The work is confrontational by nature, and people are generally not happy to see you. It requires meticulous attention to detail and can be stressful.',
    roadmap: 'The path is similar to a Customs Officer. Roles like Inspector of Income Tax are filled through the SSC CGL exam, requiring a Bachelor\'s degree. Top-level positions in the Indian Revenue Service (IRS) are filled through the UPSC Civil Services Exam.',
    resources: [{ title: 'Income Tax Department of India Careers', link: 'https://incometaxindia.gov.in/Pages/recruitment-notices.aspx' }],
    exams: ['SSC CGL', 'UPSC CSE'],
    keySkills: ['Accounting', 'Analytical Skills', 'Investigative Skills', 'Attention to Detail'],
  },
  'urban-planner': {
    title: 'Urban Planner',
    heroImageId: 'about-hero',
    description: 'Urban planners develop land use plans and programs that help create communities, accommodate population growth, and revitalize physical facilities in towns, cities, counties, and metropolitan areas.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs7,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate' },
    ],
    groundReality: 'Highs: The ability to shape the future of cities and communities for the better. The work is a creative and analytical blend of design, policy, and community engagement. Lows: Progress can be extremely slow, bogged down by public meetings and political processes. It\'s often impossible to please all stakeholders.',
    roadmap: 'A Bachelor of Planning (B.Plan) or B.Tech in Planning is the direct route. Alternatively, one can do a Bachelor\'s in Architecture (B.Arch) or Civil Engineering, followed by a Master of Planning (M.Plan). Top institutes include SPAs (Schools of Planning and Architecture) and CEPT University.',
    resources: [{ title: 'Institute of Town Planners, India (ITPI)', link: 'https://www.itpi.org.in/' }],
    exams: ['JEE Main (Paper 2 for B.Arch/B.Plan)', 'NATA'],
    keySkills: ['Data Analysis', 'Community Engagement', 'Design (CAD, GIS)', 'Policy Knowledge'],
  },
  'agricultural-scientist': {
    title: 'Agricultural Scientist',
    heroImageId: 'about-hero',
    description: 'Agricultural scientists research ways to improve the efficiency and safety of agricultural products and processes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,00,000 - Rs14,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Govt. & private sector)' },
    ],
    groundReality: 'Highs: Playing a key role in feeding the world and make farming more sustainable. The work can involve a satisfying mix of lab research and hands-on fieldwork. Lows: Research can be slow, and funding can be dependent on grants. The work is often tied to seasonal cycles.',
    roadmap: 'A B.Sc in Agriculture is the foundational degree. Admission to top agricultural universities is through the ICAR AIEEA exam. For research and scientist positions, a Master\'s (M.Sc) and PhD are necessary. Government jobs are available through the Agricultural Scientists Recruitment Board (ASRB).',
    resources: [{ title: 'Indian Council of Agricultural Research (ICAR)', link: 'https://icar.org.in/' }],
    exams: ['ICAR AIEEA', 'ASRB NET'],
    keySkills: ['Biology', 'Chemistry', 'Research', 'Problem-Solving'],
  },
  'horticulturist': {
    title: 'Horticulturist',
    heroImageId: 'about-hero',
    description: 'Horticulturists cultivate fruits, vegetables, nuts, and ornamental plants. They work to improve crop yield, quality, and resistance to disease.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 - Rs10,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: A career for those who genuinely love working with plants. You get to be outdoors and see the direct results of your care and effort. Lows: The work is physically demanding and subject to the whims of weather and pests. The pay may not be as high as in other scientific fields.',
    roadmap: 'A B.Sc in Horticulture or a related field like Agriculture or Botany is the typical path. Admission is through state-level agricultural entrance exams or ICAR AIEEA. The field offers diverse opportunities in farming, landscaping, research, and food processing.',
    resources: [{ title: 'The Horticultural Society of India', link: 'https://iahs.org.in/' }],
    exams: ['ICAR AIEEA', 'State-level agricultural CETs'],
    keySkills: ['Plant Knowledge', 'Patience', 'Physical Work', 'Problem-Solving'],
  },
  'environmental-consultant': {
    title: 'Environmental Consultant',
    heroImageId: 'about-hero',
    description: 'Environmental consultants advise organizations on how to comply with environmental regulations and reduce their environmental impact.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs7,00,000 - Rs18,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High' },
    ],
    groundReality: 'Highs: You get to be a problem-solver for the planet, helping companies become more sustainable. The work is important and varied. Lows: You often have to deliver bad news or costly recommendations to clients. The work can involve a lot of dense reports and navigating complex legal regulations.',
    roadmap: 'A Bachelor\'s degree in Environmental Engineering or Environmental Science is a strong foundation. Many consultants have a Master\'s degree to gain specialized knowledge. Strong understanding of Indian environmental laws and regulations is crucial.',
    resources: [{ title: 'Centre for Science and Environment (CSE)', link: 'https://www.cseindia.org/' }],
    exams: ['GATE (for M.Tech in Environmental Engg.)'],
    keySkills: ['Scientific Knowledge', 'Report Writing', 'Regulatory Knowledge', 'Problem-Solving'],
  },
  'wildlife-conservationist': {
    title: 'Wildlife Conservationist',
    heroImageId: 'about-hero',
    description: 'Wildlife conservationists work to protect wildlife and their habitats. They may conduct research, manage protected areas, or work on policy and education.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs3,00,000 - Rs7,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Moderate' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Competitive, Govt./NGO)' },
    ],
    groundReality: 'Highs: A true passion-driven career for animal lovers. The fieldwork can take you to incredible, remote places. Lows: It\'s a very competitive field with low pay and high educational requirements. The work can be physically demanding and emotionally draining when conservation efforts fail.',
    roadmap: 'A Bachelor\'s degree in Zoology, Forestry, or Environmental Science is a must. A Master\'s degree from institutions like the Wildlife Institute of India (WII) is highly recommended for research and field-biologist roles. Volunteering with NGOs like WWF-India or WTI is a key way to gain experience.',
    resources: [{ title: 'Wildlife Institute of India (WII)', link: 'https://www.wii.gov.in/' }],
    exams: ['WII Entrance Exam'],
    keySkills: ['Biology/Ecology', 'Field Research', 'Patience', 'Passion'],
  },
  'forestry-officer': {
    title: 'Forestry Officer',
    heroImageId: 'about-hero',
    description: 'Forestry officers manage forests for conservation, recreation, and timber production. They oversee activities like planting, harvesting, and fire prevention.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,00,000 - Rs12,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Stable' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Mainly government jobs)' },
    ],
    groundReality: 'Highs: A career spent largely outdoors, managing and protecting natural resources for future generations. Lows: The job can be physically demanding and may require living in remote areas. You may have to balance competing interests of conservation and commercial logging.',
    roadmap: 'To become an Indian Forest Service (IFS) officer, one must clear the UPSC Civil Services Exam. For State Forest Service officer roles, one must clear State PSC exams. A Bachelor\'s degree in a science or engineering stream is typically required.',
    resources: [{ title: 'Ministry of Environment, Forest and Climate Change', link: 'https://moef.gov.in/' }],
    exams: ['UPSC CSE (for IFS)', 'State PSC exams'],
    keySkills: ['Forest Management', 'Biology', 'GIS', 'Physical Fitness'],
  },
  'professional-athlete': {
    title: 'Professional Athlete',
    heroImageId: 'feature-community',
    description: 'Professional athletes compete in sports for payment. They dedicate their lives to training and peak performance.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Varies Extremely' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Extremely Low & Competitive' },
    ],
    groundReality: 'Highs: The chance to get paid for playing a sport you love at the highest level. The potential for fame and high earnings. Lows: The odds of making it are astronomically small. The career is short, physically punishing, and the risk of a career-ending injury is always present. There is intense public pressure and scrutiny.',
    roadmap: 'There is no academic roadmap. It requires exceptional talent, relentless training from a young age, and excelling at state and national level competitions. Joining sports academies run by the Sports Authority of India (SAI) or private organizations is a common path.',
    resources: [{ title: 'Sports Authority of India (SAI)', link: 'https://sportsauthorityofindia.nic.in/' }],
    exams: ['Performance in competitions is the only exam.'],
    keySkills: ['Talent', 'Discipline', 'Resilience', 'Physical Prowess'],
  },
  'coach': {
    title: 'Coach',
    heroImageId: 'feature-community',
    description: 'Coaches instruct athletes on the fundamentals of a sport and prepare them for competition.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 - Rs12,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (at all levels)' },
    ],
    groundReality: 'Highs: The fulfillment of mentoring athletes and building a winning team. It\'s a career of leadership and strategy. Lows: The hours are long and often include nights and weekends. Your job security is often tied directly to your team\'s win-loss record.',
    roadmap: 'Many coaches are former players. A formal path involves a Bachelor of Physical Education (B.P.Ed) followed by a diploma in coaching from the National Institute of Sports (NIS), Patiala. Certifications from national and international sports federations are crucial.',
    resources: [{ title: 'National Institute of Sports (NIS)', link: 'https://nsnis.org/' }],
    exams: ['NIS diploma entrance exam'],
    keySkills: ['Leadership', 'Strategy', 'Communication', 'Motivation'],
  },
  'sports-analyst': {
    title: 'Sports Analyst',
    heroImageId: 'feature-dashboard',
    description: 'Sports analysts use data to evaluate player performance and team strategies. They work for teams, media outlets, or betting companies.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs7,50,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High (Emerging field)' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (but growing)' },
    ],
    groundReality: 'Highs: A dream job for sports fans who also love numbers. You get to find hidden truths in the games you love. Lows: It\'s a highly competitive, emerging field. The work is less about watching games and more about data cleaning and statistical modeling in front of a computer.',
    roadmap: 'This is a new and emerging field. A degree in Statistics, Mathematics, Economics, or Computer Science is a strong foundation. Learning programming (Python/R) and data visualization tools is essential. Creating personal projects or a blog with sports analysis can build a portfolio.',
    resources: [{ title: 'ESPNcricinfo (for cricket data)', link: 'https://www.espncricinfo.com/' }],
    exams: ['No specific exams. Skill and portfolio are key.'],
    keySkills: ['Data Analysis', 'Statistics', 'Programming (Python/R)', 'Sports Knowledge'],
  },
  'fitness-trainer': {
    title: 'Fitness Trainer',
    heroImageId: 'feature-community',
    description: 'Fitness trainers and instructors lead, instruct, and motivate individuals or groups in exercise activities.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs3,00,000 - Rs8,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High (Gyms, freelance)' },
    ],
    groundReality: 'Highs: Helping people achieve their health goals is incredibly rewarding. The work is active and you can often set your own schedule. Lows: The income can be unstable, especially when starting out. You have to be a constant source of motivation, even on days you don\'t feel like it, and the hours can be very early or late.',
    roadmap: 'A Bachelor\'s in Physical Education can be a good start. However, professional certifications are more important. Reputable certifications in India include those from the American Council on Exercise (ACE) or local bodies. Specializing in areas like yoga or strength training can increase opportunities.',
    resources: [{ title: 'American Council on Exercise (ACE)', link: 'https://www.acefitness.org/?srsltid=AfmBOopqAxqoAZk83DauKa_QHwKXz0ojpfp-7kG4ihlW0FDqnjk3PHF5' }],
    exams: ['Professional fitness trainer certification exams.'],
    keySkills: ['Motivation', 'Communication', 'Exercise Science', 'Anatomy'],
  },
  'physical-education-teacher': {
    title: 'Physical Education Teacher',
    heroImageId: 'hero',
    description: 'Physical education (PE) teachers instruct students in sports, physical fitness, and health.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 - Rs9,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (in schools)' },
    ],
    groundReality: 'Highs: A great way to share your love of sports and fitness with kids. You get to be active all day. Lows: It can be challenging to manage a large group of energetic kids. PE programs are often the first to face budget cuts in schools.',
    roadmap: 'A Bachelor of Physical Education (B.P.Ed) degree is required. This is typically a 1-2 year course pursued after a Bachelor\'s degree in any stream. Some universities offer an integrated 4-year B.A. in Physical Education. To teach in government schools, clearing the TET exam is also necessary.',
    resources: [{ title: 'National Council for Teacher Education (NCTE)', link: 'https://ncte.gov.in/' }],
    exams: ['CTET / State TETs'],
    keySkills: ['Patience', 'Energy', 'Classroom Management', 'Sports Knowledge'],
  },
  'social-worker': {
    title: 'Social Worker',
    heroImageId: 'feature-community',
    description: 'Social workers help people solve and cope with problems in their everyday lives. They work with individuals, families, and communities.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs3,00,000 - Rs4,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Govt. and NGOs)' },
    ],
    groundReality: 'Highs: A deeply meaningful career where you directly help people in need and advocate for vulnerable populations. Lows: The work is emotionally draining and can lead to burnout. Caseloads are often high, and resources are limited. The pay is low for the level of stress and education required.',
    roadmap: 'A Bachelor of Social Work (BSW) is the entry-level qualification. For more advanced roles, especially in counseling, a Master of Social Work (MSW) from institutions like TISS is highly regarded. Fieldwork and internships are a mandatory and crucial part of the curriculum.',
    resources: [{ title: 'Tata Institute of Social Sciences (TISS)', link: 'https://tiss.ac.in/' }],
    exams: ['University entrance exams for BSW/MSW.'],
    keySkills: ['Empathy', 'Problem-Solving', 'Advocacy', 'Resilience'],
  },
  'ngo-program-manager': {
    title: 'NGO Program Manager',
    heroImageId: 'feature-community',
    description: 'Program managers in non-governmental organizations (NGOs) plan, execute, and oversee programs that aim to achieve the organization\'s mission.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,00,000 - Rs9,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Competitive)' },
    ],
    groundReality: 'Highs: You get to lead projects that are directly aligned with a cause you care about. The work is mission-driven and impactful. Lows: The non-profit world is often under-funded, so you have to do more with less. The pressure to achieve results and report to donors can be intense.',
    roadmap: 'This is usually not an entry-level role. Most program managers have a Master\'s degree in a relevant field (like Social Work, Public Health, or Development Studies) and several years of field experience. Starting as a volunteer or a field officer in an NGO is a common path.',
    resources: [{ title: 'Indian Institute of Management - Social', link: 'https://www.iima.ac.in/' }],
    exams: ['Entrance exams for Master\'s programs in social work or development.'],
    keySkills: ['Project Management', 'Budgeting', 'Leadership', 'Passion'],
  },
  'community-organizer': {
    title: 'Community Organizer',
    heroImageId: 'feature-community',
    description: 'Community organizers work to build power within communities to bring about social change. They identify common problems and unite people to take action.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 - Rs8,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Mainly non-profits)' },
    ],
    groundReality: 'Highs: Empowering people to fight for change in their own communities is incredibly rewarding. It\'s grassroots activism at its finest. Lows: The pay is very low, and the hours are long and irregular. The work is often a slow, uphill battle against powerful interests, which can be frustrating.',
    roadmap: 'There is no formal path. A degree in social work, sociology, or political science can be helpful. The most important qualification is experience in volunteering and activism. This is a role you learn by doing, starting with local community issues.',
    resources: [{ title: 'Mazdoor Kisan Shakti Sangathan (MKSS)', link: 'https://www.mkssindia.org/' }],
    exams: ['No formal exams. Experience is key.'],
    keySkills: ['Leadership', 'Communication', 'Advocacy', 'Persistence'],
  },
  'fundraising-specialist': {
    title: 'Fundraising Specialist',
    heroImageId: 'feature-dashboard',
    description: 'Fundraising specialists (or development officers) raise money for non-profit organizations from individuals, foundations, and corporations.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs5,00,000 - Rs12,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Demand in non-profits)' },
    ],
    groundReality: 'Highs: You are directly responsible for funding the mission of an organization you believe in. The work is social and relationship-focused. Lows: You face constant pressure to meet fundraising goals. Hearing "no" is a regular part of the job, and it can be stressful when your organization\'s budget is on the line.',
    roadmap: 'A degree in marketing, communications, or business is a good foundation. Many fundraisers start in sales or marketing roles before moving to the non-profit sector. Building strong communication and networking skills is essential. There are also specialized courses in fundraising management.',
    resources: [{ title: 'Association of Fundraising Professionals', link: 'https://afpglobal.org/' }],
    exams: ['Certifications like the CFRE (Certified Fundraising Executive) are available.'],
    keySkills: ['Communication', 'Relationship Building', 'Persuasion', 'Writing'],
  },
  'human-rights-advocate': {
    title: 'Human Rights Advocate',
    heroImageId: 'feature-community',
    description: 'Human rights advocates work to protect and promote human rights around the world through research, advocacy, and litigation.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs5,00,000 - Rs12,00,000 / year (Varies Widely)' },
      { icon: BarChart, label: 'Job Growth', value: 'Moderate' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Highly competitive)' },
    ],
    groundReality: 'Highs: A deeply meaningful career fighting for justice and giving a voice to the voiceless. Lows: The work is emotionally harrowing, as you are exposed to the worst of human behavior. The field is highly competitive, the pay is often low, and the risk of burnout is very high.',
    roadmap: 'A law degree (LLB) is a very common and effective path, allowing for litigation. A Master\'s degree in Human Rights, Political Science, or International Relations is also a strong qualification. Most advocates work with NGOs or international bodies like the UN. Experience through internships is crucial.',
    resources: [{ title: 'Human Rights Watch', link: 'https://www.hrw.org/' }],
    exams: ['CLAT (for law school)', 'University entrance exams for Master\'s programs.'],
    keySkills: ['Advocacy', 'Research', 'Writing', 'Passion for Justice'],
  },
  'pilot': {
    title: 'Pilot',
    heroImageId: 'hero',
    description: 'Pilots fly and navigate airplanes, helicopters, and other aircraft.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs20,00,000 - Rs60,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (High training cost)' },
    ],
    groundReality: 'Highs: The amazing experience of flying and the incredible views from the "office." It\'s a respected profession with good pay. Lows: The training is extremely expensive and rigorous. The lifestyle involves a lot of time away from home, irregular schedules, and the immense responsibility for hundreds of lives.',
    roadmap: 'The path starts after Class 12 (with Physics & Math). Aspiring pilots must join a DGCA-approved flying school to get their Commercial Pilot License (CPL), which involves extensive flying hours and clearing DGCA exams. It is a very expensive process. Some also join the Indian Air Force as a path to becoming a pilot.',
    resources: [{ title: 'Directorate General of Civil Aviation (DGCA)', link: 'https://www.dgca.gov.in/' }],
    exams: ['DGCA exams for CPL', 'Airline-specific entrance exams'],
    keySkills: ['Responsibility', 'Spatial Awareness', 'Decision-Making', 'Calm Under Pressure'],
  },
  'supply-chain-manager': {
    title: 'Supply Chain Manager',
    heroImageId: 'feature-dashboard',
    description: 'Supply chain managers oversee and coordinate the entire process of getting a product from supplier to consumer.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs10,00,000 - Rs22,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Very High (Integral to business)' },
    ],
    groundReality: 'Highs: You are the mastermind behind a complex global puzzle. The work is crucial for any business that makes or sells a product. Lows: It\'s a high-stress job. When one link in the chain breaks (e.g., a storm, a factory shutdown), you are responsible for fixing it, often under intense pressure.',
    roadmap: 'A Bachelor\'s degree in Engineering, Business, or a related field is a good start. An MBA in Supply Chain Management or Operations is highly valued and a common path to senior roles. Certifications in logistics and supply chain management can also boost a career.',
    resources: [{ title: 'Association for Supply Chain Management (ASCM)', link: 'https://www.ascm.org/' }],
    exams: ['CAT/GMAT (for MBA)', 'Professional certifications (e.g., CSCP)'],
    keySkills: ['Logistics', 'Planning', 'Negotiation', 'Problem-Solving'],
  },
  'logistics-analyst': {
    title: 'Logistics Analyst',
    heroImageId: 'feature-dashboard',
    description: 'Logistics analysts analyze and coordinate an organization\'s supply chain. They manage the entire life cycle of a product, from acquisition to distribution.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,00,000 - Rs14,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Tech-driven logistics)' },
    ],
    groundReality: 'Highs: A data-driven role where you can use analytics to make processes more efficient and save your company money. Lows: The work can be a grind of spreadsheets and data analysis. You are often the one who has to figure out what went wrong when a shipment is late or lost.',
    roadmap: 'A Bachelor\'s degree in Business, Supply Chain Management, or a quantitative field is a typical requirement. Strong skills in data analysis tools like Excel, SQL, and Tableau are critical. Internships in logistics or e-commerce companies are a great way to start.',
    resources: [{ title: 'SOLE - The International Society of Logistics', link: 'http://www.sole.org/' }],
    exams: ['Data analysis tool certifications can be helpful.'],
    keySkills: ['Data Analysis', 'Problem-Solving', 'Logistics Software', 'Attention to Detail'],
  },
  'transport-planner': {
    title: 'Transport Planner',
    heroImageId: 'about-hero',
    description: 'Transport planners develop strategies to meet the transportation needs of people and goods, working on projects like public transit systems, road networks, and cycling infrastructure.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs7,00,000 - Rs15,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Public & private sector)' },
    ],
    groundReality: 'Highs: You get to design the systems that shape how people move through a city. The work has a long-term, visible impact on the community. Lows: The planning process is often slow and involves a lot of public meetings and political debate. It can be hard to please everyone.',
    roadmap: 'This role usually requires a specialized Master\'s degree in Transport Planning, Urban Planning, or Civil Engineering. A Bachelor\'s degree in Civil Engineering, Architecture, or Geography is a common prerequisite. Jobs are found in government bodies and private consulting firms.',
    resources: [{ title: 'Institute of Urban Transport (India)', link: 'https://www.iutindia.org/' }],
    exams: ['GATE (for Master\'s in engineering/planning)'],
    keySkills: ['Data Analysis', 'Modeling', 'Policy Knowledge', 'Communication'],
  },
  'shipping-coordinator': {
    title: 'Shipping Coordinator',
    heroImageId: 'feature-dashboard',
    description: 'Shipping coordinators manage the logistics of sending and receiving products, preparing shipping documents, and tracking shipments.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 - Rs8,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Core to commerce)' },
    ],
    groundReality: 'Highs: You play a critical, hands-on role in the flow of commerce. There is satisfaction in ensuring everything gets where it needs to go on time. Lows: The job is detail-oriented and can be stressful when shipments are delayed or lost. It involves a lot of paperwork and coordination.',
    roadmap: 'A Bachelor\'s degree in business, logistics, or a related field is helpful but not always required. This is often an entry-level role where experience is highly valued. Strong organizational skills and attention to detail are more important than specific degrees.',
    resources: [{ title: 'Logistics & Supply Chain Education', link: 'https://www.coursera.org/learn/supply-chain-logistics' }],
    exams: ['No specific exams, but experience is beneficial.'],
    keySkills: ['Organization', 'Attention to Detail', 'Problem-Solving', 'Communication'],
  },
  'renewable-energy-engineer': {
    title: 'Renewable Energy Engineer',
    heroImageId: 'hero',
    description: 'Renewable energy engineers design and develop systems that harness energy from sources like the sun, wind, and water.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs6,00,000 - Rs12,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Very High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Growing sector)' },
    ],
    groundReality: 'Highs: A mission-driven engineering career where you directly contribute to solving climate change. The field is new, growing, and innovative. Lows: The technology is still evolving, and some projects may not be economically viable. The work can be subject to changes in government policy and subsidies.',
    roadmap: 'A Bachelor\'s degree in Mechanical, Electrical, or Chemical Engineering is a common foundation. Many then pursue a Master\'s degree (M.Tech) in Renewable Energy or a related specialization. The GATE exam is key for entry into top postgraduate programs.',
    resources: [{ title: 'National Institute of Solar Energy', link: 'https://nise.res.in/' }],
    exams: ['JEE Main/Advanced', 'GATE'],
    keySkills: ['Engineering Principles', 'Problem-Solving', 'Project Management', 'Passion for Sustainability'],
  },
  'petroleum-engineer': {
    title: 'Petroleum Engineer',
    heroImageId: 'hero',
    description: 'Petroleum engineers design and develop methods for extracting oil and gas from deposits below the Earth\'s surface.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs8,00,000 - Rs18,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Low/Stable' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Cyclical industry)' },
    ],
    groundReality: 'Highs: The pay is traditionally very high. The technical challenges of extracting resources from deep within the earth are immense and can be intellectually rewarding. Lows: It\'s a "boom and bust" industry, with job security tied to global oil prices. The work can be in remote locations and faces increasing criticism due to environmental concerns.',
    roadmap: 'Requires a specialized B.Tech in Petroleum Engineering. Premier institutes like IIT (ISM) Dhanbad offer this course. Admission is through JEE Advanced. Jobs are primarily in large Public Sector Undertakings (PSUs) like ONGC and Oil India, often requiring a good GATE score.',
    resources: [{ title: 'Society of Petroleum Engineers', link: 'https://www.spe.org/en/' }],
    exams: ['JEE Advanced', 'GATE'],
    keySkills: ['Geology', 'Physics', 'Mathematics', 'Problem-Solving'],
  },
  'utility-operations-manager': {
    title: 'Utility Operations Manager',
    heroImageId: 'feature-dashboard',
    description: 'Utility operations managers oversee the generation, transmission, and distribution of electricity, gas, or water.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs12,00,000 - Rs25,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Moderate' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Aging workforce)' },
    ],
    groundReality: 'Highs: You are in charge of an essential service that powers communities. It\'s a stable, high-responsibility leadership role. Lows: The pressure is immense, especially during power outages or emergencies. The infrastructure is often old, and you must operate within a heavily regulated environment.',
    roadmap: 'This is not an entry-level role. It typically requires a Bachelor\'s degree in Engineering (Electrical, Mechanical) and significant experience working in the power sector. Many managers start as engineers in utility companies and work their way up. An MBA can accelerate this path.',
    resources: [{ title: 'Central Electricity Authority', link: 'https://cea.nic.in/?lang=en' }],
    exams: ['Not applicable; based on experience.'],
    keySkills: ['Leadership', 'Project Management', 'Technical Knowledge', 'Safety Management'],
  },
  'ehs-specialist': {
    title: 'Environmental Health & Safety Specialist',
    heroImageId: 'feature-community',
    description: 'EHS specialists ensure that organizations comply with environmental regulations and maintain a safe workplace for employees.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs5,00,000 - Rs11,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'High (Required in many industries)' },
    ],
    groundReality: 'Highs: You are a protector, ensuring both the environment and your colleagues are kept safe. It\'s a role with a strong moral compass. Lows: You are often seen as the "rule police" and have to enforce regulations that can be costly or inconvenient for the company. The job involves a lot of paperwork and attention to legal detail.',
    roadmap: 'A Bachelor\'s degree in Engineering or Environmental Science is a common starting point. Many professionals get certifications like NEBOSH. A degree or diploma in Industrial Safety is also highly valued. This is a crucial role in manufacturing, construction, and energy sectors.',
    resources: [{ title: 'National Safety Council - India', link: 'https://nsc.org.in/' }],
    exams: ['NEBOSH, IOSH, and other safety-related certifications.'],
    keySkills: ['Regulatory Knowledge', 'Attention to Detail', 'Communication', 'Problem-Solving'],
  },
  'power-plant-technician': {
    title: 'Power Plant Technician',
    heroImageId: 'hero',
    description: 'Power plant operators and technicians control the machinery that generates electricity. They monitor and maintain systems in power plants.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 - Rs8,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'Moderate' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (but stable)' },
    ],
    groundReality: 'Highs: A highly skilled, stable job responsible for keeping the lights on for everyone. The work is hands-on and technical. Lows: The job often requires working in shifts (including nights) in a loud, industrial environment. The responsibility is high, as a small mistake can cause major outages.',
    roadmap: 'The most common path is a 3-year diploma in Electrical or Mechanical Engineering from a polytechnic institute. Some roles can be accessed with an ITI certificate followed by experience. Jobs are primarily in government or private power generation companies.',
    resources: [{ title: 'National Power Training Institute (NPTI)', link: 'https://www.npti.gov.in/en' }],
    exams: ['Polytechnic entrance exams.'],
    keySkills: ['Technical Skills', 'Problem-Solving', 'Attention to Detail', 'Calm Under Pressure'],
  },
  'fashion-designer': {
    title: 'Fashion Designer',
    heroImageId: 'career-graphic-designer',
    description: 'Fashion designers create original clothing, accessories, and footwear. They sketch designs, select fabrics and patterns, and give instructions on how to make the products they designed.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs3,50,000 - Rs7,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
       { icon: Briefcase, label: 'Job Availability', value: 'Low (Highly competitive)' },
    ],
    groundReality: `HIGHS:Creative Fulfillment: Seeing a 2D sketch evolve into a tangible garment worn by people. Cultural Influence: The potential to define the "look" of a generation or start a global trend. LOWS: High-Pressure: The industry is fast-paced with relentless deadlines. Intense Competition: It's a crowded field where it's tough to stand out. Subjectivity: Dealing with criticism and the subjective nature of fashion can be hard.`,
    roadmap: 'The premier path is a Bachelor of Design (B.Des) from the National Institute of Fashion Technology (NIFT). Admission is through the highly competitive NIFT entrance exam. Other top colleges include Pearl Academy. A strong, creative portfolio is essential for both admission and jobs.',
    resources: [{ title: 'Fashion Design Council of India (FDCI)', link: 'https://fdci.org/' }],
    exams: ['NIFT Entrance Exam', 'NID DAT'],
    keySkills: ['Creativity', 'Drawing', 'Sewing/Draping', 'Trend Awareness'],
  },
  'textile-specialist': {
    title: 'Textile Specialist',
    heroImageId: 'career-graphic-designer',
    description: 'Textile specialists (or technologists) work on the development and production of fabrics. They research and develop new fibers, yarns, and finishes.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs4,00,000 - Rs8,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value:'Moderate' },
       { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Niche field)' },
    ],
    groundReality: 'Highs: A fascinating blend of science and art. You could be developing innovative new fabrics, like waterproof breathable materials or sustainable textiles. Lows: It\'s a niche field with fewer job openings. The work can be highly technical and lab-based, which may not appeal to everyone.',
    roadmap: 'A B.Tech in Textile Technology or Textile Chemistry is the main route. Institutes like IIT Delhi offer this course. NIFT also offers courses in textile design. This career is crucial for the fashion and home furnishing industries.',
    resources: [{ title: 'The Textile Association (India)', link: 'https://www.textileassociationindia.org/' }],
    exams: ['JEE Main/Advanced (for IITs)', 'NIFT Entrance Exam'],
    keySkills: ['Chemistry', 'Material Science', 'Problem-Solving', 'Attention to Detail'],
  },
  'interior-designer': {
    title: 'Interior Designer',
    heroImageId: 'about-hero',
    description: 'Interior designers make interior spaces functional, safe, and beautiful by determining space requirements and selecting decorative items, such as colors, lighting, and materials.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs3,00,000 - Rs7,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'High (Many freelance)' },
    ],
    groundReality: 'Highs: The joy of transforming a space and seeing how it improves a client\'s life or business. It\'s a highly creative and visual career. Lows: Managing client expectations, budgets, and tastes can be very challenging. The work is project-based, and finding a steady stream of clients can be difficult for freelancers.',
    roadmap: 'A Bachelor\'s degree in Interior Design from colleges like NID, CEPT, or NIFT is a great path. Many designers also come from an architecture background (B.Arch). Building a strong portfolio of projects (even conceptual ones) is key to attracting clients.',
    resources: [{ title: 'Institute of Indian Interior Designers (IIID)', link: 'https://www.iiid.in/' }],
    exams: ['NID DAT', 'NATA', 'UCEED'],
    keySkills: ['Creativity', 'Spatial Awareness', 'Project Management', 'CAD'],
  },
  'industrial-product-designer': {
    title: 'Industrial/Product Designer',
    heroImageId: 'hero',
    description: 'Industrial designers develop the concepts for manufactured products, such as cars, home appliances, and toys. They combine art, business, and engineering to make products that people use every day.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs5,00,000 - Rs9,00,000 / year' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'Moderate (Competitive)' },
    ],
    groundReality: 'Highs: You get to design the physical products that people interact with every day. It\'s a perfect blend of artistic creativity and engineering problem-solving. Lows: It can be frustrating when your best designs are rejected for being too expensive to manufacture. You must balance creativity with practical constraints.',
    roadmap: 'The premier path is a Bachelor of Design in Product Design from NID or Industrial Design from IITs (like IIT Bombay, Guwahati). Admission is through UCEED or NID DAT. A strong portfolio showing problem-solving skills and creativity is essential.',
    resources: [{ title: 'Industrial Designers Society of America (IDSA)', link: 'https://www.idsa.org/' }],
    exams: ['UCEED', 'NID DAT'],
    keySkills: ['Creativity', 'Problem-Solving', '3D Modeling/CAD', 'Sketching'],
  },
  'stylist': {
    title: 'Stylist',
    heroImageId: 'career-graphic-designer',
    description: 'Stylists select the clothing and accessories for published editorial features, print or television advertising campaigns, music videos, concert performances, and any public appearances made by celebrities.',
    stats: [
      { icon: DollarSign, label: 'Average Salary', value: 'Rs2,50,000 - Rs5,00,000 / year (Varies Widely)' },
      { icon: BarChart, label: 'Job Growth', value: 'High' },
      { icon: Briefcase, label: 'Job Availability', value: 'Low (Network-based)' },
    ],
    groundReality: 'Highs: You get to express your creativity through fashion and work with influential people and brands. Lows: It\'s a highly competitive, network-driven industry that is difficult to break into. The work is often freelance, with unstable income and long, hectic hours, especially during events like fashion week.',
    roadmap: 'There is no fixed path. A degree from NIFT or Pearl Academy in Fashion Communication or Fashion Styling can provide a foundation. However, most stylists get their start by interning or assisting established stylists to build experience and a network.',
    resources: [{ title: 'Vogue India', link: 'https://www.vogue.in/' }],
    exams: ['NIFT Entrance Exam'],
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
    roadmap: 'No roadmap available for this career.',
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
                          {stat.label === 'Job Growth' ? 'Projected outlook' : 'Source: Industry averages (India, estimate)'}
                        </p>
                    </CardFooter>
                 )}
              </Card>
            ))}
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><User className="text-primary"/> The Ground Reality</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{data.groundReality}</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><MapIcon className="text-primary"/> Typical Roadmap</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{data.roadmap}</p>
                    </CardContent>
                </Card>
                <Card>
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
                        <CardTitle>Key Exams</CardTitle>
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



    