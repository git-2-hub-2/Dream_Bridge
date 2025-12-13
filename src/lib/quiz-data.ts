
export type QuizQuestion = {
  id: string;
  question: string;
  description?: string;
  options: string[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'personality',
    question: 'Which of these best describes you?',
    description: 'Select a few traits that resonate with you.',
    options: [
      'Creative & Imaginative',
      'Analytical & Logical',
      'Organized & Detail-Oriented',
      'Sociable & Outgoing',
      'Empathetic & Caring',
      'Adventurous & Risk-Taking',
    ],
  },
  {
    id: 'interests',
    question: 'What kind of activities do you enjoy the most?',
    description: 'Choose the topics that you find most engaging.',
    options: [
      'Technology & Gadgets',
      'Art, Music, or Writing',

      'Science & Nature',
      'Business & Finance',
      'Sports & Physical Activity',
      'Helping Others & Community Work',
    ],
  },
  {
    id: 'skills',
    question: 'Which of these skills do you feel you are good at, or would like to be?',
    description: 'This helps us understand your strengths.',
    options: [
      'Problem Solving',
      'Public Speaking',
      'Working with my hands',
      'Research & Analysis',
      'Leadership',
      'Using Software/Tools',
    ],
  },
];
