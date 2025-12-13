
export type QuizOption = {
  text: string;
  value: string;
  // 'domain' category will be used to trigger branching logic
  category: 'interest' | 'skill' | 'personality' | 'learningStyle' | 'domain';
};

export type QuizQuestion = {
  id: string;
  question: string;
  description?: string;
  options: QuizOption[];
  isMultiSelect?: boolean;
};

// --- Core Questions ---
// These are asked first to determine the branches.
export const coreQuestions: QuizQuestion[] = [
  {
    id: 'core_domains',
    question: 'Which of these general fields sound interesting to you?',
    description: 'Select all that apply. Your choices will shape the next set of questions.',
    isMultiSelect: true,
    options: [
      { text: 'Technology & Engineering', value: 'tech', category: 'domain' },
      { text: 'Creative Arts & Design', value: 'creative', category: 'domain' },
      { text: 'Science & Medicine', value: 'science', category: 'domain' },
      { text: 'Business & Leadership', value: 'business', category: 'domain' },
      { text: 'Community & Social Services', value: 'community', category: 'domain' },
      { text: 'Sports & Fitness', value: 'sports', category: 'domain' },
    ],
  },
  {
    id: 'core_work_style',
    question: 'How do you prefer to work?',
    options: [
      { text: 'On a team, bouncing ideas off others.', value: 'Team Collaboration', category: 'personality' },
      { text: 'Mostly alone, focusing deeply on a task.', value: 'Independent Work', category: 'personality' },
      { text: 'Leading a group and assigning tasks.', value: 'Leadership', category: 'personality' },
      { text: 'A mix of independent work and team meetings.', value: 'Hybrid Work', category: 'personality' },
    ],
  },
    {
    id: 'core_learning_style',
    question: 'How do you learn best?',
    description: 'This helps us suggest learning resources for you.',
    options: [
      { text: 'By reading books and articles.', value: 'Reading/Writing', category: 'learningStyle' },
      { text: 'By watching videos and seeing demonstrations.', value: 'Visual', category: 'learningStyle' },
      { text: 'By listening to lectures and discussions.', value: 'Auditory', category: 'learningStyle' },
      { text: 'By doing hands-on projects and experiments.', value: 'Kinesthetic', category: 'learningStyle' },
    ],
  },
   {
    id: 'core_motivation',
    question: 'What is most important to you in a career?',
    isMultiSelect: true,
    description: 'Select up to two options.',
    options: [
      { text: 'High earning potential and financial security.', value: 'Financial Security', category: 'personality' },
      { text: 'A sense of purpose and making a difference.', value: 'Purpose-Driven', category: 'personality' },
      { text: 'Opportunities for continuous learning and personal growth.', value: 'Continuous Learning', category: 'personality' },
      { text: 'A good work-life balance.', value: 'Work-Life Balance', category: 'personality' },
      { text: 'The chance to be creative and express myself.', value: 'Creativity', category: 'personality' },
    ],
  },
];

