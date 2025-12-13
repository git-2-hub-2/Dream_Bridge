
export type QuizOption = {
  text: string;
  value: string;
  category: 'interest' | 'skill' | 'personality' | 'learningStyle';
};

export type QuizQuestion = {
  id: string;
  question: string;
  description?: string;
  options: QuizOption[];
  isMultiSelect?: boolean;
};

// A new linear array of 20 questions
export const quizQuestions: QuizQuestion[] = [
  // --- Broad Interests (4 Questions) ---
  {
    id: 'q1-activities',
    question: 'Which of these activities sounds most appealing for a weekend project?',
    isMultiSelect: true,
    options: [
      { text: 'Building a simple website or app', value: 'Coding', category: 'interest' },
      { text: 'Writing a short story or creating a piece of digital art', value: 'Creative Arts', category: 'interest' },
      { text: 'Doing a science experiment from a kit', value: 'Experimenting', category: 'interest' },
      { text: 'Creating a budget for a fictional small business', value: 'Business Planning', category: 'interest' },
      { text: 'Organizing a small charity drive in your neighborhood', value: 'Community Organizing', category: 'interest' },
      { text: 'Training for a local 5k run or sports competition', value: 'Sports', category: 'interest' },
    ],
  },
  {
    id: 'q2-school-subjects',
    question: 'Which school subjects do you find most engaging?',
    description: 'Select up to three.',
    isMultiSelect: true,
    options: [
      { text: 'Math or Computer Science', value: 'STEM', category: 'interest' },
      { text: 'Art, Music, or Literature', value: 'Arts', category: 'interest' },
      { text: 'Biology or Chemistry', value: 'Life Sciences', category: 'interest' },
      { text: 'Economics or Business Studies', value: 'Business', category: 'interest' },
      { text: 'History or Social Studies', value: 'Social Sciences', category: 'interest' },
      { text: 'Physical Education', value: 'Physical Education', category: 'interest' },
    ],
  },
  {
    id: 'q3-problem-type',
    question: 'What kind of problem would you rather solve?',
    options: [
      { text: 'A technical bug in a piece of software.', value: 'Technical Problem-Solving', category: 'skill' },
      { text: 'How to visually communicate a complex idea.', value: 'Visual Communication', category: 'skill' },
      { text: 'A riddle that requires logical deduction.', value: 'Logical Reasoning', category: 'skill' },
      { text: 'How to motivate a team to achieve a goal.', value: 'Leadership', category: 'skill' },
    ],
  },
  {
    id: 'q4-work-environment',
    question: 'Which work environment sounds best to you?',
    options: [
      { text: 'A quiet, focused space where you can work alone.', value: 'Independent Work', category: 'personality' },
      { text: 'A collaborative, open office with lots of team interaction.', value: 'Team Collaboration', category: 'personality' },
      { text: 'Outdoors or in a non-traditional setting (lab, field, gym).', value: 'Active Environment', category: 'personality' },
      { text: 'A dynamic, fast-paced environment like a startup or newsroom.', value: 'Fast-Paced', category: 'personality' },
    ],
  },
  // --- Domain Specific Questions (2 questions per domain = 12 Qs) ---
  // Technology
  {
    id: 'q5-tech-interest',
    question: 'In technology, what sparks your curiosity?',
    options: [
      { text: 'How AI like ChatGPT works', value: 'AI/Machine Learning', category: 'interest' },
      { text: 'How video games are made', value: 'Game Development', category: 'interest' },
      { text: 'How websites are built and designed', value: 'Web Development', category: 'interest' },
      { text: 'How to protect systems from hackers', value: 'Cybersecurity', category: 'interest' },
    ],
  },
  {
    id: 'q6-tech-skill',
    question: 'If you were building an app, what role would you take?',
    options: [
      { text: 'The Coder, writing the actual features', value: 'Coding', category: 'skill' },
      { text: 'The Designer, making it look good and easy to use', value: 'UX/UI Design', category: 'skill' },
      { text: 'The Project Manager, organizing tasks and deadlines', value: 'Project Management', category: 'skill' },
      { text: 'The Tester, trying to find and break things', value: 'Quality Assurance', category: 'skill' },
    ],
  },
  // Creative
  {
    id: 'q7-creative-interest',
    question: 'Which creative medium do you feel most drawn to?',
    options: [
      { text: 'Visuals (drawing, photography, video)', value: 'Visual Arts', category: 'interest' },
      { text: 'Words (writing, storytelling, poetry)', value: 'Writing', category: 'interest' },
      { text: 'Sound (music, podcasting)', value: 'Audio Arts', category: 'interest' },
      { text: 'Performance (acting, dance, public speaking)', value: 'Performing Arts', category: 'interest' },
    ],
  },
  {
    id: 'q8-creative-skill',
    question: 'When you create something, what is most important to you?',
    options: [
      { text: 'Originality and expressing a unique vision', value: 'Originality', category: 'skill' },
      { text: 'Technical skill and craftsmanship', value: 'Craftsmanship', category: 'skill' },
      { text: 'The emotional impact it has on the audience', value: 'Emotional Impact', category: 'skill' },
      { text: 'Clarity and how well it communicates a message', value: 'Clarity', category: 'skill' },
    ],
  },
  // Science
  {
    id: 'q9-science-interest',
    question: 'Which scientific question is most fascinating?',
    options: [
      { text: 'How can we cure diseases?', value: 'Medicine', category: 'interest' },
      { text: 'What are the fundamental laws of the universe?', value: 'Physics', category: 'interest' },
      { text: 'How can we protect our planet\'s ecosystems?', value: 'Environmental Science', category:semprebuono 'interest' },
      { text: 'What is out there in deep space?', value: 'Astronomy', category: 'interest' },
    ],
  },
  {
    id: 'q10-science-skill',
    question: 'In a science lab, what would you most enjoy?',
    options: [
      { text: 'Carefully conducting experiments', value: 'Experimentation', category: 'skill' },
      { text: 'Analyzing the data and finding patterns', value: 'Data Analysis', category: 'skill' },
      { text: 'Researching previous studies and literature', value: 'Research', category: 'skill' },
      { text: 'Building a model to test a hypothesis', value: 'Modeling', category: 'skill' },
    ],
  },
  // Business
  {
    id: 'q11-business-interest',
    question: 'Which business idea sounds most exciting?',
    options: [
      { text: 'Starting your own company', value: 'Entrepreneurship', category: 'interest' },
      { text: 'Managing a large team or company', value: 'Management', category: 'interest' },
      { text: 'Investing in the stock market', value: 'Finance', category: 'interest' },
      { text: 'Creating a clever advertising campaign', value: 'Marketing', category: 'interest' },
    ],
  },
  {
    id: 'q12-business-skill',
    question: 'What is the most important skill for a business leader?',
    options: [
      { text: 'Making bold decisions and taking risks', value: 'Decision Making', category: 'skill' },
      { text: 'Negotiating and making deals', value: 'Negotiation', category: 'skill' },
      { text: 'Communicating a vision and inspiring others', value: 'Leadership', category: 'skill' },
      { text: 'Careful planning and organization', value: 'Strategic Planning', category: 'skill' },
    ],
  },
  // Community / Government
  {
    id: 'q13-community-interest',
    question: 'How would you prefer to make a positive impact on your community?',
    options: [
      { text: 'By teaching and sharing knowledge', value: 'Education', category: 'interest' },
      { text: 'By helping people with their personal problems', value: 'Counseling', category: 'interest' },
      { text: 'By working to improve laws and public services', value: 'Public Service', category: 'interest' },
      { text: 'By providing healthcare and wellness support', value: 'Healthcare', category: 'interest' },
    ],
  },
  {
    id: 'q14-community-skill',
    question: 'When working on a group project, what role do you naturally take?',
    options: [
      { text: 'The leader, organizing the group', value: 'Leadership', category: 'skill' },
      { text: 'The mediator, helping everyone get along', value: 'Mediation', category: 'skill' },
      { text: 'The worker, focusing on getting your part done well', value: 'Execution', category: 'skill' },
      { text: 'The planner, thinking about the steps ahead', value: 'Planning', category: 'skill' },
    ],
  },
  // Sports/Fitness
  {
    id: 'q15-sports-interest',
    question: 'What aspect of sports and fitness is most interesting to you?',
    options: [
      { text: 'The thrill of competition as an athlete', value: 'Athletic Competition', category: 'interest' },
      { text: 'The strategy and tactics behind the game', value: 'Coaching/Strategy', category: 'interest' },
      { text: 'The science of human performance and nutrition', value: 'Sports Science', category: 'interest' },
      { text: 'The business of sports teams and leagues', value: 'Sports Management', category: 'interest' },
    ],
  },
  {
    id: 'q16-sports-skill',
    question: 'If you were on a team, what would be your biggest contribution?',
    options: [
      { text: 'My physical talent and skill', value: 'Physical Prowess', category: 'skill' },
      { text: 'My leadership and ability to motivate others', value: 'Motivation', category: 'skill' },
      { text: 'My understanding of the game\'s strategy', value: 'Tactical Mind', category: 'skill' },
      { text: 'My ability to stay calm under pressure', value: 'Composure', category: 'skill' },
    ],
  },
  // --- Personality and Work Style (4 Questions) ---
  {
    id: 'q17-personality-1',
    question: 'Are you more of...',
    options: [
      { text: 'An Analyst, who focuses on data and logic', value: 'Analytical', category: 'personality' },
      { text: 'A Diplomat, who focuses on people and harmony', value: 'Empathetic', category: 'personality' },
      { text: 'An Explorer, who loves trying new things', value: 'Adventurous', category: 'personality' },
      { text: 'A Sentinel, who values order and security', value: 'Organized', category: 'personality' },
    ],
  },
  {
    id: 'q18-personality-2',
    question: 'When faced with a big project, you...',
    options: [
      { text: 'Like to plan everything out in detail before starting', value: 'Planner', category: 'personality' },
      { text: 'Prefer to jump in and figure things out as you go', value: 'Improviser', category: 'personality' },
      { text: 'Get energized by the deadline and do your best work under pressure', value: 'Pressure-Driven', category: 'personality' },
      { text: 'Collaborate with others to divide the work', value: 'Collaborator', category:personality' },
    ],
  },
  {
    id: 'q19-learning-style',
    question: 'How do you learn best?',
    options: [
      { text: 'By watching videos or seeing diagrams (Visual)', value: 'Visual', category: 'learningStyle' },
      { text: 'By listening to lectures or podcasts (Auditory)', value: 'Auditory', category: 'learningStyle' },
      { text: 'By doing it yourself with hands-on projects (Kinesthetic)', value: 'Kinesthetic', category: 'learningStyle' },
      { text: 'By reading books and articles (Reading/Writing)', value: 'Reading/Writing', category: 'learningStyle' },
    ],
  },
  {
    id: 'q20-final-trait',
    question: 'Finally, which trait is most important to you in a future career?',
    options: [
      { text: 'Creativity: The ability to innovate and create new things', value: 'Creative', category: 'personality' },
      { text: 'Stability: Having a secure and predictable job', value: 'Stability-Seeking', category: 'personality' },
      { text: 'Impact: Making a tangible difference in the world', value: 'Impact-Oriented', category: 'personality' },
      { text: 'Growth: Constantly learning new things and being challenged', value: 'Growth-Minded', category: 'personality' },
    ],
  },
];
