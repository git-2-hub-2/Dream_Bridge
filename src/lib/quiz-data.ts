
export type QuizOption = {
  text: string;
  nextQuestion?: string; // The key of the next question to jump to
  value: string; // The value to be stored for this answer
};

export type QuizQuestion = {
  id: string; // Unique identifier for the question (e.g., 'interests', 'tech-sub')
  question: string;
  description?: string;
  options: QuizOption[];
  isMultiSelect?: boolean; // To allow checkbox behavior
};

export type QuizData = {
  [key: string]: QuizQuestion;
};

export const quizQuestions: QuizData = {
  // --- STARTING POINT ---
  start: {
    id: 'start',
    question: 'What kind of activities do you enjoy the most?',
    description: 'Choose the area that sparks your curiosity the most. This will help us tailor the next set of questions.',
    options: [
      { text: 'Technology & Building Things', nextQuestion: 'tech-interest', value: 'Technology' },
      { text: 'Creative & Artistic Expression', nextQuestion: 'creative-interest', value: 'Creative' },
      { text: 'Science & Discovery', nextQuestion: 'science-interest', value: 'Science' },
      { text: 'Business & Leadership', nextQuestion: 'business-interest', value: 'Business' },
      { text: 'Helping People & Community', nextQuestion: 'community-interest', value: 'Community' },
      { text: 'Sports & Fitness', nextQuestion: 'sports-interest', value: 'Sports' },
    ],
  },
  
  // --- TECHNOLOGY BRANCH ---
  'tech-interest': {
    id: 'tech-interest',
    question: 'Within technology, what excites you?',
    description: 'Select all that apply.',
    isMultiSelect: true,
    options: [
      { text: 'Writing code and building software', nextQuestion: 'tech-focus', value: 'Software Development' },
      { text: 'Designing beautiful and easy-to-use websites/apps', nextQuestion: 'tech-focus', value: 'UX/UI Design' },
      { text: 'Analyzing data to find patterns and insights', nextQuestion: 'tech-focus', value: 'Data Science' },
      { text: 'Building physical things with electronics or robots', nextQuestion: 'tech-focus', value: 'Robotics/Hardware' },
      { text: 'Managing tech projects and teams', nextQuestion: 'tech-focus', value: 'Project Management' },
    ],
  },
  'tech-focus': {
    id: 'tech-focus',
    question: 'When solving a technical problem, what is your approach?',
    options: [
        { text: 'Dive deep into the code to find the root cause', nextQuestion: 'tech-skill', value: 'Debugging' },
        { text: 'Think about the overall system architecture', nextQuestion: 'tech-skill', value: 'Systems Thinking' },
        { text: 'Focus on the end-user experience', nextQuestion: 'tech-skill', value: 'User-Centric' },
        { text: 'Experiment with new tools and technologies', nextQuestion: 'tech-skill', value: 'Experimental' },
    ],
  },
  'tech-skill': {
    id: 'tech-skill',
    question: 'What kind of tech skill would you like to learn most?',
    isMultiSelect: true,
    options: [
        { text: 'Artificial Intelligence (AI)', nextQuestion: 'learning-style', value: 'AI' },
        { text: 'Cybersecurity', nextQuestion: 'learning-style', value: 'Cybersecurity' },
        { text: 'Mobile App Development', nextQuestion: 'learning-style', value: 'Mobile Development' },
        { text: 'Game Development', nextQuestion: 'learning-style', value: 'Game Development' },
        { text: 'Cloud Computing', nextQuestion: 'learning-style', value: 'Cloud Computing' },
    ],
  },

  // --- CREATIVE BRANCH ---
  'creative-interest': {
    id: 'creative-interest',
    question: 'What form of creative expression do you prefer?',
    description: 'Select all that apply.',
    isMultiSelect: true,
    options: [
      { text: 'Visual Arts (drawing, painting, digital art)', nextQuestion: 'creative-focus', value: 'Visual Arts' },
      { text: 'Writing (stories, poems, articles)', nextQuestion: 'creative-focus', value: 'Writing' },
      { text: 'Music (playing an instrument, singing, composing)', nextQuestion: 'creative-focus', value: 'Music' },
      { text: 'Performance (acting, dancing)', nextQuestion: 'creative-focus', value: 'Performance' },
      { text: 'Design (fashion, interior, graphic)', nextQuestion: 'creative-focus', value: 'Design' },
    ],
  },
  'creative-focus': {
      id: 'creative-focus',
      question: 'When you have a creative idea, what do you do first?',
      options: [
          { text: 'Start sketching or creating immediately', nextQuestion: 'creative-skill', value: 'Action-oriented' },
          { text: 'Research and gather inspiration', nextQuestion: 'creative-skill', value: 'Research-oriented' },
          { text: 'Plan out the entire project from start to finish', nextQuestion: 'creative-skill', value: 'Planning-oriented' },
          { text: 'Collaborate with others to brainstorm', nextQuestion: 'creative-skill', value: 'Collaboration-oriented' },
      ],
  },
  'creative-skill': {
      id: 'creative-skill',
      question: 'Which creative tool would you most like to master?',
      isMultiSelect: true,
      options: [
          { text: 'Adobe Photoshop / Illustrator', nextQuestion: 'learning-style', value: 'Adobe Suite' },
          { text: 'A musical instrument', nextQuestion: 'learning-style', value: 'Musical Instrument' },
          { text: 'A video editing software (e.g., Final Cut, Premiere)', nextQuestion: 'learning-style', value: 'Video Editing' },
          { text: 'A 3D modeling software (e.g., Blender)', nextQuestion: 'learning-style', value: '3D Modeling' },
          { text: 'A writing or screenwriting software', nextQuestion: 'learning-style', value: 'Writing Software' },
      ],
  },
  
  // --- SCIENCE BRANCH ---
  'science-interest': {
      id: 'science-interest',
      question: 'Which area of science fascinates you the most?',
      isMultiSelect: true,
      options: [
          { text: 'Biology and the natural world', nextQuestion: 'science-focus', value: 'Biology' },
          { text: 'Chemistry and how substances interact', nextQuestion: 'science-focus', value: 'Chemistry' },
          { text: 'Physics and the laws of the universe', nextQuestion: 'science-focus', value: 'Physics' },
          { text: 'Space and astronomy', nextQuestion: 'science-focus', value: 'Astronomy' },
          { text: 'Environmental science and sustainability', nextQuestion: 'science-focus', value: 'Environmental Science' },
      ],
  },
  'science-focus': {
      id: 'science-focus',
      question: 'What part of the scientific process do you enjoy most?',
      options: [
          { text: 'Coming up with a hypothesis or a question', nextQuestion: 'science-skill', value: 'Hypothesizing' },
          { text: 'Conducting experiments and collecting data', nextQuestion: 'science-skill', value: 'Experimenting' },
          { text: 'Analyzing data and drawing conclusions', nextQuestion: 'science-skill', value: 'Analyzing' },
          { text: 'Communicating findings to others', nextQuestion: 'science-skill', value: 'Communicating Science' },
      ],
  },
  'science-skill': {
      id: 'science-skill',
      question: 'What scientific skill is most interesting to you?',
      isMultiSelect: true,
      options: [
          { text: 'Genetic Engineering', nextQuestion: 'learning-style', value: 'Genetic Engineering' },
          { text: 'Field Research', nextQuestion: 'learning-style', value: 'Field Research' },
          { text: 'Laboratory Work', nextQuestion: 'learning-style', value: 'Lab Work' },
          { text: 'Mathematical Modeling', nextQuestion: 'learning-style', value: 'Modeling' },
          { text: 'Data Visualization', nextQuestion: 'learning-style', value: 'Data Visualization' },
      ],
  },

  // --- BUSINESS BRANCH ---
  'business-interest': {
    id: 'business-interest',
    question: 'In the world of business, what catches your attention?',
    isMultiSelect: true,
    options: [
        { text: 'Starting a new company from scratch', nextQuestion: 'business-focus', value: 'Entrepreneurship' },
        { text: 'Managing money and investments', nextQuestion: 'business-focus', value: 'Finance' },
        { text: 'Creating ads and promoting products', nextQuestion: 'business-focus', value: 'Marketing' },
        { text: 'Leading teams and organizing projects', nextQuestion: 'business-focus', value: 'Management' },
        { text: 'Analyzing market trends and strategy', nextQuestion: 'business-focus', value: 'Strategy' },
    ],
  },
  'business-focus': {
      id: 'business-focus',
      question: 'If you were leading a project, what would be your priority?',
      options: [
          { text: 'Ensuring the project is profitable', nextQuestion: 'business-skill', value: 'Profitability' },
          { text: 'Building a strong and happy team', nextQuestion: 'business-skill', value: 'Team Building' },
          { text: 'Creating an innovative and unique product', nextQuestion: 'business-skill', value: 'Innovation' },
          { text: 'Making sure the customer is satisfied', nextQuestion: 'business-skill', value: 'Customer Satisfaction' },
      ],
  },
  'business-skill': {
      id: 'business-skill',
      question: 'Which business-related skill are you most eager to develop?',
      isMultiSelect: true,
      options: [
          { text: 'Public Speaking and Presenting', nextQuestion: 'learning-style', value: 'Public Speaking' },
          { text: 'Negotiation and Deal-Making', nextQuestion: 'learning-style', value: 'Negotiation' },
          { text: 'Financial Literacy', nextQuestion: 'learning-style', value: 'Financial Literacy' },
          { text: 'Digital Marketing', nextQuestion: 'learning-style', value: 'Digital Marketing' },
          { text: 'Leadership', nextQuestion: 'learning-style', value: 'Leadership' },
      ],
  },

  // --- COMMUNITY BRANCH ---
  'community-interest': {
    id: 'community-interest',
    question: 'When it comes to helping others, what are you drawn to?',
    isMultiSelect: true,
    options: [
        { text: 'Teaching or mentoring others', nextQuestion: 'community-focus', value: 'Education' },
        { text: 'Healthcare and wellness', nextQuestion: 'community-focus', value: 'Healthcare' },
        { text: 'Advocating for social or environmental causes', nextQuestion: 'community-focus', value: 'Advocacy' },
        { text: 'Working in government or public service', nextQuestion: 'community-focus', value: 'Public Service' },
        { text: 'Organizing community events or groups', nextQuestion: 'community-focus', value: 'Community Organizing' },
    ],
  },
  'community-focus': {
      id: 'community-focus',
      question: 'What is the most important aspect of a healthy community for you?',
      options: [
          { text: 'Good schools and access to education', nextQuestion: 'community-skill', value: 'Education Access' },
          { text: 'Safety and fair laws', nextQuestion: 'community-skill', value: 'Justice/Safety' },
          { text: 'A clean and sustainable environment', nextQuestion: 'community-skill', value: 'Sustainability' },
          { text: 'Strong social support systems', nextQuestion: 'community-skill', value: 'Social Support' },
      ],
  },
  'community-skill': {
      id: 'community-skill',
      question: 'Which skill for making a social impact would you like to build?',
      isMultiSelect: true,
      options: [
          { text: 'Counseling or therapy techniques', nextQuestion: 'learning-style', value: 'Counseling' },
          { text: 'Policy making and analysis', nextQuestion: 'learning-style', value: 'Policy Analysis' },
          { text: 'Fundraising for a cause', nextQuestion: 'learning-style', value: 'Fundraising' },
          { text: 'Volunteering and hands-on help', nextQuestion: 'learning-style', value: 'Volunteering' },
          { text: 'Public health awareness', nextQuestion: 'learning-style', value: 'Public Health' },
      ],
  },

  // --- SPORTS & FITNESS BRANCH ---
  'sports-interest': {
    id: 'sports-interest',
    question: 'What about sports and fitness excites you the most?',
    isMultiSelect: true,
    options: [
        { text: 'Playing sports and competing', nextQuestion: 'sports-focus', value: 'Competition' },
        { text: 'Coaching and strategy', nextQuestion: 'sports-focus', value: 'Coaching' },
        { text: 'The science of performance and health', nextQuestion: 'sports-focus', value: 'Sports Science' },
        { text: 'The business side of sports (management, marketing)', nextQuestion: 'sports-focus', value: 'Sports Management' },
        { text: 'Reporting on and analyzing games (journalism)', nextQuestion: 'sports-focus', value: 'Sports Journalism' },
    ],
  },
  'sports-focus': {
      id: 'sports-focus',
      question: 'What role do you see yourself in?',
      options: [
          { text: 'On the field, as a player or coach', nextQuestion: 'sports-skill', value: 'On-Field' },
          { text: 'Behind the scenes, supporting the team', nextQuestion: 'sports-skill', value: 'Behind the Scenes' },
          { text: 'In the office, managing the organization', nextQuestion: 'sports-skill', value: 'Management' },
          { text: 'In the lab, studying performance', nextQuestion: 'sports-skill', value: 'Research' },
      ],
  },
  'sports-skill': {
      id: 'sports-skill',
      question: 'Which specific skill in this area would you like to develop?',
      isMultiSelect: true,
      options: [
          { text: 'Physical Training and Conditioning', nextQuestion: 'learning-style', value: 'Training' },
          { text: 'Sports Psychology', nextQuestion: 'learning-style', value: 'Psychology' },
          { text: 'Data Analytics for sports', nextQuestion: 'learning-style', value: 'Sports Analytics' },
          { text: 'Sports Medicine / Physical Therapy', nextQuestion: 'learning-style', value: 'Sports Medicine' },
          { text: 'Team Leadership and Motivation', nextQuestion: 'learning-style', value: 'Leadership' },
      ],
  },


  // --- SHARED ENDING QUESTIONS ---
  'learning-style': {
    id: 'learning-style',
    question: "What's your preferred way of learning?",
    options: [
      { text: 'Visual (seeing charts, diagrams, videos)', nextQuestion: 'personality', value: 'Visual' },
      { text: 'Auditory (listening to lectures, discussions)', nextQuestion: 'personality', value: 'Auditory' },
      { text: 'Reading/Writing (reading texts, taking notes)', nextQuestion: 'personality', value: 'Reading/Writing' },
      { text: 'Kinesthetic (hands-on projects, interactive exercises)', nextQuestion: 'personality', value: 'Kinesthetic' },
    ],
  },
  'personality': {
    id: 'personality',
    question: 'Which of these best describes you?',
    description: 'Select up to 3 traits that resonate with you.',
    isMultiSelect: true,
    options: [
      { text: 'Creative & Imaginative', value: 'Creative', nextQuestion: 'final-summary' },
      { text: 'Analytical & Logical', value: 'Analytical', nextQuestion: 'final-summary' },
      { text: 'Organized & Detail-Oriented', value: 'Organized', nextQuestion: 'final-summary' },
      { text: 'Sociable & Outgoing', value: 'Sociable', nextQuestion: 'final-summary' },
      { text: 'Empathetic & Caring', value: 'Empathetic', nextQuestion: 'final-summary' },
      { text: 'Adventurous & Risk-Taking', value: 'Adventurous', nextQuestion: 'final-summary' },
    ],
  },
  // Dummy question to signify the end
  'final-summary': {
      id: 'final-summary',
      question: 'Thank you! We are generating your roadmap.',
      options: [],
  }
};

    