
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
  isMultiSelect?: boolean;
};

// Main branching structure for the quiz.
// Each path is designed to have exactly 20 questions.
// Path: 1 (core) -> 1 (branch-specific) -> 13 (deep-dive) -> 5 (shared) = 20 questions
export const quizQuestions: Record<string, QuizQuestion> = {
  // --- CORE QUESTION (Question 1) ---
  q1: {
    id: 'q1',
    question: 'Which of these broad areas sparks your curiosity the most?',
    description: 'This will help us understand your primary area of interest.',
    options: [
      { text: 'Building things & solving puzzles (Tech/Engineering)', value: 'Technology', category: 'interest', nextQuestionId: 'tech_q2' },
      { text: 'Creating art, music, or stories (Creative Arts)', value: 'Creative', category: 'interest', nextQuestionId: 'creative_q2' },
      { text: 'Understanding the natural world (Science/Medicine)', value: 'Science', category: 'interest', nextQuestionId: 'science_q2' },
      { text: 'Leading teams & running projects (Business/Leadership)', value: 'Business', category: 'interest', nextQuestionId: 'business_q2' },
      { text: 'Helping people & improving society (Social Impact)', value: 'Community', category: 'interest', nextQuestionId: 'community_q2' },
      { text: 'Physical activity & performance (Sports/Fitness)', value: 'Sports', category: 'interest', nextQuestionId: 'sports_q2' },
    ],
  },

  // --- TECHNOLOGY BRANCH (Questions 2-15) ---
  tech_q2: {
    id: 'tech_q2',
    question: 'In tech, do you prefer working with software or hardware?',
    options: [
      { text: 'Code and applications (Software)', value: 'Software', category: 'interest', nextQuestionId: 'tech_q3' },
      { text: 'Physical components and devices (Hardware)', value: 'Hardware', category: 'interest', nextQuestionId: 'tech_q3' },
    ],
  },
  tech_q3: { id: 'tech_q3', question: 'Would you rather build a mobile app or a website?', options: [{ text: 'Mobile App', value: 'Mobile Dev', category: 'interest', nextQuestionId: 'tech_q4' }, { text: 'Website', value: 'Web Dev', category: 'interest', nextQuestionId: 'tech_q4' }] },
  tech_q4: { id: 'tech_q4', question: 'Are you more interested in the user interface (front-end) or the server logic (back-end)?', options: [{ text: 'Front-end', value: 'Front-end', category: 'interest', nextQuestionId: 'tech_q5' }, { text: 'Back-end', value: 'Back-end', category: 'interest', nextQuestionId: 'tech_q5' }] },
  tech_q5: { id: 'tech_q5', question: 'Does the idea of securing systems from hackers sound exciting?', options: [{ text: 'Yes, I want to be a digital defender.', value: 'Cybersecurity', category: 'interest', nextQuestionId: 'tech_q6' }, { text: 'No, I prefer building features.', value: 'Feature Development', category: 'interest', nextQuestionId: 'tech_q6' }] },
  tech_q6: { id: 'tech_q6', question: 'What about analyzing large amounts of data to find patterns?', options: [{ text: 'Fascinating!', value: 'Data Science', category: 'interest', nextQuestionId: 'tech_q7' }, { text: 'Not really my thing.', value: 'Not Data', category: 'interest', nextQuestionId: 'tech_q7' }] },
  tech_q7: { id: 'tech_q7', question: 'Would you enjoy designing and managing computer networks?', options: [{ text: 'Yes, connecting the world.', value: 'Networking', category: 'interest', nextQuestionId: 'tech_q8' }, { text: 'No, I prefer other areas.', value: 'Not Networking', category: 'interest', nextQuestionId: 'tech_q8' }] },
  tech_q8: { id: 'tech_q8', question: 'Are you interested in how AI and Machine Learning models work?', options: [{ text: 'Yes, very much so.', value: 'AI/ML', category: 'interest', nextQuestionId: 'tech_q9' }, { text: 'It\'s a bit too abstract for me.', value: 'Not AI/ML', category: 'interest', nextQuestionId: 'tech_q9' }] },
  tech_q9: { id: 'tech_q9', question: 'How do you feel about designing the "brains" of a robot?', options: [{ text: 'Sounds like a dream job!', value: 'Robotics', category: 'interest', nextQuestionId: 'tech_q10' }, { text: 'I\'d rather work on software for people.', value: 'Not Robotics', category: 'interest', nextQuestionId: 'tech_q10' }] },
  tech_q10: { id: 'tech_q10', question: 'Would you be interested in creating video games?', options: [{ text: 'Yes, I love gaming!', value: 'Game Development', category: 'interest', nextQuestionId: 'tech_q11' }, { text: 'No, I prefer other applications.', value: 'Not Gaming', category: 'interest', nextQuestionId: 'tech_q11' }] },
  tech_q11: { id: 'tech_q11', question: 'Does designing the physical chips that power computers interest you?', options: [{ text: 'Yes, that\'s fascinating.', value: 'Chip Design', category: 'interest', nextQuestionId: 'tech_q12' }, { text: 'No, I\'m more into software.', value: 'Not Chip Design', category: 'interest', nextQuestionId: 'tech_q12' }] },
  tech_q12: { id: 'tech_q12', question: 'What about building and managing cloud infrastructure?', options: [{ text: 'Yes, the backbone of the internet!', value: 'Cloud Computing', category: 'interest', nextQuestionId: 'tech_q13' }, { text: 'No, I prefer to be closer to the user.', value: 'Not Cloud', category: 'interest', nextQuestionId: 'tech_q13' }] },
  tech_q13: { id: 'tech_q13', question: 'Are you interested in the intersection of technology and business strategy?', options: [{ text: 'Yes, I want to lead tech projects.', value: 'Tech Management', category: 'interest', nextQuestionId: 'tech_q14' }, { text: 'I prefer to be a hands-on builder.', value: 'Not Management', category: 'interest', nextQuestionId: 'tech_q14' }] },
  tech_q14: { id: 'tech_q14', question: 'Does creating technology for embedded systems (like in cars or smart homes) seem interesting?', options: [{ text: 'Yes, I like making smart devices.', value: 'Embedded Systems', category: 'interest', nextQuestionId: 'tech_q15' }, { text: 'No, I prefer more general-purpose software.', value: 'Not Embedded', category: 'interest', nextQuestionId: 'tech_q15' }] },
  tech_q15: { id: 'tech_q15', question: 'Do you enjoy troubleshooting and solving technical problems for people?', options: [{ text: 'Yes, I love helping others with tech.', value: 'IT Support', category: 'interest', nextQuestionId: 'shared_q16' }, { text: 'I\'d rather focus on creating new things.', value: 'Not Support', category: 'interest', nextQuestionId: 'shared_q16' }] },


  // --- CREATIVE BRANCH (Questions 2-15) ---
  creative_q2: {
    id: 'creative_q2',
    question: 'How do you prefer to express your creativity?',
    options: [
      { text: 'Visually (drawing, design, film)', value: 'Visual Arts', category: 'interest', nextQuestionId: 'creative_q3' },
      { text: 'Through words (writing, storytelling)', value: 'Writing', category: 'interest', nextQuestionId: 'creative_q3' },
      { text: 'Through performance (music, acting)', value: 'Performing Arts', category: 'interest', nextQuestionId: 'creative_q3' },
    ],
  },
  creative_q3: { id: 'creative_q3', question: 'Do you prefer digital tools (like a tablet) or traditional tools (like paint and paper)?', options: [{ text: 'Digital Tools', value: 'Digital Art', category: 'interest', nextQuestionId: 'creative_q4' }, { text: 'Traditional Tools', value: 'Traditional Art', category: 'interest', nextQuestionId: 'creative_q4' }] },
  creative_q4: { id: 'creative_q4', question: 'Are you more drawn to creating for commercial purposes (ads, logos) or for personal expression?', options: [{ text: 'Commercial Projects', value: 'Graphic Design', category: 'interest', nextQuestionId: 'creative_q5' }, { text: 'Personal Expression', value: 'Fine Arts', category: 'interest', nextQuestionId: 'creative_q5' }] },
  creative_q5: { id: 'creative_q5', question: 'Does the idea of designing clothes and accessories excite you?', options: [{ text: 'Yes, I love style!', value: 'Fashion Design', category: 'interest', nextQuestionId: 'creative_q6' }, { text: 'Not really.', value: 'Not Fashion', category: 'interest', nextQuestionId: 'creative_q6' }] },
  creative_q6: { id: 'creative_q6', question: 'What about designing physical spaces, like rooms or buildings?', options: [{ text: 'Yes, I love creating environments.', value: 'Interior Design/Architecture', category: 'interest', nextQuestionId: 'creative_q7' }, { text: 'No, I prefer other forms of art.', value: 'Not Architecture', category: 'interest', nextQuestionId: 'creative_q7' }] },
  creative_q7: { id: 'creative_q7', question: 'Are you interested in creating animated movies or visual effects?', options: [{ text: 'Yes, I want to bring stories to life!', value: 'Animation/VFX', category: 'interest', nextQuestionId: 'creative_q8' }, { text: 'No, I prefer static art.', value: 'Not Animation', category: 'interest', nextQuestionId: 'creative_q8' }] },
  creative_q8: { id: 'creative_q8', question: 'Would you enjoy writing fiction (novels, scripts) or non-fiction (articles, journalism)?', options: [{ text: 'Fiction', value: 'Creative Writing', category: 'interest', nextQuestionId: 'creative_q9' }, { text: 'Non-Fiction', value: 'Journalism', category: 'interest', nextQuestionId: 'creative_q9' }] },
  creative_q9: { id: 'creative_q9', question: 'How do you feel about playing a musical instrument or singing?', options: [{ text: 'I love to perform!', value: 'Musician', category: 'interest', nextQuestionId: 'creative_q10' }, { text: 'I prefer to listen.', value: 'Not Musician', category: 'interest', nextQuestionId: 'creative_q10' }] },
  creative_q10: { id: 'creative_q10', question: 'Would you be interested in the technical side of music, like sound engineering or producing?', options: [{ text: 'Yes, I love the technology behind music.', value: 'Music Production', category: 'interest', nextQuestionId: 'creative_q11' }, { text: 'No, I prefer the performance side.', value: 'Not Production', category: 'interest', nextQuestionId: 'creative_q11' }] },
  creative_q11: { id: 'creative_q11', question: 'Does acting on stage or in front of a camera appeal to you?', options: [{ text: 'Yes, I love being in the spotlight.', value: 'Acting', category: 'interest', nextQuestionId: 'creative_q12' }, { text: 'No, I\'m more of a behind-the-scenes person.', value: 'Not Acting', category: 'interest', nextQuestionId: 'creative_q12' }] },
  creative_q12: { id: 'creative_q12', question: 'What about directing or managing a creative project?', options: [{ text: 'I\'d love to be in charge of the vision.', value: 'Directing/Producing', category: 'interest', nextQuestionId: 'creative_q13' }, { text: 'I prefer to be a contributor.', value: 'Not Directing', category: 'interest', nextQuestionId: 'creative_q13' }] },
  creative_q13: { id: 'creative_q13', question: 'Are you interested in creating user-friendly and beautiful app interfaces (UX/UI)?', options: [{ text: 'Yes, I want to design digital experiences.', value: 'UX/UI Design', category: 'interest', nextQuestionId: 'creative_q14' }, { text: 'No, I prefer non-digital art forms.', value: 'Not UX/UI', category: 'interest', nextQuestionId: 'creative_q14' }] },
  creative_q14: { id: 'creative_q14', question: 'Does photography as a form of storytelling interest you?', options: [{ text: 'Yes, I love capturing moments.', value: 'Photography', category: 'interest', nextQuestionId: 'creative_q15' }, { text: 'Not as a career.', value: 'Not Photography', category: 'interest', nextQuestionId: 'creative_q15' }] },
  creative_q15: { id: 'creative_q15', question: 'Would you enjoy curating art for a museum or gallery?', options: [{ text: 'Yes, I love art history and presentation.', value: 'Curation', category: 'interest', nextQuestionId: 'shared_q16' }, { text: 'No, I\'d rather create the art.', value: 'Not Curation', category: 'interest', nextQuestionId: 'shared_q16' }] },

  // --- SCIENCE BRANCH (Questions 2-15) ---
  science_q2: {
    id: 'science_q2',
    question: 'Which scientific field fascinates you more?',
    options: [
      { text: 'The human body and medicine (Life Sciences)', value: 'Life Science', category: 'interest', nextQuestionId: 'science_q3' },
      { text: 'Space, energy, and the earth (Physical Sciences)', value: 'Physical Science', category: 'interest', nextQuestionId: 'science_q3' },
    ],
  },
  science_q3: { id: 'science_q3', question: 'Would you rather work in a lab, in a hospital, or out in nature?', options: [{ text: 'Lab', value: 'Lab Work', category: 'interest', nextQuestionId: 'science_q4' }, { text: 'Hospital', value: 'Clinical Work', category: 'interest', nextQuestionId: 'science_q4' }, { text: 'Nature', value: 'Field Work', category: 'interest', nextQuestionId: 'science_q4' }] },
  science_q4: { id: 'science_q4', question: 'Are you more interested in studying animals, plants, or microscopic organisms?', options: [{ text: 'Animals (Zoology)', value: 'Zoology', category: 'interest', nextQuestionId: 'science_q5' }, { text: 'Plants (Botany)', value: 'Botany', category: 'interest', nextQuestionId: 'science_q5' }, { text: 'Microscopic life (Microbiology)', value: 'Microbiology', category: 'interest', nextQuestionId: 'science_q5' }] },
  science_q5: { id: 'science_q5', question: 'Does the idea of treating patients and diagnosing illnesses appeal to you?', options: [{ text: 'Yes, I want to be a doctor/nurse.', value: 'Medicine', category: 'interest', nextQuestionId: 'science_q6' }, { text: 'No, I prefer research.', value: 'Not Clinical', category: 'interest', nextQuestionId: 'science_q6' }] },
  science_q6: { id: 'science_q6', question: 'What about studying the chemistry of life, like DNA and proteins?', options: [{ text: 'Fascinating!', value: 'Biochemistry', category: 'interest', nextQuestionId: 'science_q7' }, { text: 'A bit too small-scale for me.', value: 'Not Biochemistry', category: 'interest', nextQuestionId: 'science_q7' }] },
  science_q7: { id: 'science_q7', question: 'Are you interested in the study of the stars, planets, and galaxies?', options: [{ text: 'Yes, I\'m a stargazer.', value: 'Astronomy', category: 'interest', nextQuestionId: 'science_q8' }, { text: 'No, I prefer Earth-based sciences.', value: 'Not Astronomy', category: 'interest', nextQuestionId: 'science_q8' }] },
  science_q8: { id: 'science_q8', question: 'How do you feel about studying the Earth, its rocks, and its history (Geology)?', options: [{ text: 'Sounds grounding!', value: 'Geology', category: 'interest', nextQuestionId: 'science_q9' }, { text: 'I\'d rather look up at the sky.', value: 'Not Geology', category: 'interest', nextQuestionId: 'science_q9' }] },
  science_q9: { id: 'science_q9', question: 'Does studying the weather and climate (Meteorology) interest you?', options: [{ text: 'Yes, I\'m always checking the forecast.', value: 'Meteorology', category: 'interest', nextQuestionId: 'science_q10' }, { text: 'Not particularly.', value: 'Not Meteorology', category: 'interest', nextQuestionId: 'science_q10' }] },
  science_q10: { id: 'science_q10', question: 'Would you be interested in the fundamental laws of physics and energy?', options: [{ text: 'Yes, I want to know how the universe works.', value: 'Physics', category: 'interest', nextQuestionId: 'science_q11' }, { text: 'A bit too theoretical for me.', value: 'Not Physics', category: 'interest', nextQuestionId: 'science_q11' }] },
  science_q11: { id: 'science_q11', question: 'What about exploring the oceans and marine life (Marine Biology)?', options: [{ text: 'Yes, the deep sea is mysterious!', value: 'Marine Biology', category: 'interest', nextQuestionId: 'science_q12' }, { text: 'I prefer to stay on dry land.', value: 'Not Marine Bio', category: 'interest', nextQuestionId: 'science_q12' }] },
  science_q12: { id: 'science_q12', question: 'Are you interested in how to conserve nature and protect ecosystems?', options: [{ text: 'Yes, I want to protect the planet.', value: 'Environmental Science', category: 'interest', nextQuestionId: 'science_q13' }, { text: 'My focus is elsewhere.', value: 'Not Environmental', category: 'interest', nextQuestionId: 'science_q13' }] },
  science_q13: { id: 'science_q13', question: 'Does studying the human mind and behavior (Psychology) seem interesting?', options: [{ text: 'Yes, people are fascinating.', value: 'Psychology', category: 'interest', nextQuestionId: 'science_q14' }, { text: 'I prefer more "hard" sciences.', value: 'Not Psychology', category: 'interest', nextQuestionId: 'science_q14' }] },
  science_q14: { id: 'science_q14', question: 'Would you enjoy developing new medicines and drugs (Pharmacology)?', options: [{ text: 'Yes, I want to help create cures.', value: 'Pharmacology', category: 'interest', nextQuestionId: 'science_q15' }, { text: 'No, I\'m not interested in the chemical side.', value: 'Not Pharmacology', category: 'interest', nextQuestionId: 'science_q15' }] },
  science_q15: { id: 'science_q15', question: 'What about using science to solve crimes (Forensic Science)?', options: [{ text: 'Yes, like a real-life CSI!', value: 'Forensic Science', category: 'interest', nextQuestionId: 'shared_q16' }, { text: 'Not for me.', value: 'Not Forensics', category: 'interest', nextQuestionId: 'shared_q16' }] },

  // --- BUSINESS BRANCH (Questions 2-15) ---
  business_q2: {
    id: 'business_q2',
    question: 'What part of business seems most appealing?',
    options: [
      { text: 'Starting a new company from scratch (Entrepreneurship).', value: 'Entrepreneurship', category: 'interest', nextQuestionId: 'business_q3' },
      { text: 'Managing money and investments (Finance).', value: 'Finance', category: 'interest', nextQuestionId: 'business_q3' },
      { text: 'Promoting and selling a product (Marketing/Sales).', value: 'Marketing', category: 'interest', nextQuestionId: 'business_q3' },
    ],
  },
  business_q3: { id: 'business_q3', question: 'Are you more of a risk-taker or do you prefer stable, predictable outcomes?', options: [{ text: 'Risk-taker, high risk means high reward!', value: 'Risk-Taker', category: 'personality', nextQuestionId: 'business_q4' }, { text: 'I prefer stability and careful planning.', value: 'Risk-Averse', category: 'personality', nextQuestionId: 'business_q4' }] },
  business_q4: { id: 'business_q4', question: 'Would you enjoy negotiating deals and partnerships?', options: [{ text: 'Yes, I love the art of the deal.', value: 'Negotiation', category: 'skill', nextQuestionId: 'business_q5' }, { text: 'No, I find it stressful.', value: 'Not Negotiation', category: 'skill', nextQuestionId: 'business_q5' }] },
  business_q5: { id: 'business_q5', question: 'How do you feel about public speaking and presenting your ideas?', options: [{ text: 'I enjoy it!', value: 'Public Speaking', category: 'skill', nextQuestionId: 'business_q6' }, { text: 'I prefer to stay in the background.', value: 'Not Public Speaking', category: 'skill', nextQuestionId: 'business_q6' }] },
  business_q6: { id: 'business_q6', question: 'Are you interested in analyzing market trends and consumer behavior?', options: [{ text: 'Yes, I want to know what makes people buy.', value: 'Market Analysis', category: 'interest', nextQuestionId: 'business_q7' }, { text: 'No, I\'m more focused on the product itself.', value: 'Not Market Analysis', category: 'interest', nextQuestionId: 'business_q7' }] },
  business_q7: { id: 'business_q7', question: 'Would you like to manage a team and help them achieve their goals?', options: [{ text: 'Yes, I\'m a natural leader.', value: 'Leadership', category: 'skill', nextQuestionId: 'business_q8' }, { text: 'I prefer to be an individual contributor.', value: 'Not Leadership', category: 'skill', nextQuestionId: 'business_q8' }] },
  business_q8: { id: 'business_q8', question: 'Is understanding the stock market and financial instruments interesting to you?', options: [{ text: 'Yes, I want to be an investor.', value: 'Investing', category: 'interest', nextQuestionId: 'business_q9' }, { text: 'It seems too complicated.', value: 'Not Investing', category: 'interest', nextQuestionId: 'business_q9' }] },
  business_q9: { id: 'business_q9', question: 'What about managing the day-to-day workings of a company (Operations)?', options: [{ text: 'Yes, I love making things run smoothly.', value: 'Operations', category: 'interest', nextQuestionId: 'business_q10' }, { text: 'I\'d rather focus on strategy.', value: 'Not Operations', category: 'interest', nextQuestionId: 'business_q10' }] },
  business_q10: { id: 'business_q10', question: 'Are you interested in building a brand\'s image and communicating with the public?', options: [{ text: 'Yes, I love branding and messaging.', value: 'Brand Management', category: 'interest', nextQuestionId: 'business_q11' }, { text: 'No, I\'m more of a numbers person.', value: 'Not Branding', category: 'interest', nextQuestionId: 'business_q11' }] },
  business_q11: { id: 'business_q11', question: 'How do you feel about creating advertising campaigns?', options: [{ text: 'Sounds fun and creative!', value: 'Advertising', category: 'interest', nextQuestionId: 'business_q12' }, { text: 'Not my area of interest.', value: 'Not Advertising', category: 'interest', nextQuestionId: 'business_q12' }] },
  business_q12: { id: 'business_q12', question: 'Would you be interested in the legal side of business, like contracts and compliance?', options: [{ text: 'Yes, the rules are important.', value: 'Business Law', category: 'interest', nextQuestionId: 'business_q13' }, { text: 'No, that sounds boring.', value: 'Not Law', category: 'interest', nextQuestionId: 'business_q13' }] },
  business_q13: { id: 'business_q13', question: 'Does recruiting, hiring, and managing employees (Human Resources) seem rewarding?', options: [{ text: 'Yes, I love working with people.', value: 'Human Resources', category: 'interest', nextQuestionId: 'business_q14' }, { text: 'I prefer to focus on product or finance.', value: 'Not HR', category: 'interest', nextQuestionId: 'business_q14' }] },
  business_q14: { id: 'business_q14', question: 'Are you interested in international business and global markets?', options: [{ text: 'Yes, I want to work on a global scale.', value: 'International Business', category: 'interest', nextQuestionId: 'business_q15' }, { text: 'I prefer to focus on the local market.', value: 'Local Business', category: 'interest', nextQuestionId: 'business_q15' }] },
  business_q15: { id: 'business_q15', question: 'What about managing the supply chain, from manufacturing to delivery?', options: [{ text: 'Yes, I love logistics and efficiency.', value: 'Supply Chain', category: 'interest', nextQuestionId: 'shared_q16' }, { text: 'No, that\'s too much coordination.', value: 'Not Supply Chain', category: 'interest', nextQuestionId: 'shared_q16' }] },

  // --- COMMUNITY BRANCH (Questions 2-15) ---
  community_q2: {
    id: 'community_q2',
    question: 'How would you like to help your community?',
    options: [
      { text: 'By teaching and sharing knowledge (Education).', value: 'Education', category: 'interest', nextQuestionId: 'community_q3' },
      { text: 'By ensuring justice and safety (Public Service).', value: 'Public Service', category: 'interest', nextQuestionId: 'community_q3' },
      { text: 'By providing healthcare and wellness support.', value: 'Healthcare', category: 'interest', nextQuestionId: 'community_q3' },
    ],
  },
  community_q3: { id: 'community_q3', question: 'Would you prefer working with children, adults, or the community as a whole?', options: [{ text: 'Children', value: 'Work with Children', category: 'interest', nextQuestionId: 'community_q4' }, { text: 'Adults', value: 'Work with Adults', category: 'interest', nextQuestionId: 'community_q4' }, { text: 'The whole community', value: 'Community-wide', category: 'interest', nextQuestionId: 'community_q4' }] },
  community_q4: { id: 'community_q4', question: 'Are you more interested in being a classroom teacher or a school administrator?', options: [{ text: 'Teacher', value: 'Teaching', category: 'interest', nextQuestionId: 'community_q5' }, { text: 'Administrator', value: 'Administration', category: 'interest', nextQuestionId: 'community_q5' }] },
  community_q5: { id: 'community_q5', question: 'How do you feel about being a first responder, like a firefighter or police officer?', options: [{ text: 'I\'m ready to help in emergencies.', value: 'First Responder', category: 'interest', nextQuestionId: 'community_q6' }, { text: 'That\'s too much pressure for me.', value: 'Not First Responder', category: 'interest', nextQuestionId: 'community_q6' }] },
  community_q6: { id: 'community_q6', question: 'Would you be interested in working for the government or for a non-profit organization?', options: [{ text: 'Government', value: 'Government', category: 'interest', nextQuestionId: 'community_q7' }, { text: 'Non-profit', value: 'Non-profit', category: 'interest', nextQuestionId: 'community_q7' }] },
  community_q7: { id: 'community_q7', question: 'Does providing mental health support as a counselor or therapist appeal to you?', options: [{ text: 'Yes, I want to help people with their struggles.', value: 'Counseling', category: 'interest', nextQuestionId: 'community_q8' }, { text: 'I\'m not sure I have the emotional capacity.', value: 'Not Counseling', category: 'interest', nextQuestionId: 'community_q8' }] },
  community_q8: { id: 'community_q8', question: 'Are you interested in advocating for social change and justice?', options: [{ text: 'Yes, I want to be an activist.', value: 'Social Justice', category: 'interest', nextQuestionId: 'community_q9' }, { text: 'I prefer more direct, individual help.', value: 'Not Activism', category: 'interest', nextQuestionId: 'community_q9' }] },
  community_q9: { id: 'community_q9', question: 'Would you enjoy urban planning and designing better cities?', options: [{ text: 'Yes, I want to build better communities.', value: 'Urban Planning', category: 'interest', nextQuestionId: 'community_q10' }, { text: 'I\'m more focused on people than places.', value: 'Not Urban Planning', category: 'interest', nextQuestionId: 'community_q10' }] },
  community_q10: { id: 'community_q10', question: 'What about working in a library and helping people find information?', options: [{ text: 'I love books and knowledge!', value: 'Librarian', category: 'interest', nextQuestionId: 'community_q11' }, { text: 'I prefer more active roles.', value: 'Not Librarian', category: 'interest', nextQuestionId: 'community_q11' }] },
  community_q11: { id: 'community_q11', question: 'How do you feel about working with the elderly population?', options: [{ text: 'I find it very rewarding.', value: 'Gerontology', category: 'interest', nextQuestionId: 'community_q12' }, { text: 'I think I connect better with younger people.', value: 'Not Gerontology', category: 'interest', nextQuestionId: 'community_q12' }] },
  community_q12: { id: 'community_q12', question: 'Are you interested in public policy and shaping laws?', options: [{ text: 'Yes, I want to make a difference at a high level.', value: 'Public Policy', category: 'interest', nextQuestionId: 'community_q13' }, { text: 'I prefer grassroots, hands-on work.', value: 'Not Public Policy', category: 'interest', nextQuestionId: 'community_q13' }] },
  community_q13: { id: 'community_q13', question: 'Would you be interested in being a social worker?', options: [{ text: 'Yes, I want to support families and individuals.', value: 'Social Work', category: 'interest', nextQuestionId: 'community_q14' }, { text: 'The emotional toll might be too high.', value: 'Not Social Work', category: 'interest', nextQuestionId: 'community_q14' }] },
  community_q14: { id: 'community_q14', question: 'Does fundraising for a good cause sound appealing?', options: [{ text: 'Yes, I can be very persuasive for a cause I believe in.', value: 'Fundraising', category: 'interest', nextQuestionId: 'community_q15' }, { text: 'No, I don\'t like asking for money.', value: 'Not Fundraising', category: 'interest', nextQuestionId: 'community_q15' }] },
  community_q15: { id: 'community_q15', question: 'What about working in disaster relief and humanitarian aid?', options: [{ text: 'Yes, I want to help in times of crisis.', value: 'Humanitarian Aid', category: 'interest', nextQuestionId: 'shared_q16' }, { text: 'I prefer a more stable work environment.', value: 'Not Aid Worker', category: 'interest', nextQuestionId: 'shared_q16' }] },
  
  // --- SPORTS BRANCH (Questions 2-15) ---
  sports_q2: {
    id: 'sports_q2',
    question: 'What role in sports excites you most?',
    options: [
      { text: 'Playing and competing as an athlete.', value: 'Athlete', category: 'interest', nextQuestionId: 'sports_q3' },
      { text: 'Coaching and strategy.', value: 'Coaching', category: 'interest', nextQuestionId: 'sports_q3' },
      { text: 'The business and management side.', value: 'Sports Management', category: 'interest', nextQuestionId: 'sports_q3' },
    ],
  },
  sports_q3: { id: 'sports_q3', question: 'Are you more interested in individual sports (like tennis) or team sports (like soccer)?', options: [{ text: 'Individual Sports', value: 'Individual Sports', category: 'interest', nextQuestionId: 'sports_q4' }, { text: 'Team Sports', value: 'Team Sports', category: 'interest', nextQuestionId: 'sports_q4' }] },
  sports_q4: { id: 'sports_q4', question: 'Does analyzing game film and statistics to find an edge appeal to you?', options: [{ text: 'Yes, I love the strategy.', value: 'Sports Analytics', category: 'interest', nextQuestionId: 'sports_q5' }, { text: 'No, I\'d rather be on the field.', value: 'Not Analytics', category: 'interest', nextQuestionId: 'sports_q5' }] },
  sports_q5: { id: 'sports_q5', question: 'How do you feel about helping athletes recover from injuries (Physical Therapy)?', options: [{ text: 'I find it very fulfilling.', value: 'Physical Therapy', category: 'interest', nextQuestionId: 'sports_q6' }, { text: 'I\'m a bit squeamish.', value: 'Not PT', category: 'interest', nextQuestionId: 'sports_q6' }] },
  sports_q6: { id: 'sports_q6', question: 'Would you be interested in reporting on sports as a journalist or broadcaster?', options: [{ text: 'Yes, I want to be the voice of the game.', value: 'Sports Journalism', category: 'interest', nextQuestionId: 'sports_q7' }, { text: 'No, I prefer to participate rather than commentate.', value: 'Not Journalism', category: 'interest', nextQuestionId: 'sports_q7' }] },
  sports_q7: { id: 'sports_q7', question: 'What about managing a sports team or league?', options: [{ text: 'Yes, I want to build a winning organization.', value: 'General Manager', category: 'interest', nextQuestionId: 'sports_q8' }, { text: 'I\'m more focused on the players.', value: 'Not GM', category: 'interest', nextQuestionId: 'sports_q8' }] },
  sports_q8: { id: 'sports_q8', question: 'Does representing athletes and negotiating their contracts (Sports Agent) sound exciting?', options: [{ text: 'Yes, I want to advocate for players.', value: 'Sports Agent', category: 'interest', nextQuestionId: 'sports_q9' }, { text: 'No, that\'s too much business for me.', value: 'Not Agent', category: 'interest', nextQuestionId: 'sports_q9' }] },
  sports_q9: { id: 'sports_q9', question: 'Are you interested in the science of nutrition and how it affects performance?', options: [{ text: 'Yes, I believe you are what you eat.', value: 'Sports Nutrition', category: 'interest', nextQuestionId: 'sports_q10' }, { text: 'Not my main interest.', value: 'Not Nutrition', category: 'interest', nextQuestionId: 'sports_q10' }] },
  sports_q10: { id: 'sports_q10', question: 'Would you enjoy being a referee or umpire?', options: [{ text: 'Yes, I believe in fair play.', value: 'Referee', category: 'interest', nextQuestionId: 'sports_q11' }, { text: 'No, I don\'t want to make the tough calls.', value: 'Not Referee', category: 'interest', nextQuestionId: 'sports_q11' }] },
  sports_q11: { id: 'sports_q11', question: 'What about marketing a team or a major sporting event?', options: [{ text: 'Yes, I love creating hype and excitement.', value: 'Sports Marketing', category: 'interest', nextQuestionId: 'sports_q12' }, { text: 'No, I prefer the on-field action.', value: 'Not Marketing', category: 'interest', nextQuestionId: 'sports_q12' }] },
  sports_q12: { id: 'sports_q12', question: 'Are you interested in designing sports equipment or apparel?', options: [{ text: 'Yes, I want to innovate gear.', value: 'Equipment Design', category: 'interest', nextQuestionId: 'sports_q13' }, { text: 'Not really.', value: 'Not Design', category: 'interest', nextQuestionId: 'sports_q13' }] },
  sports_q13: { id: 'sports_q13', question: 'Does managing a stadium or sports facility seem interesting?', options: [{ text: 'Yes, I love creating a great fan experience.', value: 'Facility Management', category: 'interest', nextQuestionId: 'sports_q14' }, { text: 'I\'m more focused on the game itself.', value: 'Not Facility', category: 'interest', nextQuestionId: 'sports_q14' }] },
  sports_q14: { id: 'sports_q14', question: 'Would you be interested in the psychology of performance and motivation?', options: [{ text: 'Yes, the mental game is key.', value: 'Sports Psychology', category: 'interest', nextQuestionId: 'sports_q15' }, { text: 'I\'m more interested in physical performance.', value: 'Not Psychology', category: 'interest', nextQuestionId: 'sports_q15' }] },
  sports_q15: { id: 'sports_q15', question: 'How about a role in community sports development, helping kids get active?', options: [{ text: 'Yes, I want to promote health and fun.', value: 'Community Sports', category: 'interest', nextQuestionId: 'shared_q16' }, { text: 'I prefer the high-performance, professional level.', value: 'Not Community', category: 'interest', nextQuestionId: 'shared_q16' }] },


  // --- SHARED CONCLUDING QUESTIONS (Questions 16-20) ---
  shared_q16: {
    id: 'shared_q16',
    question: 'When you work on a project, do you prefer to work alone or with a team?',
    options: [
      { text: 'Alone, I focus better by myself.', value: 'Independent', category: 'personality', nextQuestionId: 'shared_q17' },
      { text: 'With a team, I love collaborating.', value: 'Collaborative', category: 'personality', nextQuestionId: 'shared_q17' },
    ],
  },
  shared_q17: {
    id: 'shared_q17',
    question: 'Which work environment sounds best?',
    options: [
      { text: 'A predictable and structured office.', value: 'Structured', category: 'personality', nextQuestionId: 'shared_q18' },
      { text: 'A fast-paced, dynamic environment.', value: 'Dynamic', category: 'personality', nextQuestionId: 'shared_q18' },
      { text: 'Working outdoors or in the field.', value: 'Outdoors', category: 'personality', nextQuestionId: 'shared_q18' },
    ],
  },
  shared_q18: {
    id: 'shared_q18',
    question: 'Are you more of a big-picture thinker or detail-oriented?',
    options: [
      { text: 'Big-picture, I focus on the overall vision.', value: 'Big-Picture Thinker', category: 'skill', nextQuestionId: 'shared_q19' },
      { text: 'Detail-oriented, I focus on the small things.', value: 'Detail-Oriented', category: 'skill', nextQuestionId: 'shared_q19' },
    ],
  },
  shared_q19: {
    id: 'shared_q19',
    question: 'How do you prefer to learn new things?',
    options: [
      { text: 'By reading books and articles.', value: 'Reading/Writing', category: 'learningStyle', nextQuestionId: 'shared_q20' },
      { text: 'Through videos and diagrams (Visual).', value: 'Visual', category: 'learningStyle', nextQuestionId: 'shared_q20' },
      { text: 'By doing it myself (Hands-on).', value: 'Kinesthetic', category: 'learningStyle', nextQuestionId: 'shared_q20' },
    ],
  },
  shared_q20: {
    id: 'shared_q20',
    question: 'Finally, what is most important to you in a future career?',
    description: 'This helps us understand your core motivations.',
    isMultiSelect: true,
    options: [
      { text: 'Making a positive impact on the world.', value: 'Impact-driven', category: 'personality' },
      { text: 'Financial success and stability.', value: 'Financial-driven', category: 'personality' },
      { text: 'Solving complex and challenging problems.', value: 'Challenge-driven', category: 'personality' },
      { text: 'Creative expression and innovation.', value: 'Creative-driven', category: 'personality' },
      { text: 'Leading and inspiring others.', value: 'Leadership-driven', category: 'personality' },
    ],
  },
};

    