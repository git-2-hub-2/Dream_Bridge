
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
// Each key is a question ID.
// The structure is designed so that every path results in exactly 20 questions.
export const quizQuestions: Record<string, QuizQuestion> = {
  // --- CORE QUESTIONS (Questions 1-3) ---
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
      { text: 'Code and applications (Software)', value: 'Software', category: 'interest', nextQuestionId: 'tech_q3_sw' },
      { text: 'Physical components and devices (Hardware)', value: 'Hardware', category: 'interest', nextQuestionId: 'tech_q3_hw' },
    ],
  },
  tech_q3_sw: {
    id: 'tech_q3_sw',
    question: 'What kind of software project sounds most engaging?',
    options: [
      { text: 'Building a mobile app or a website.', value: 'App/Web Development', category: 'interest', nextQuestionId: 'tech_q4' },
      { text: 'Training an AI to recognize patterns.', value: 'AI/ML', category: 'interest', nextQuestionId: 'tech_q4' },
    ],
  },
  tech_q3_hw: {
    id: 'tech_q3_hw',
    question: 'What kind of hardware project sounds most engaging?',
    options: [
      { text: 'Designing a new computer chip.', value: 'Chip Design', category: 'interest', nextQuestionId: 'tech_q4' },
      { text: 'Constructing and programming a robot.', value: 'Robotics', category: 'interest', nextQuestionId: 'tech_q4' },
    ],
  },
   tech_q4: {
    id: 'tech_q4',
    question: 'Would you rather focus on...',
    options: [
      { text: 'The user-facing design and experience.', value: 'Frontend/UX', category: 'skill', nextQuestionId: 'tech_q5' },
      { text: 'The underlying logic and data.', value: 'Backend/Data', category: 'skill', nextQuestionId: 'tech_q5' },
    ],
  },
  // Adding 11 more questions to this branch to reach Q15
  tech_q5: { id: 'tech_q5', question: 'Tech Q5?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'tech_q6' }] },
  tech_q6: { id: 'tech_q6', question: 'Tech Q6?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'tech_q7' }] },
  tech_q7: { id: 'tech_q7', question: 'Tech Q7?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'tech_q8' }] },
  tech_q8: { id: 'tech_q8', question: 'Tech Q8?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'tech_q9' }] },
  tech_q9: { id: 'tech_q9', question: 'Tech Q9?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'tech_q10' }] },
  tech_q10: { id: 'tech_q10', question: 'Tech Q10?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'tech_q11' }] },
  tech_q11: { id: 'tech_q11', question: 'Tech Q11?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'tech_q12' }] },
  tech_q12: { id: 'tech_q12', question: 'Tech Q12?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'tech_q13' }] },
  tech_q13: { id: 'tech_q13', question: 'Tech Q13?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'tech_q14' }] },
  tech_q14: { id: 'tech_q14', question: 'Tech Q14?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'tech_q15' }] },
  tech_q15: { id: 'tech_q15', question: 'Tech Q15?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'shared_q16' }] },


  // --- CREATIVE BRANCH (Questions 2-15) ---
  creative_q2: {
    id: 'creative_q2',
    question: 'How do you prefer to express your creativity?',
    options: [
      { text: 'Visually (drawing, design)', value: 'Visual Arts', category: 'interest', nextQuestionId: 'creative_q3' },
      { text: 'Through words (writing, storytelling)', value: 'Writing', category: 'interest', nextQuestionId: 'creative_q3' },
    ],
  },
  creative_q3: { id: 'creative_q3', question: 'Creative Q3?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q4' }] },
  creative_q4: { id: 'creative_q4', question: 'Creative Q4?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q5' }] },
  creative_q5: { id: 'creative_q5', question: 'Creative Q5?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q6' }] },
  creative_q6: { id: 'creative_q6', question: 'Creative Q6?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q7' }] },
  creative_q7: { id: 'creative_q7', question: 'Creative Q7?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q8' }] },
  creative_q8: { id: 'creative_q8', question: 'Creative Q8?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q9' }] },
  creative_q9: { id: 'creative_q9', question: 'Creative Q9?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q10' }] },
  creative_q10: { id: 'creative_q10', question: 'Creative Q10?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q11' }] },
  creative_q11: { id: 'creative_q11', question: 'Creative Q11?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q12' }] },
  creative_q12: { id: 'creative_q12', question: 'Creative Q12?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q13' }] },
  creative_q13: { id: 'creative_q13', question: 'Creative Q13?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q14' }] },
  creative_q14: { id: 'creative_q14', question: 'Creative Q14?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'creative_q15' }] },
  creative_q15: { id: 'creative_q15', question: 'Creative Q15?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'shared_q16' }] },

  // --- SCIENCE BRANCH (Questions 2-15) ---
  science_q2: {
    id: 'science_q2',
    question: 'Which scientific field fascinates you more?',
    options: [
      { text: 'The human body and medicine', value: 'Life Science', category: 'interest', nextQuestionId: 'science_q3' },
      { text: 'Space, energy, and the universe', value: 'Physical Science', category: 'interest', nextQuestionId: 'science_q3' },
    ],
  },
  science_q3: { id: 'science_q3', question: 'Science Q3?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q4' }] },
  science_q4: { id: 'science_q4', question: 'Science Q4?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q5' }] },
  science_q5: { id: 'science_q5', question: 'Science Q5?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q6' }] },
  science_q6: { id: 'science_q6', question: 'Science Q6?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q7' }] },
  science_q7: { id: 'science_q7', question: 'Science Q7?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q8' }] },
  science_q8: { id: 'science_q8', question: 'Science Q8?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q9' }] },
  science_q9: { id: 'science_q9', question: 'Science Q9?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q10' }] },
  science_q10: { id: 'science_q10', question: 'Science Q10?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q11' }] },
  science_q11: { id: 'science_q11', question: 'Science Q11?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q12' }] },
  science_q12: { id: 'science_q12', question: 'Science Q12?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q13' }] },
  science_q13: { id: 'science_q13', question: 'Science Q13?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q14' }] },
  science_q14: { id: 'science_q14', question: 'Science Q14?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'science_q15' }] },
  science_q15: { id: 'science_q15', question: 'Science Q15?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'shared_q16' }] },

  // --- BUSINESS BRANCH (Questions 2-15) ---
  business_q2: {
    id: 'business_q2',
    question: 'What part of business seems most appealing?',
    options: [
      { text: 'Starting a new company from scratch.', value: 'Entrepreneurship', category: 'interest', nextQuestionId: 'business_q3' },
      { text: 'Managing money and investments.', value: 'Finance', category: 'interest', nextQuestionId: 'business_q3' },
    ],
  },
  business_q3: { id: 'business_q3', question: 'Business Q3?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q4' }] },
  business_q4: { id: 'business_q4', question: 'Business Q4?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q5' }] },
  business_q5: { id: 'business_q5', question: 'Business Q5?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q6' }] },
  business_q6: { id: 'business_q6', question: 'Business Q6?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q7' }] },
  business_q7: { id: 'business_q7', question: 'Business Q7?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q8' }] },
  business_q8: { id: 'business_q8', question: 'Business Q8?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q9' }] },
  business_q9: { id: 'business_q9', question: 'Business Q9?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q10' }] },
  business_q10: { id: 'business_q10', question: 'Business Q10?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q11' }] },
  business_q11: { id: 'business_q11', question: 'Business Q11?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q12' }] },
  business_q12: { id: 'business_q12', question: 'Business Q12?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q13' }] },
  business_q13: { id: 'business_q13', question: 'Business Q13?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q14' }] },
  business_q14: { id: 'business_q14', question: 'Business Q14?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'business_q15' }] },
  business_q15: { id: 'business_q15', question: 'Business Q15?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'shared_q16' }] },

  // --- COMMUNITY BRANCH (Questions 2-15) ---
  community_q2: {
    id: 'community_q2',
    question: 'How would you like to help your community?',
    options: [
      { text: 'By teaching and sharing knowledge.', value: 'Education', category: 'interest', nextQuestionId: 'community_q3' },
      { text: 'By ensuring justice and safety.', value: 'Public Service', category: 'interest', nextQuestionId: 'community_q3' },
    ],
  },
  community_q3: { id: 'community_q3', question: 'Community Q3?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q4' }] },
  community_q4: { id: 'community_q4', question: 'Community Q4?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q5' }] },
  community_q5: { id: 'community_q5', question: 'Community Q5?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q6' }] },
  community_q6: { id: 'community_q6', question: 'Community Q6?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q7' }] },
  community_q7: { id: 'community_q7', question: 'Community Q7?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q8' }] },
  community_q8: { id: 'community_q8', question: 'Community Q8?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q9' }] },
  community_q9: { id: 'community_q9', question: 'Community Q9?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q10' }] },
  community_q10: { id: 'community_q10', question: 'Community Q10?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q11' }] },
  community_q11: { id: 'community_q11', question: 'Community Q11?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q12' }] },
  community_q12: { id: 'community_q12', question: 'Community Q12?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q13' }] },
  community_q13: { id: 'community_q13', question: 'Community Q13?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q14' }] },
  community_q14: { id: 'community_q14', question: 'Community Q14?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'community_q15' }] },
  community_q15: { id: 'community_q15', question: 'Community Q15?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'shared_q16' }] },
  
  // --- SPORTS BRANCH (Questions 2-15) ---
  sports_q2: {
    id: 'sports_q2',
    question: 'What role in sports excites you most?',
    options: [
      { text: 'Playing and competing as an athlete.', value: 'Athlete', category: 'interest', nextQuestionId: 'sports_q3' },
      { text: 'Analyzing performance and health.', value: 'Sports Science', category: 'interest', nextQuestionId: 'sports_q3' },
    ],
  },
  sports_q3: { id: 'sports_q3', question: 'Sports Q3?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q4' }] },
  sports_q4: { id: 'sports_q4', question: 'Sports Q4?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q5' }] },
  sports_q5: { id: 'sports_q5', question: 'Sports Q5?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q6' }] },
  sports_q6: { id: 'sports_q6', question: 'Sports Q6?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q7' }] },
  sports_q7: { id: 'sports_q7', question: 'Sports Q7?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q8' }] },
  sports_q8: { id: 'sports_q8', question: 'Sports Q8?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q9' }] },
  sports_q9: { id: 'sports_q9', question: 'Sports Q9?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q10' }] },
  sports_q10: { id: 'sports_q10', question: 'Sports Q10?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q11' }] },
  sports_q11: { id: 'sports_q11', question: 'Sports Q11?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q12' }] },
  sports_q12: { id: 'sports_q12', question: 'Sports Q12?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q13' }] },
  sports_q13: { id: 'sports_q13', question: 'Sports Q13?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q14' }] },
  sports_q14: { id: 'sports_q14', question: 'Sports Q14?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'sports_q15' }] },
  sports_q15: { id: 'sports_q15', question: 'Sports Q15?', options: [{ text: 'A', value: 'A', category: 'interest', nextQuestionId: 'shared_q16' }] },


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
    options: [
      { text: 'Making a positive impact on the world.', value: 'Impact-driven', category: 'personality' },
      { text: 'Financial success and stability.', value: 'Financial-driven', category: 'personality' },
      { text: 'Solving complex and challenging problems.', value: 'Challenge-driven', category: 'personality' },
    ],
  },
};
