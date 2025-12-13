
export type QuizOption = {
  text: string;
  value: string;
  category: 'interest' | 'skill' | 'personality' | 'learningStyle' | 'domain';
  nextQuestionId?: string; // For branching
};

export type QuizQuestion = {
  id: string;
  question: string;
  description?: string;
  options: QuizOption[];
  isMultiSelect?: boolean;
  isInitial?: boolean; // To identify the first question
};

// We will use an object to store questions for easy lookup
export const quizQuestions: Record<string, QuizQuestion> = {
  // --- Initial Broad Questions ---
  'initial-1': {
    id: 'initial-1',
    isInitial: true,
    question: 'Which of these broad areas sparks your interest the most?',
    description: 'This will help us tailor the next set of questions for you.',
    options: [
      { text: 'Building things & solving technical problems (Technology)', value: 'Technology', category: 'domain', nextQuestionId: 'tech-1' },
      { text: 'Expressing ideas visually, through words, or performance (Creative Arts)', value: 'Creative Arts', category: 'domain', nextQuestionId: 'creative-1' },
      { text: 'Understanding the natural world and conducting experiments (Science)', value: 'Science', category: 'domain', nextQuestionId: 'science-1' },
      { text: 'Leading teams, creating strategies, and managing projects (Business)', value: 'Business', category: 'domain', nextQuestionId: 'business-1' },
      { text: 'Helping people, teaching, and improving society (Community & Service)', value: 'Community', category: 'domain', nextQuestionId: 'community-1' },
      { text: 'Physical activity, competition, and human performance (Sports & Fitness)', value: 'Sports', category: 'domain', nextQuestionId: 'sports-1' },
    ],
  },
  'initial-2': {
    id: 'initial-2',
    question: 'How do you prefer to work?',
    options: [
      { text: 'Mostly alone, focusing deeply on a task.', value: 'Independent Work', category: 'personality' },
      { text: 'In a collaborative team, bouncing ideas off others.', value: 'Team Collaboration', category: 'personality' },
      { text: 'A mix of both, with time for individual work and team meetings.', value: 'Hybrid Work', category: 'personality' },
    ],
  },
  'initial-3': {
    id: 'initial-3',
    question: 'How do you learn best?',
    options: [
      { text: 'By watching videos or seeing diagrams (Visual)', value: 'Visual', category: 'learningStyle' },
      { text: 'By listening to lectures or podcasts (Auditory)', value: 'Auditory', category: 'learningStyle' },
      { text: 'By doing it yourself with hands-on projects (Kinesthetic)', value: 'Kinesthetic', category: 'learningStyle' },
      { text: 'By reading books and articles (Reading/Writing)', value: 'Reading/Writing', category: 'learningStyle' },
    ],
  },
  'initial-4': {
    id: 'initial-4',
    question: 'What is most important to you in a future career?',
    isMultiSelect: true,
    options: [
      { text: 'Creativity: The ability to innovate and create new things', value: 'Creative', category: 'personality' },
      { text: 'Stability: Having a secure and predictable job', value: 'Stability-Seeking', category: 'personality' },
      { text: 'Impact: Making a tangible difference in the world', value: 'Impact-Oriented', category: 'personality' },
      { text: 'Growth: Constantly learning new things and being challenged', value: 'Growth-Minded', category: 'personality' },
    ],
  },

  // --- Technology Branch ---
  'tech-1': {
    id: 'tech-1',
    question: 'In technology, what sparks your curiosity?',
    options: [
      { text: 'How AI like ChatGPT works', value: 'AI/Machine Learning', category: 'interest', nextQuestionId: 'tech-2' },
      { text: 'How video games are made', value: 'Game Development', category: 'interest', nextQuestionId: 'tech-2' },
      { text: 'How websites are built and designed', value: 'Web Development', category: 'interest', nextQuestionId: 'tech-2' },
      { text: 'How to protect systems from hackers', value: 'Cybersecurity', category: 'interest', nextQuestionId: 'tech-2' },
    ],
  },
  'tech-2': {
    id: 'tech-2',
    question: 'If you were building an app, what role would you take?',
    options: [
      { text: 'The Coder, writing the actual features', value: 'Coding', category: 'skill' },
      { text: 'The Designer, making it look good and easy to use', value: 'UX/UI Design', category: 'skill' },
      { text: 'The Project Manager, organizing tasks and deadlines', value: 'Project Management', category: 'skill' },
      { text: 'The Tester, trying to find and break things', value: 'Quality Assurance', category: 'skill' },
    ],
  },

  // --- Creative Branch ---
  'creative-1': {
    id: 'creative-1',
    question: 'Which creative medium do you feel most drawn to?',
    options: [
      { text: 'Visuals (drawing, photography, video)', value: 'Visual Arts', category: 'interest', nextQuestionId: 'creative-2' },
      { text: 'Words (writing, storytelling, poetry)', value: 'Writing', category: 'interest', nextQuestionId: 'creative-2' },
      { text: 'Sound (music, podcasting)', value: 'Audio Arts', category: 'interest', nextQuestionId: 'creative-2' },
      { text: 'Performance (acting, dance, public speaking)', value: 'Performing Arts', category: 'interest', nextQuestionId: 'creative-2' },
    ],
  },
  'creative-2': {
    id: 'creative-2',
    question: 'When you create something, what is most important to you?',
    options: [
      { text: 'Originality and expressing a unique vision', value: 'Originality', category: 'skill' },
      { text: 'Technical skill and craftsmanship', value: 'Craftsmanship', category: 'skill' },
      { text: 'The emotional impact it has on the audience', value: 'Emotional Impact', category: 'skill' },
      { text: 'Clarity and how well it communicates a message', value: 'Clarity', category: 'skill' },
    ],
  },

  // --- Science Branch ---
  'science-1': {
    id: 'science-1',
    question: 'Which scientific question is most fascinating?',
    options: [
      { text: 'How can we cure diseases?', value: 'Medicine', category: 'interest', nextQuestionId: 'science-2' },
      { text: 'What are the fundamental laws of the universe?', value: 'Physics', category: 'interest', nextQuestionId: 'science-2' },
      { text: 'How can we protect our planet\'s ecosystems?', value: 'Environmental Science', category: 'interest', nextQuestionId: 'science-2' },
      { text: 'What is out there in deep space?', value: 'Astronomy', category: 'interest', nextQuestionId: 'science-2' },
    ],
  },
  'science-2': {
    id: 'science-2',
    question: 'In a science lab, what would you most enjoy?',
    options: [
      { text: 'Carefully conducting experiments', value: 'Experimentation', category: 'skill' },
      { text: 'Analyzing the data and finding patterns', value: 'Data Analysis', category: 'skill' },
      { text: 'Researching previous studies and literature', value: 'Research', category: 'skill' },
      { text: 'Building a model to test a hypothesis', value: 'Modeling', category: 'skill' },
    ],
  },

  // --- Business Branch ---
  'business-1': {
    id: 'business-1',
    question: 'Which business idea sounds most exciting?',
    options: [
      { text: 'Starting your own company', value: 'Entrepreneurship', category: 'interest', nextQuestionId: 'business-2' },
      { text: 'Managing a large team or company', value: 'Management', category: 'interest', nextQuestionId: 'business-2' },
      { text: 'Investing in the stock market', value: 'Finance', category: 'interest', nextQuestionId: 'business-2' },
      { text: 'Creating a clever advertising campaign', value: 'Marketing', category: 'interest', nextQuestionId: 'business-2' },
    ],
  },
  'business-2': {
    id: 'business-2',
    question: 'What is the most important skill for a business leader?',
    options: [
      { text: 'Making bold decisions and taking risks', value: 'Decision Making', category: 'skill' },
      { text: 'Negotiating and making deals', value: 'Negotiation', category: 'skill' },
      { text: 'Communicating a vision and inspiring others', value: 'Leadership', category: 'skill' },
      { text: 'Careful planning and organization', value: 'Strategic Planning', category: 'skill' },
    ],
  },

  // --- Community Branch ---
  'community-1': {
    id: 'community-1',
    question: 'How would you prefer to make a positive impact on your community?',
    options: [
      { text: 'By teaching and sharing knowledge', value: 'Education', category: 'interest', nextQuestionId: 'community-2' },
      { text: 'By helping people with their personal problems', value: 'Counseling', category: 'interest', nextQuestionId: 'community-2' },
      { text: 'By working to improve laws and public services', value: 'Public Service', category: 'interest', nextQuestionId: 'community-2' },
      { text: 'By providing healthcare and wellness support', value: 'Healthcare', category: 'interest', nextQuestionId: 'community-2' },
    ],
  },
  'community-2': {
    id: 'community-2',
    question: 'When working on a group project, what role do you naturally take?',
    options: [
      { text: 'The leader, organizing the group', value: 'Leadership', category: 'skill' },
      { text: 'The mediator, helping everyone get along', value: 'Mediation', category: 'skill' },
      { text: 'The worker, focusing on getting your part done well', value: 'Execution', category: 'skill' },
      { text: 'The planner, thinking about the steps ahead', value: 'Planning', category: 'skill' },
    ],
  },

  // --- Sports Branch ---
  'sports-1': {
    id: 'sports-1',
    question: 'What aspect of sports and fitness is most interesting to you?',
    options: [
      { text: 'The thrill of competition as an athlete', value: 'Athletic Competition', category: 'interest', nextQuestionId: 'sports-2' },
      { text: 'The strategy and tactics behind the game', value: 'Coaching/Strategy', category: 'interest', nextQuestionId: 'sports-2' },
      { text: 'The science of human performance and nutrition', value: 'Sports Science', category: 'interest', nextQuestionId: 'sports-2' },
      { text: 'The business of sports teams and leagues', value: 'Sports Management', category: 'interest', nextQuestionId: 'sports-2' },
    ],
  },
  'sports-2': {
    id: 'sports-2',
    question: 'If you were on a team, what would be your biggest contribution?',
    options: [
      { text: 'My physical talent and skill', value: 'Physical Prowess', category: 'skill' },
      { text: 'My leadership and ability to motivate others', value: 'Motivation', category: 'skill' },
      { text: 'My understanding of the game\'s strategy', value: 'Tactical Mind', category: 'skill' },
      { text: 'My ability to stay calm under pressure', value: 'Composure', category: 'skill' },
    ],
  },
};