// --- Branching Questions ---
// These are added to the queue based on answers to 'core_domains'.
export const domainQuestions: Record<string, QuizQuestion[]> = {
  tech: [
    {
      id: 'tech_1',
      question: 'Which tech activity sounds most interesting?',
      options: [
        { text: 'Designing the look and feel of a website (UI/UX).', value: 'UI/UX Design', category: 'interest' },
        { text: 'Writing the code that makes an app work.', value: 'Software Development', category: 'interest' },
        { text: 'Analyzing data to find hidden trends.', value: 'Data Analysis', category: 'interest' },
        { text: 'Building and maintaining computer networks and servers.', value: 'IT Infrastructure', category: 'interest' },
        { text: 'Protecting digital systems from hackers.', value: 'Cybersecurity', category: 'interest' },
      ],
    },
    {
      id: 'tech_2',
      question: 'When you encounter a technical problem, what\'s your first instinct?',
      options: [
        { text: 'Try to fix it myself by tinkering and experimenting.', value: 'Tinkerer', category: 'personality' },
        { text: 'Search for tutorials and documentation online.', value: 'Researcher', category: 'personality' },
        { text: 'Ask someone more experienced for help.', value: 'Collaborator', category: 'personality' },
        { text: 'Break the problem down into smaller parts on paper.', value: 'Planner', category: 'personality' },
      ],
    },
  ],
  creative: [
    {
      id: 'creative_1',
      question: 'Which creative medium do you prefer?',
      options: [
        { text: 'Visuals (drawing, painting, digital art)', value: 'Visual Arts', category: 'interest' },
        { text: 'Words (writing stories, articles, or scripts)', value: 'Writing', category: 'interest' },
        { text: 'Sound (making music, podcasts, or sound effects)', value: 'Music/Audio', category: 'interest' },
        { text: 'Movement (dance, acting, performance)', value: 'Performance', category: 'interest' },
        { text: 'Video (filmmaking, animation, vlogging)', value: 'Video/Film', category: 'interest' },
      ],
    },
    {
      id: 'creative_2',
      question: 'What is the goal of your creative work?',
      options: [
        { text: 'To tell a compelling story.', value: 'Storytelling', category: 'personality' },
        { text: 'To evoke a strong emotion.', value: 'Emotional Impact', category: 'personality' },
        { text: 'To create something beautiful and aesthetic.', value: 'Aesthetics', category: 'personality' },
        { text: 'To communicate a specific message or idea clearly.', value: 'Clear Communication', category: 'personality' },
      ],
    },
  ],
  science: [
    {
      id: 'science_1',
      question: 'In science, what fascinates you most?',
      options: [
        { text: 'The human body and how to heal it.', value: 'Medicine', category: 'interest' },
        { text: 'The natural world and its ecosystems.', value: 'Environmental Science', category: 'interest' },
        { text: 'The fundamental laws of the universe (physics, chemistry).', value: 'Fundamental Science', category: 'interest' },
        { text: 'The vastness of space and celestial objects.', value: 'Astronomy', category: 'interest' },
        { text: 'The workings of the brain and behavior.', value: 'Psychology/Neuroscience', category: 'interest' },
      ],
    },
    {
      id: 'science_2',
      question: 'What kind of scientific work environment seems best?',
      options: [
        { text: 'A fast-paced hospital or clinic.', value: 'Clinical Setting', category: 'personality' },
        { text: 'A quiet, methodical research lab.', value: 'Research Lab', category: 'personality' },
        { text: 'Outdoors, doing fieldwork in nature.', value: 'Fieldwork', category: 'personality' },
        { text: 'A classroom, teaching science to others.', value: 'Education', category: 'personality' },
      ],
    },
  ],
  business: [
    {
      id: 'business_1',
      question: 'Which business activity excites you most?',
      options: [
        { text: 'Coming up with a new product idea and launching it.', value: 'Entrepreneurship', category: 'interest' },
        { text: 'Creating marketing campaigns to attract customers.', value: 'Marketing', category: 'interest' },
        { text: 'Analyzing financial data and making investment decisions.', value: 'Finance', category: 'interest' },
        { text: 'Organizing teams and projects to meet goals efficiently.', value: 'Management', category: 'interest' },
      ],
    },
     {
      id: 'business_2',
      question: 'When making a decision, what do you rely on most?',
      options: [
        { text: 'Data and logical analysis.', value: 'Data-driven', category: 'skill' },
        { text: 'My intuition and gut feeling.', value: 'Intuitive', category: 'skill' },
        { text: 'The advice and consensus of my team.', value: 'Collaborative', category: 'skill' },
        { text: 'A carefully weighed list of pros and cons.', value: 'Analytical', category: 'skill' },
      ],
    },
  ],
  community: [
    {
      id: 'community_1',
      question: 'Which form of helping others is most appealing to you?',
      options: [
        { text: 'Teaching or mentoring to help people gain skills.', value: 'Education/Mentoring', category: 'interest' },
        { text: 'Providing counseling or support during tough times.', value: 'Counseling', category: 'interest' },
        { text: 'Organizing events that bring a community together.', value: 'Community Organizing', category: 'interest' },
        { text: 'Working on laws and policies to create large-scale change.', value: 'Advocacy/Policy', category: 'interest' },
      ],
    },
    {
      id: 'community_2',
      question: 'Which skill is more valuable for community work?',
      options: [
        { text: 'Empathy: Understanding and sharing the feelings of others.', value: 'Empathy', category: 'skill' },
        { text: 'Resilience: Staying positive and persistent in the face of setbacks.', value: 'Resilience', category: 'skill' },
        { text: 'Organization: Managing resources and schedules effectively.', value: 'Organization', category: 'skill' },
        { text: 'Advocacy: Speaking up effectively for a cause or group.', value: 'Advocacy', category: 'skill' },
      ],
    },
  ],
  sports: [
    {
      id: 'sports_1',
      question: 'Beyond being a player, what role in sports interests you?',
      options: [
        { text: 'Coaching a team and developing strategy.', value: 'Coaching', category: 'interest' },
        { text: 'Helping athletes with nutrition and physical conditioning.', value: 'Sports Science', category: 'interest' },
        { text: 'Managing the business side (marketing, contracts).', value: 'Sports Management', category: 'interest' },
        { text: 'Reporting on games and telling athletes\' stories.', value: 'Sports Journalism', category: 'interest' },
      ],
    },
    {
      id: 'sports_2',
      question: 'What quality is most important for success in the sports industry?',
      options: [
        { text: 'A competitive drive to win.', value: 'Competitiveness', category: 'personality' },
        { text: 'The ability to work flawlessly as part of a team.', value: 'Teamwork', category: 'personality' },
        { text: 'Strategic thinking and long-term planning.', value: 'Strategy', category: 'personality' },
        { text: 'Resilience to bounce back from losses.', value: 'Resilience', category: 'personality' },
      ],
    },
  ],
};
