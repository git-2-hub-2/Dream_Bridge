
export type QuizOption = {
  text: string;
  value: string;
  category: 'interest' | 'skill' | 'personality' | 'learningStyle';
  nextQuestionId?: string; // Points to the next question
};

export type QuizQuestion = {
  id: string;
  question: string;
  description?: string;
  options: QuizOption[];
  isMultiSelect?: boolean; // Note: Multi-select makes direct branching complex. Use primarily for gathering traits.
};

// Main branching structure for the quiz.
// Each key is a question ID.
export const quizQuestions: Record<string, QuizQuestion> = {
  // --- STARTING POINT ---
  start: {
    id: 'start',
    question: 'Which of these broad areas sparks your curiosity the most?',
    description: 'Your answer here will guide the first major branch of your journey.',
    options: [
      { text: 'Building things & solving puzzles (Tech/Engineering)', value: 'Technology', category: 'interest', nextQuestionId: 'tech_1' },
      { text: 'Creating art, music, or stories (Creative Arts)', value: 'Creative', category: 'interest', nextQuestionId: 'creative_1' },
      { text: 'Understanding the natural world (Science/Medicine)', value: 'Science', category: 'interest', nextQuestionId: 'science_1' },
      { text: 'Leading teams & making deals (Business/Leadership)', value: 'Business', category: 'interest', nextQuestionId: 'business_1' },
      { text: 'Helping people & improving society (Community/Social)', value: 'Community', category: 'interest', nextQuestionId: 'community_1' },
      { text: 'Physical activity & performance (Sports/Fitness)', value: 'Sports', category: 'interest', nextQuestionId: 'sports_1' },
    ],
  },
  
  // --- BRANCH 1: TECHNOLOGY ---
  tech_1: {
    id: 'tech_1',
    question: 'Within tech, what excites you more?',
    options: [
      { text: 'Writing code and building software.', value: 'Software', category: 'interest', nextQuestionId: 'tech_2_software' },
      { text: 'Working with physical hardware and electronics.', value: 'Hardware', category: 'interest', nextQuestionId: 'tech_2_hardware' },
    ],
  },
  tech_2_software: {
    id: 'tech_2_software',
    question: 'What kind of software project sounds coolest?',
    options: [
      { text: 'Creating a fun mobile game.', value: 'Game Development', category: 'interest', nextQuestionId: 'tech_3_gamedev' },
      { text: 'Building an AI that can learn.', value: 'AI/ML', category: 'interest', nextQuestionId: 'tech_3_ai' },
      { text: 'Designing a beautiful and easy-to-use website.', value: 'Web Development', category: 'interest', nextQuestionId: 'tech_3_webdev' },
    ],
  },
  tech_3_gamedev: {
    id: 'tech_3_gamedev',
    question: 'In game development, would you rather be the...',
    options: [
        { text: 'Programmer, writing the game\'s logic.', value: 'Game Programmer', category: 'skill', nextQuestionId: 'personality_1' },
        { text: 'Artist, creating the characters and worlds.', value: 'Game Artist', category: 'skill', nextQuestionId: 'personality_1' },
    ]
  },
  tech_3_ai: {
    id: 'tech_3_ai',
    question: 'What application of AI interests you most?',
    options: [
        { text: 'Using data to make predictions.', value: 'Data Science', category: 'skill', nextQuestionId: 'personality_1' },
        { text: 'Building intelligent robots.', value: 'Robotics', category: 'skill', nextQuestionId: 'personality_1' },
    ]
  },
  tech_3_webdev: {
    id: 'tech_3_webdev',
    question: 'For a website, what\'s more important to you?',
    options: [
        { text: 'How it looks and feels (Front-End).', value: 'Front-End', category: 'skill', nextQuestionId: 'personality_1' },
        { text: 'How it works behind the scenes (Back-End).', value: 'Back-End', category: 'skill', nextQuestionId: 'personality_1' },
    ]
  },
  tech_2_hardware: {
    id: 'tech_2_hardware',
    question: 'In hardware, what sounds more interesting?',
    options: [
      { text: 'Designing the next generation of computer chips.', value: 'Processor Design', category: 'interest', nextQuestionId: 'tech_3_chips' },
      { text: 'Building and programming robots.', value: 'Robotics', category: 'interest', nextQuestionId: 'tech_3_robotics' },
    ],
  },
   tech_3_chips: {
    id: 'tech_3_chips',
    question: 'Would you prefer working on...',
    options: [
        { text: 'The intricate design of circuits.', value: 'Circuit Design', category: 'skill', nextQuestionId: 'personality_1' },
        { text: 'The overall architecture of the system.', value: 'System Architecture', category: 'skill', nextQuestionId: 'personality_1' },
    ]
  },
   tech_3_robotics: {
    id: 'tech_3_robotics',
    question: 'What kind of robot would you build?',
    options: [
        { text: 'One that helps with manufacturing.', value: 'Industrial Robotics', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'One that can explore other planets.', value: 'Aerospace Robotics', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },

  // --- BRANCH 2: CREATIVE ARTS ---
  creative_1: {
    id: 'creative_1',
    question: 'How do you prefer to express your creativity?',
    options: [
      { text: 'Visually (drawing, painting, design).', value: 'Visual', category: 'interest', nextQuestionId: 'creative_2_visual' },
      { text: 'Through words (writing, storytelling).', value: 'Written', category: 'interest', nextQuestionId: 'creative_2_written' },
      { text: 'Through performance (music, acting).', value: 'Performance', category: 'interest', nextQuestionId: 'creative_2_performance' },
    ],
  },
   creative_2_visual: {
    id: 'creative_2_visual',
    question: 'What kind of visual art do you prefer?',
    options: [
        { text: 'Digital art and animation.', value: 'Digital Art', category: 'interest', nextQuestionId: 'creative_3_digital' },
        { text: 'Traditional art like painting or sculpture.', value: 'Traditional Art', category: 'interest', nextQuestionId: 'creative_3_traditional' },
    ]
  },
   creative_3_digital: {
    id: 'creative_3_digital',
    question: 'In digital art, would you rather...',
    options: [
        { text: 'Design user interfaces for apps.', value: 'UI/UX Design', category: 'skill', nextQuestionId: 'personality_1' },
        { text: 'Create characters for animated movies.', value: 'Character Animation', category: 'skill', nextQuestionId: 'personality_1' },
    ]
  },
    creative_3_traditional: {
    id: 'creative_3_traditional',
    question: 'With traditional art, would you prefer...',
    options: [
        { text: 'Working on your own pieces for a gallery.', value: 'Fine Artist', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Teaching art to others.', value: 'Art Teacher', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
   creative_2_written: {
    id: 'creative_2_written',
    question: 'What kind of writing do you enjoy most?',
    options: [
        { text: 'Creating fictional worlds and characters.', value: 'Fiction Writing', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Reporting on real events and facts.', value: 'Journalism', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
  creative_2_performance: {
    id: 'creative_2_performance',
    question: 'In performance, are you more drawn to...',
    options: [
        { text: 'Music (playing an instrument, singing).', value: 'Music', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Acting (stage or screen).', value: 'Acting', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },

  // --- BRANCH 3: SCIENCE ---
  science_1: {
    id: 'science_1',
    question: 'Which scientific field fascinates you most?',
    options: [
      { text: 'The human body and medicine.', value: 'Biology', category: 'interest', nextQuestionId: 'science_2_biology' },
      { text: 'The planet, stars, and the universe.', value: 'Physical Sciences', category: 'interest', nextQuestionId: 'science_2_physical' },
    ],
  },
  science_2_biology: {
    id: 'science_2_biology',
    question: 'In medicine, are you more interested in...',
    options: [
        { text: 'Directly treating patients.', value: 'Clinical Care', category: 'interest', nextQuestionId: 'science_3_clinical' },
        { text: 'Doing research to find new cures.', value: 'Medical Research', category: 'interest', nextQuestionId: 'science_3_research' },
    ]
  },
   science_3_clinical: {
    id: 'science_3_clinical',
    question: 'Would you rather be...',
    options: [
        { text: 'A doctor diagnosing illnesses.', value: 'Doctor', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'A nurse providing ongoing care.', value: 'Nurse', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
  science_3_research: {
    id: 'science_3_research',
    question: 'Would you prefer researching...',
    options: [
        { text: 'How genes affect our health.', value: 'Genetics', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'How new medicines can be developed.', value: 'Pharmacology', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
  science_2_physical: {
    id: 'science_2_physical',
    question: 'What scale interests you more?',
    options: [
        { text: 'Our planet and its environment.', value: 'Earth Science', category: 'interest', nextQuestionId: 'science_3_earth' },
        { text: 'The vastness of space.', value: 'Space Science', category: 'interest', nextQuestionId: 'science_3_space' },
    ]
  },
  science_3_earth: {
    id: 'science_3_earth',
    question: 'In Earth science, would you rather...',
    options: [
        { text: 'Study oceans and marine life.', value: 'Oceanography', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Study weather and climate.', value: 'Meteorology', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
   science_3_space: {
    id: 'science_3_space',
    question: 'In space, would you rather...',
    options: [
        { text: 'Study distant stars and galaxies (Astrophysics).', value: 'Astrophysics', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Design rockets and spacecraft (Aerospace).', value: 'Aerospace Engineering', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },

  // --- BRANCH 4: BUSINESS ---
  business_1: {
    id: 'business_1',
    question: 'What part of business seems most interesting?',
    options: [
      { text: 'Coming up with a new idea and starting a company.', value: 'Entrepreneurship', category: 'interest', nextQuestionId: 'business_2_entrepreneur' },
      { text: 'Managing money and investments.', value: 'Finance', category: 'interest', nextQuestionId: 'business_2_finance' },
      { text: 'Persuading people to buy a product.', value: 'Marketing', category: 'interest', nextQuestionId: 'business_2_marketing' },
    ],
  },
  business_2_entrepreneur: {
    id: 'business_2_entrepreneur',
    question: 'As an entrepreneur, what would be your focus?',
    options: [
        { text: 'Developing an innovative tech product.', value: 'Tech Startup', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Building a brand that people love.', value: 'Brand Building', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
  business_2_finance: {
    id: 'business_2_finance',
    question: 'In finance, are you more interested in...',
    options: [
        { text: 'Helping individuals manage their money.', value: 'Personal Finance', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Analyzing the stock market.', value: 'Investment Banking', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
  business_2_marketing: {
    id: 'business_2_marketing',
    question: 'What kind of marketing would you do?',
    options: [
        { text: 'Creating viral social media campaigns.', value: 'Social Media Marketing', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Using data to understand customer behavior.', value: 'Data-Driven Marketing', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },

  // --- BRANCH 5: COMMUNITY ---
  community_1: {
    id: 'community_1',
    question: 'How would you like to help your community?',
    options: [
      { text: 'By teaching and sharing knowledge.', value: 'Education', category: 'interest', nextQuestionId: 'community_2_education' },
      { text: 'By caring for people\'s health and well-being.', value: 'Healthcare', category: 'interest', nextQuestionId: 'community_2_healthcare' },
      { text: 'By working to improve laws and society.', value: 'Public Service', category: 'interest', nextQuestionId: 'community_2_publicservice' },
    ],
  },
  community_2_education: {
    id: 'community_2_education',
    question: 'Who would you prefer to teach?',
    options: [
        { text: 'Young children in elementary school.', value: 'Early Education', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Teenagers in high school.', value: 'Secondary Education', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
  community_2_healthcare: {
    id: 'community_2_healthcare',
    question: 'In a non-doctor/nurse role, would you rather...',
    options: [
        { text: 'Help people with their mental health.', value: 'Therapist/Counselor', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Help people improve their diet.', value: 'Nutritionist', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
   community_2_publicservice: {
    id: 'community_2_publicservice',
    question: 'In public service, would you rather...',
    options: [
        { text: 'Work for a non-profit organization on a cause you love.', value: 'Non-Profit Work', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Work in government to create better policies.', value: 'Government/Policy', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },

  // --- BRANCH 6: SPORTS ---
  sports_1: {
    id: 'sports_1',
    question: 'What role in the world of sports excites you most?',
    options: [
      { text: 'Being on the field as an athlete.', value: 'Athlete', category: 'interest', nextQuestionId: 'sports_2_athlete' },
      { text: 'Developing strategy as a coach.', value: 'Coaching', category: 'interest', nextQuestionId: 'sports_2_coach' },
      { text: 'The business and management side of a team.', value: 'Sports Management', category: 'interest', nextQuestionId: 'sports_2_management' },
    ],
  },
  sports_2_athlete: {
    id: 'sports_2_athlete',
    question: 'As an athlete, what is more important to you?',
    options: [
        { text: 'Individual performance and breaking records.', value: 'Individual Sport', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Team success and collaboration.', value: 'Team Sport', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
  sports_2_coach: {
    id: 'sports_2_coach',
    question: 'As a coach, would you rather...',
    options: [
        { text: 'Develop young talent in a school team.', value: 'Youth Coaching', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Compete at the highest professional level.', value: 'Professional Coaching', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },
  sports_2_management: {
    id: 'sports_2_management',
    question: 'In sports management, would you prefer...',
    options: [
        { text: 'Working as an agent for players.', value: 'Sports Agent', category: 'interest', nextQuestionId: 'personality_1' },
        { text: 'Marketing the team to fans.', value: 'Sports Marketing', category: 'interest', nextQuestionId: 'personality_1' },
    ]
  },

  // --- PERSONALITY & WORK STYLE (Shared Questions) ---
  // These can be chained after the main branches conclude.
  // The 'nextQuestionId' will chain them together.
  personality_1: {
    id: 'personality_1',
    question: 'When you work on a project, do you prefer to work alone or with a team?',
    options: [
      { text: 'Alone, I focus better by myself.', value: 'Independent', category: 'personality', nextQuestionId: 'personality_2' },
      { text: 'With a team, I love collaborating.', value: 'Collaborative', category: 'personality', nextQuestionId: 'personality_2' },
      { text: 'A little bit of both.', value: 'Flexible', category: 'personality', nextQuestionId: 'personality_2' },
    ],
  },
  personality_2: {
    id: 'personality_2',
    question: 'Which work environment sounds best to you?',
    options: [
      { text: 'A predictable and structured office.', value: 'Structured', category: 'personality', nextQuestionId: 'personality_3' },
      { text: 'A fast-paced, dynamic, and ever-changing environment.', value: 'Dynamic', category: 'personality', nextQuestionId: 'personality_3' },
      { text: 'Working outdoors or in the field.', value: 'Outdoors', category: 'personality', nextQuestionId: 'personality_3' },
      { text: 'Working from home or remotely.', value: 'Remote', category: 'personality', nextQuestionId: 'personality_3' },
    ],
  },
  personality_3: {
    id: 'personality_3',
    question: 'When making a decision, are you more likely to...',
    options: [
      { text: 'Trust your gut and intuition.', value: 'Intuitive', category: 'personality', nextQuestionId: 'skills_1' },
      { text: 'Rely on data and logical analysis.', value: 'Analytical', category: 'personality', nextQuestionId: 'skills_1' },
    ],
  },
  
  // --- SKILLS & LEARNING STYLE (Shared Questions) ---
  skills_1: {
    id: 'skills_1',
    question: 'Are you more of a big-picture thinker or detail-oriented?',
    options: [
      { text: 'Big-picture, I focus on the overall vision.', value: 'Big-Picture Thinker', category: 'skill', nextQuestionId: 'skills_2' },
      { text: 'Detail-oriented, I focus on getting the small things right.', value: 'Detail-Oriented', category: 'skill', nextQuestionId: 'skills_2' },
    ],
  },
  skills_2: {
    id: 'skills_2',
    question: 'How do you prefer to learn new things?',
    options: [
      { text: 'By reading books and articles.', value: 'Reading/Writing', category: 'learningStyle', nextQuestionId: 'final_1' },
      { text: 'Through videos, charts, and diagrams.', value: 'Visual', category: 'learningStyle', nextQuestionId: 'final_1' },
      { text: 'By listening to lectures or podcasts.', value: 'Auditory', category: 'learningStyle', nextQuestionId: 'final_1' },
      { text: 'By doing it myself (hands-on).', value: 'Kinesthetic', category: 'learningStyle', nextQuestionId: 'final_1' },
    ],
  },
  
  // --- FINAL QUESTION (End of all branches) ---
  final_1: {
    id: 'final_1',
    question: 'Finally, what is most important to you in a future career?',
    options: [
      { text: 'Making a positive impact on the world.', value: 'Impact-driven', category: 'personality' },
      { text: 'Financial success and stability.', value: 'Financial-driven', category: 'personality' },
      { text: 'Solving complex and challenging problems.', value: 'Challenge-driven', category: 'personality' },
      { text: 'Expressing my creativity.', value: 'Creativity-driven', category: 'personality' },
      // The last question has no nextQuestionId
    ],
  },
};
