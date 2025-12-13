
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
  // --- Work Style & Personality (4 Questions) ---
  'q1': {
    id: 'q1',
    question: 'How do you prefer to work?',
    options: [
      { text: 'Mostly alone, focusing deeply on a task.', value: 'Independent Work', category: 'personality' },
      { text: 'In a collaborative team, bouncing ideas off others.', value: 'Team Collaboration', category: 'personality' },
      { text: 'A mix of both, with time for individual work and team meetings.', value: 'Hybrid Work', category: 'personality' },
      { text: 'Leading a group and delegating tasks.', value: 'Leadership', category: 'personality' },
    ],
  },
  'q2': {
    id: 'q2',
    question: 'How do you learn best?',
    options: [
      { text: 'By watching videos or seeing diagrams (Visual)', value: 'Visual', category: 'learningStyle' },
      { text: 'By listening to lectures or podcasts (Auditory)', value: 'Auditory', category: 'learningStyle' },
      { text: 'By doing it yourself with hands-on projects (Kinesthetic)', value: 'Kinesthetic', category: 'learningStyle' },
      { text: 'By reading books and articles (Reading/Writing)', value: 'Reading/Writing', category: 'learningStyle' },
    ],
  },
  'q3': {
    id: 'q3',
    question: 'When facing a big project, what is your first instinct?',
    options: [
      { text: 'Break it down into a detailed, step-by-step plan.', value: 'Planner', category: 'personality' },
      { text: 'Jump in and start experimenting immediately.', value: 'Doer', category: 'personality' },
      { text: 'Research past examples and best practices.', value: 'Researcher', category: 'personality' },
      { text: 'Brainstorm creative and unconventional ideas.', value: 'Innovator', category: 'personality' },
    ],
  },
   'q4': {
    id: 'q4',
    question: 'What is most important to you in a future career?',
    description: 'Select up to two options.',
    isMultiSelect: true,
    options: [
      { text: 'Creativity and Self-Expression', value: 'Creative', category: 'personality' },
      { text: 'Helping Others & Making an Impact', value: 'Impact-Oriented', category: 'personality' },
      { text: 'Financial Stability & Security', value: 'Stability-Seeking', category: 'personality' },
      { text: 'Solving Complex Problems', value: 'Problem-Solver', category: 'personality' },
      { text: 'Continuous Learning & Growth', value: 'Growth-Minded', category: 'personality' },
      { text: 'Leading and Inspiring People', value: 'Leadership', category: 'personality' },
    ],
  },

  // --- Domain Interests (16 Questions, mixed) ---

  // Tech & Science
  'q5': {
    id: 'q5',
    question: 'Which of these tech topics sounds most interesting?',
    options: [
      { text: 'Building a mobile app', value: 'App Development', category: 'interest' },
      { text: 'Designing a video game', value: 'Game Development', category: 'interest' },
      { text: 'Training an AI model', value: 'AI/Machine Learning', category: 'interest' },
      { text: 'Protecting a network from hackers', value: 'Cybersecurity', category: 'interest' },
    ],
  },
   'q6': {
    id: 'q6',
    question: 'Which scientific subject excites you the most?',
    options: [
      { text: 'Understanding the human body and diseases.', value: 'Medicine', category: 'interest' },
      { text: 'Exploring the fundamental laws of the universe.', value: 'Physics', category: 'interest' },
      { text: 'Studying ecosystems and environmental impact.', value: 'Environmental Science', category: 'interest' },
      { text: 'Investigating how living organisms work.', value: 'Biology', category: 'interest' },
    ],
  },
   'q7': {
    id: 'q7',
    question: 'If you had to build a robot, what would it do?',
    options: [
      { text: 'Perform delicate surgery', value: 'Medical Robotics', category: 'interest' },
      { text: 'Explore Mars', value: 'Space Exploration', category: 'interest' },
      { text: 'Help around the house', value: 'Automation', category: 'interest' },
      { text: 'Compete in a robot battle', value: 'Competitive Robotics', category: 'interest' },
    ],
  },
  'q8': {
    id: 'q8',
    question: 'You are given a large set of data. What do you do?',
    options: [
        { text: 'Look for trends to predict the future', value: 'Data Science', category: 'skill' },
        { text: 'Create charts and graphs to explain it to others', value: 'Data Visualization', category: 'skill' },
        { text: 'Build a system to process the data more efficiently', value: 'Data Engineering', category: 'skill' },
        { text: 'Check the data for errors and inconsistencies', value: 'Data Analysis', category: 'skill' },
    ],
  },

  // Creative & Business
  'q9': {
    id: 'q9',
    question: 'Which creative project would you choose?',
    options: [
      { text: 'Write and direct a short film', value: 'Filmmaking', category: 'interest' },
      { text: 'Design the cover for a new bestselling book', value: 'Graphic Design', category: 'interest' },
      { text: 'Compose the soundtrack for a video game', value: 'Music Composition', category: 'interest' },
      { text: 'Create a viral social media campaign', value: 'Digital Marketing', category: 'interest' },
    ],
  },
  'q10': {
    id: 'q10',
    question: 'You have an idea for a new product. What is your first step?',
    options: [
        { text: 'Build a prototype myself', value: 'Entrepreneurship', category: 'interest' },
        { text: 'Create a business plan and find investors', value: 'Finance', category: 'interest' },
        { text: 'Design a marketing campaign to create buzz', value: 'Marketing', category: 'interest' },
        { text: 'Assemble a team to help me build it', value: 'Management', category: 'interest' },
    ],
  },
  'q11': {
    id: 'q11',
    question: 'Which task sounds most appealing?',
    description: 'Select up to two options.',
    isMultiSelect: true,
    options: [
      { text: 'Crafting a persuasive argument in a debate.', value: 'Persuasion', category: 'skill' },
      { text: 'Carefully editing a document for errors.', value: 'Attention to Detail', category: 'skill' },
      { text: 'Designing an eye-catching poster.', value: 'Visual Design', category: 'skill' },
      { text: 'Writing a fictional story.', value: 'Creative Writing', category: 'skill' },
      { text: 'Calculating a budget for an event.', value: 'Budgeting', category: 'skill' },
    ],
  },
   'q12': {
    id: 'q12',
    question: 'What is your go-to skill in a negotiation?',
    options: [
      { text: 'Finding a win-win compromise', value: 'Negotiation', category: 'skill' },
      { text: 'Persuading others with a strong argument', value: 'Persuasion', category: 'skill' },
      { text: 'Using data and logic to prove my point', value: 'Analytical Reasoning', category: 'skill' },
      { text: 'Building a friendly relationship first', value: 'Communication', category: 'skill' },
    ],
  },

  // Community & Sports
  'q13': {
    id: 'q13',
    question: 'How would you prefer to help your community?',
    options: [
      { text: 'Teach a skill to young students', value: 'Education', category: 'interest' },
      { text: 'Organize a local charity event', value: 'Event Management', category: 'interest' },
      { text: 'Provide counseling or support to those in need', value: 'Counseling', category: 'interest' },
      { text: 'Work on a campaign for a local politician', value: 'Public Service', category: 'interest' },
    ],
  },
  'q14': {
    id: 'q14',
    question: 'Which school subject are you strongest in?',
    options: [
      { text: 'Math or Physics', value: 'STEM', category: 'skill' },
      { text: 'English or History', value: 'Humanities', category: 'skill' },
      { text: 'Art or Music', value: 'Arts', category: 'skill' },
      { text: 'Biology or Chemistry', value: 'Life Sciences', category: 'skill' },
      { text: 'Physical Education or Health', value: 'Physical Education', category: 'skill' },
    ],
  },
   'q15': {
    id: 'q15',
    question: 'What part of professional sports interests you most, off the field?',
    options: [
      { text: 'The business deals and player contracts', value: 'Sports Management', category: 'interest' },
      { text: 'The science of player training and nutrition', value: 'Sports Science', category: 'interest' },
      { text: 'Reporting on games and interviewing players', value: 'Sports Journalism', category: 'interest' },
      { text: 'Helping athletes recover from injuries', value: 'Physical Therapy', category: 'interest' },
    ],
  },
   'q16': {
    id: 'q16',
    question: 'What quality is most important for a teacher or mentor?',
    options: [
      { text: 'Patience and understanding', value: 'Empathy', category: 'skill' },
      { text: 'Expert knowledge of their subject', value: 'Expertise', category: 'skill' },
      { text: 'The ability to make learning fun', value: 'Engagement', category: 'skill' },
      { text: 'Being able to inspire and motivate', value: 'Inspiration', category: 'skill' },
    ],
  },
  
  // Mixed Skills & Interests
  'q17': {
    id: 'q17',
    question: 'Which activity would you find most fulfilling?',
    isMultiSelect: true,
    options: [
      { text: 'Organizing a messy room or complicated spreadsheet', value: 'Organization', category: 'skill' },
      { text: 'Speaking in front of a large audience', value: 'Public Speaking', category: 'skill' },
      { text: 'Building furniture from a kit', value: 'Hands-on Building', category: 'skill' },
      { text: 'Solving a difficult riddle or puzzle', value: 'Logical Reasoning', category: 'skill' },
    ],
  },
  'q18': {
    id: 'q18',
    question: 'What kind of environment makes you feel most energized?',
    options: [
      { text: 'A fast-paced, competitive setting', value: 'Competitive', category: 'personality' },
      { text: 'A quiet and focused library or office', value: 'Structured', category: 'personality' },
      { text: 'A creative and chaotic art studio', value: 'Creative Chaos', category: 'personality' },
      { text: 'Outdoors and in nature', value: 'Outdoors', category: 'personality' },
    ],
  },
  'q19': {
    id: 'q19',
    question: 'Which of these skills would you most like to learn?',
    isMultiSelect: true,
    options: [
      { text: 'Coding in Python or JavaScript', value: 'Coding', category: 'skill' },
      { text: 'Digital illustration or photo editing', value: 'Digital Art', category: 'skill' },
      { text: 'Financial modeling and investing', value: 'Finance', category: 'skill' },
      { text: 'Public speaking and debate', value: 'Public Speaking', category: 'skill' },
      { text: 'A new language', value: 'Languages', category: 'skill' },
    ],
  },
  'q20': {
    id: 'q20',
    question: 'What kind of impact do you want to make?',
    options: [
      { text: 'Invent something new that changes the world.', value: 'Innovation', category: 'personality' },
      { text: 'Help people one-on-one with their problems.', value: 'Helping Others', category: 'personality' },
      { text: 'Create art or media that moves people emotionally.', value: 'Artistic Impact', category: 'personality' },
      { text: 'Build a successful company and create jobs.', value: 'Economic Impact', category: 'personality' },
    ],
  },
};

    

    