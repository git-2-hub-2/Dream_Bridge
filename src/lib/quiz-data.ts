
export type QuizOption = {
  text: string;
  value: string;
  category: 'interest' | 'skill' | 'personality' | 'learningStyle' | 'domain';
};

export type QuizQuestion = {
  id: string;
  question: string;
  description?: string;
  options: QuizOption[];
  isMultiSelect?: boolean;
};

// We will use an object to store questions for easy lookup, ensuring a total of 20 questions.
export const quizQuestions: Record<string, QuizQuestion> = {
  // --- Broad Domain Questions (First 5) ---
  'q1': {
    id: 'q1',
    question: 'Which of these general fields are you most drawn to?',
    description: 'Select your top choice to help us narrow things down.',
    options: [
      { text: 'Technology & Engineering', value: 'Technology', category: 'domain' },
      { text: 'Creative Arts & Design', value: 'Creative', category: 'domain' },
      { text: 'Science & Medicine', value: 'Science', category: 'domain' },
      { text: 'Business & Entrepreneurship', value: 'Business', category: 'domain' },
      { text: 'Community & Social Services', value: 'Community', category: 'domain' },
      { text: 'Sports & Fitness', value: 'Sports', category: 'domain' },
    ],
  },
  'q2': {
    id: 'q2',
    question: 'Which activity sounds most appealing for a career?',
    description: 'Think about what you would enjoy doing every day.',
    options: [
      { text: 'Building and creating things (software, products, structures)', value: 'Building', category: 'interest' },
      { text: 'Helping and caring for people or animals', value: 'Helping', category: 'interest' },
      { text: 'Expressing ideas through writing, art, or performance', value: 'Expressing', category: 'interest' },
      { text: 'Analyzing information and solving complex puzzles', value: 'Analyzing', category: 'interest' },
      { text: 'Leading teams and making strategic decisions', value: 'Leading', category: 'interest' },
      { text: 'Working with your hands and being physically active', value: 'Physical Activity', category: 'interest' },
    ],
  },
  'q3': {
    id: 'q3',
    question: 'Pick a school subject you find most interesting, even if it\'s challenging.',
    options: [
      { text: 'Math or Computer Science', value: 'STEM', category: 'skill' },
      { text: 'Art, Music, or Drama', value: 'Arts', category: 'skill' },
      { text: 'Biology or Chemistry', value: 'Life Sciences', category: 'skill' },
      { text: 'History or Social Studies', value: 'Humanities', category: 'skill' },
      { text: 'Business or Economics', value: 'Business', category: 'skill' },
      { text: 'Physical Education or Health', value: 'Physical Education', category: 'skill' },
    ],
  },
   'q4': {
    id: 'q4',
    question: 'What kind of impact do you want to make on the world?',
    options: [
      { text: 'Create innovative technology that changes lives.', value: 'Technological Impact', category: 'personality' },
      { text: 'Improve the health and well-being of others directly.', value: 'Healthcare Impact', category: 'personality' },
      { text: 'Inspire people emotionally or intellectually through creative work.', value: 'Artistic Impact', category: 'personality' },
      { text: 'Build a successful company that provides value and jobs.', value: 'Economic Impact', category: 'personality' },
      { text: 'Advocate for social justice and help vulnerable communities.', value: 'Social Impact', category: 'personality' },
    ],
  },
  'q5': {
    id: 'q5',
    question: 'What kind of work environment makes you feel most energized?',
    options: [
      { text: 'A busy, collaborative office with lots of team interaction.', value: 'Collaborative Office', category: 'personality' },
      { text: 'A quiet, focused space where I can concentrate, like a library or home office.', value: 'Quiet Space', category: 'personality' },
      { text: 'A creative and dynamic studio or workshop.', value: 'Creative Studio', category: 'personality' },
      { text: 'Outdoors, in nature, or on the move.', value: 'Outdoors/Active', category: 'personality' },
      { text: 'A hospital, clinic, or lab setting.', value: 'Clinical/Lab', category: 'personality' },
    ],
  },
  
  // --- Skills & Preferences (Next 15) ---
  'q6': {
    id: 'q6',
    question: 'Which of these tasks sounds most satisfying?',
    isMultiSelect: true,
    description: 'Select up to two.',
    options: [
      { text: 'Organizing a complex project into a perfect plan.', value: 'Organization', category: 'skill' },
      { text: 'Solving a single, difficult logic puzzle.', value: 'Problem-Solving', category: 'skill' },
      { text: 'Persuading a group of people to agree with your idea.', value: 'Persuasion', category: 'skill' },
      { text: 'Building something tangible with your hands.', value: 'Hands-on Building', category: 'skill' },
      { text: 'Presenting a topic to a large audience.', value: 'Public Speaking', category: 'skill' },
    ],
  },
  'q7': {
    id: 'q7',
    question: 'If you had to choose one, would you rather be...',
    options: [
      { text: 'An expert known for deep knowledge in one area?', value: 'Specialist', category: 'personality' },
      { text: 'A versatile person with good skills in many areas?', value: 'Generalist', category: 'personality' },
    ],
  },
  'q8': {
    id: 'q8',
    question: 'Which of these tech activities sounds most interesting?',
    options: [
      { text: 'Designing the look and feel of a website (UI/UX).', value: 'UI/UX Design', category: 'interest' },
      { text: 'Writing the code that makes an app work.', value: 'Software Development', category: 'interest' },
      { text: 'Analyzing data to find hidden trends.', value: 'Data Analysis', category: 'interest' },
      { text: 'Protecting digital systems from hackers.', value: 'Cybersecurity', category: 'interest' },
    ],
  },
  'q9': {
    id: 'q9',
    question: 'Which creative role would you prefer?',
    options: [
      { text: 'A writer creating stories or articles.', value: 'Writing', category: 'interest' },
      { text: 'A visual artist creating paintings or digital art.', value: 'Visual Arts', category: 'interest' },
      { text: 'A musician composing or performing music.', value: 'Music', category: 'interest' },
      { text: 'A filmmaker directing a movie or video.', value: 'Filmmaking', category: 'interest' },
    ],
  },
  'q10': {
    id: 'q10',
    question: 'In the field of science, what question fascinates you most?',
    options: [
      { text: 'How can we cure diseases and improve human health?', value: 'Medicine', category: 'interest' },
      { text: 'What are the fundamental laws of the universe?', value: 'Physics', category: 'interest' },
      { text: 'How can we protect our planet\'s ecosystems?', value: 'Environmental Science', category: 'interest' },
      { text: 'What is out there in deep space?', value: 'Astronomy', category: 'interest' },
    ],
  },
  'q11': {
    id: 'q11',
    question: 'How do you prefer to work?',
    options: [
      { text: 'On a team, bouncing ideas off others.', value: 'Team Collaboration', category: 'personality' },
      { text: 'Mostly alone, focusing deeply on a task.', value: 'Independent Work', category: 'personality' },
      { text: 'Leading a group and assigning tasks.', value: 'Leadership', category: 'personality' },
      { text: 'A mix of independent work and team meetings.', value: 'Hybrid Work', category: 'personality' },
    ],
  },
  'q12': {
    id: 'q12',
    question: 'What is your approach to a major new project?',
    options: [
      { text: 'Plan everything meticulously before starting.', value: 'Planner', category: 'personality' },
      { text: 'Dive in and figure it out as I go.', value: 'Doer', category: 'personality' },
      { text: 'Research all possibilities and best practices first.', value: 'Researcher', category: 'personality' },
      { text: 'Brainstorm wild and unconventional ideas.', value: 'Innovator', category: 'personality' },
    ],
  },
  'q13': {
    id: 'q13',
    question: 'Which of these business-related tasks appeals to you most?',
    options: [
      { text: 'Creating marketing campaigns to attract customers.', value: 'Marketing', category: 'interest' },
      { text: 'Managing budgets and making financial investments.', value: 'Finance', category: 'interest' },
      { text: 'Developing a long-term strategy for a company.', value: 'Strategy', category: 'interest' },
      { text: 'Hiring, training, and managing a great team.', value: 'Human Resources', category: 'interest' },
    ],
  },
  'q14': {
    id: 'q14',
    question: 'When thinking about community work, what motivates you?',
    options: [
      { text: 'Teaching or mentoring others to help them grow.', value: 'Education', category: 'interest' },
      { text: 'Organizing events that bring people together.', value: 'Event Management', category: 'interest' },
      { text: 'Providing direct support or counseling to those in need.', value: 'Counseling', category: 'interest' },
      { text: 'Working on public policy and advocating for change.', value: 'Advocacy', category: 'interest' },
    ],
  },
  'q15': {
    id: 'q15',
    question: 'In the world of sports, which off-field role sounds best?',
    options: [
      { text: 'Coaching a team and developing players.', value: 'Coaching', category: 'interest' },
      { text: 'Analyzing game statistics to improve team performance.', value: 'Sports Analytics', category: 'interest' },
      { text: 'Helping athletes with nutrition and physical conditioning.', value: 'Sports Science', category: 'interest' },
      { text: 'Managing the business side of a sports team (contracts, marketing).', value: 'Sports Management', category: 'interest' },
    ],
  },
  'q16': {
    id: 'q16',
    question: 'What role do you naturally play in a group?',
    options: [
      { text: 'The Leader: I organize the group and keep us on track.', value: 'Leadership', category: 'skill' },
      { text: 'The Idea Person: I come up with creative solutions.', value: 'Creativity', category: 'skill' },
      { text: 'The Peacemaker: I make sure everyone is heard and gets along.', value: 'Communication', category: 'skill' },
      { text: 'The Doer: I focus on getting the work done efficiently.', value: 'Execution', category: 'skill' },
    ],
  },
  'q17': {
    id: 'q17',
    question: 'How do you feel about rules and instructions?',
    options: [
      { text: 'I like having clear rules to follow.', value: 'Structured', category: 'personality' },
      { text: 'I see rules as guidelines, but prefer flexibility.', value: 'Flexible', category: 'personality' },
      { text: 'I enjoy finding creative ways to bend or break the rules.', value: 'Rule-Bender', category: 'personality' },
      { text: 'I prefer to create my own rules and systems.', value: 'System-Builder', category: 'personality' },
    ],
  },
  'q18': {
    id: 'q18',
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
  'q19': {
    id: 'q19',
    question: 'Which of these skills would you most like to become an expert in?',
    isMultiSelect: true,
    description: 'Select up to two.',
    options: [
      { text: 'Coding & Software Development', value: 'Coding', category: 'skill' },
      { text: 'Data Analysis & Statistics', value: 'Data Analysis', category: 'skill' },
      { text: 'Graphic Design & Illustration', value: 'Graphic Design', category: 'skill' },
      { text: 'Financial Management & Investing', value: 'Finance', category: 'skill' },
      { text: 'Public Speaking & Persuasion', value: 'Public Speaking', category: 'skill' },
    ],
  },
  'q20': {
    id: 'q20',
    question: 'How do you learn best?',
    description: 'This helps us suggest learning resources for you.',
    options: [
      { text: 'By reading books and articles.', value: 'Reading/Writing', category: 'learningStyle' },
      { text: 'By watching videos and seeing demonstrations.', value: 'Visual', category: 'learningStyle' },
      { text: 'By listening to lectures and discussions.', value: 'Auditory', category: 'learningStyle' },
      { text: 'By doing hands-on projects and experiments.', value: 'Kinesthetic', category: 'learningStyle' },
    ],
  },
};
