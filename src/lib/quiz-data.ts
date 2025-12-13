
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

export const quizQuestions: QuizQuestion[] = [
  // --- Broad Interest Questions (5) ---
  {
    id: 'q1_tech_interest',
    question: 'How appealing is the idea of building an app or a website?',
    options: [
      { text: 'Very appealing, I love technology.', value: 'Software Development', category: 'interest' },
      { text: 'Somewhat appealing, I find it interesting.', value: 'Tech Curiosity', category: 'interest' },
      { text: 'Not very appealing.', value: 'Low Tech Interest', category: 'interest' },
    ],
  },
  {
    id: 'q2_creative_interest',
    question: 'You have a free afternoon. Do you prefer to draw/paint, write a story, or play music?',
    isMultiSelect: true,
    options: [
      { text: 'Draw or paint', value: 'Visual Arts', category: 'interest' },
      { text: 'Write a story', value: 'Writing', category: 'interest' },
      { text: 'Play an instrument/compose music', value: 'Music', category: 'interest' },
      { text: 'None of these really grab me.', value: 'Low Creative Interest', category: 'interest' },
    ],
  },
  {
    id: 'q3_science_interest',
    question: 'Which of these scientific questions is most fascinating to you?',
    options: [
        { text: 'How does the human body work?', value: 'Biology', category: 'interest' },
        { text: 'What is the universe made of?', value: 'Physics', category: 'interest' },
        { text: 'How can we protect our planet?', value: 'Environmental Science', category: 'interest' },
        { text: 'How does the mind work?', value: 'Psychology', category: 'interest' },
    ],
  },
  {
    id: 'q4_community_interest',
    question: 'Which activity focused on helping others sounds most rewarding?',
    options: [
      { text: 'Teaching someone a new skill.', value: 'Education', category: 'interest' },
      { text: 'Organizing a community fundraiser.', value: 'Community Organizing', category: 'interest' },
      { text: 'Providing advice and support to someone in need.', value: 'Counseling', category: 'interest' },
      { text: 'Working to change rules for the better.', value: 'Advocacy', category: 'interest' },
    ],
  },
  {
    id: 'q5_business_interest',
    question: 'Which business task sounds most engaging?',
    options: [
        { text: 'Creating a marketing plan for a new product.', value: 'Marketing', category: 'interest' },
        { text: 'Managing a team to complete a project.', value: 'Management', category: 'interest' },
        { text: 'Analyzing data to make a financial decision.', value: 'Finance', category: 'interest' },
        { text: 'Coming up with a brand new business idea.', value: 'Entrepreneurship', category: 'interest' },
    ],
  },
  // --- Personality / Work Style Questions (5) ---
  {
    id: 'q6_work_preference',
    question: 'When working on a project, you prefer to...',
    options: [
      { text: 'Work alone to focus deeply.', value: 'Independent', category: 'personality' },
      { text: 'Collaborate closely with a team.', value: 'Collaborative', category: 'personality' },
      { text: 'Lead the project and delegate tasks.', value: 'Leadership', category: 'personality' },
      { text: 'A mix of solo work and team collaboration.', value: 'Flexible', category: 'personality' },
    ],
  },
  {
    id: 'q7_problem_solving_style',
    question: 'When faced with a difficult problem, you tend to...',
    options: [
      { text: 'Rely on data and logical steps.', value: 'Analytical', category: 'personality' },
      { text: 'Brainstorm creative and unconventional solutions.', value: 'Creative Thinker', category: 'personality' },
      { text: 'Follow a trusted, step-by-step plan.', value: 'Methodical', category: 'personality' },
      { text: 'Take action and learn by trial and error.', value: 'Hands-on', category: 'personality' },
    ],
  },
  {
    id: 'q8_environment_preference',
    question: 'Which work environment sounds best to you?',
    options: [
      { text: 'A structured, predictable office setting.', value: 'Structured', category: 'personality' },
      { text: 'A fast-paced, dynamic, and ever-changing environment.', value: 'Dynamic', category: 'personality' },
      { text: 'Working outdoors or in the field.', value: 'Outdoors', category: 'personality' },
      { text: 'Working from home or remotely.', value: 'Remote', category: 'personality' },
    ],
  },
  {
    id: 'q9_motivation',
    question: 'What is your biggest motivator in a future career?',
    isMultiSelect: true,
    description: 'Select up to two.',
    options: [
      { text: 'Making a positive impact on the world.', value: 'Impact-driven', category: 'personality' },
      { text: 'Achieving financial success and stability.', value: 'Financial-driven', category: 'personality' },
      { text: 'Solving complex and challenging problems.', value: 'Challenge-driven', category: 'personality' },
      { text: 'Having a good work-life balance.', value: 'Balance-driven', category: 'personality' },
      { text: 'The opportunity for creative expression.', value: 'Creativity-driven', category: 'personality' },
    ],
  },
  {
    id: 'q10_learning_style',
    question: 'How do you prefer to learn new things?',
    options: [
      { text: 'By reading books and manuals.', value: 'Reading/Writing', category: 'learningStyle' },
      { text: 'Through visual aids like videos and diagrams.', value: 'Visual', category: 'learningStyle' },
      { text: 'By listening to podcasts or lectures.', value: 'Auditory', category: 'learningStyle' },
      { text: 'By doing it myself, hands-on.', value: 'Kinesthetic', category: 'learningStyle' },
    ],
  },
  // --- Skills-Based Questions (5) ---
  {
    id: 'q11_communication_skill',
    question: 'Which of these communication tasks do you feel most comfortable with?',
    options: [
      { text: 'Writing a detailed report or essay.', value: 'Written Communication', category: 'skill' },
      { text: 'Giving a presentation to a group.', value: 'Public Speaking', category: 'skill' },
      { text: 'Explaining a complex topic one-on-one.', value: 'Interpersonal Communication', category: 'skill' },
      { text: 'Creating a visual presentation (slides, graphics).', value: 'Visual Communication', category: 'skill' },
    ],
  },
  {
    id: 'q12_math_skill',
    question: 'How do you feel about math and numbers?',
    options: [
      { text: 'I enjoy it and find it easy.', value: 'Strong Math Skills', category: 'skill' },
      { text: 'I can do it when I have to.', value: 'Moderate Math Skills', category: 'skill' },
      { text: 'I prefer to avoid it.', value: 'Prefers Non-Math Tasks', category: 'skill' },
    ],
  },
  {
    id: 'q13_tech_comfort',
    question: 'Are you the person friends or family ask for tech help?',
    options: [
      { text: 'Yes, I\'m the go-to tech wizard.', value: 'Tech Savvy', category: 'skill' },
      { text: 'Sometimes, for basic problems.', value: 'Tech Competent', category: 'skill' },
      { text: 'No, I usually ask for help myself.', value: 'Tech Novice', category: 'skill' },
    ],
  },
  {
    id: 'q14_attention_to_detail',
    question: 'When you complete a project, are you more focused on...',
    options: [
      { text: 'The big picture and overall concept.', value: 'Big-Picture Thinker', category: 'skill' },
      { text: 'The small details and making sure everything is perfect.', value: 'Detail-Oriented', category: 'skill' },
    ],
  },
  {
    id: 'q15_people_vs_things',
    question: 'Would you rather spend your day working with...',
    options: [
      { text: 'People (customers, patients, students).', value: 'People-Oriented', category: 'skill' },
      { text: 'Things (data, machines, code, objects).', value: 'Task-Oriented', category: 'skill' },
    ],
  },
  // --- Deeper Dive / Scenario Questions (5) ---
  {
    id: 'q16_sports_interest',
    question: 'Which role in the world of sports seems most interesting?',
    options: [
        { text: 'Playing on the field.', value: 'Athlete', category: 'interest' },
        { text: 'Coaching and strategy.', value: 'Coaching', category: 'interest' },
        { text: 'Analyzing player performance and stats.', value: 'Sports Analytics', category: 'interest' },
        { text: 'Managing the team and business operations.', value: 'Sports Management', category: 'interest' },
        { text: 'Helping athletes with health and fitness.', value: 'Sports Medicine', category: 'interest' },
        { text: 'Not interested in sports.', value: 'Not Interested in Sports', category: 'interest' },
    ],
  },
  {
    id: 'q17_leadership_style',
    question: 'If you were leading a team, what would be your focus?',
    options: [
      { text: 'Ensuring the team meets its goals efficiently.', value: 'Results-Oriented Leader', category: 'personality' },
      { text: 'Making sure everyone feels happy and supported.', value: 'Supportive Leader', category: 'personality' },
      { text: 'Driving innovation and new ideas.', value: 'Visionary Leader', category: 'personality' },
      { text: 'I prefer not to be in a leadership role.', value: 'Prefers Not to Lead', category: 'personality' },
    ],
  },
  {
    id: 'q18_risk_tolerance',
    question: 'When making a choice, are you more likely to...',
    options: [
      { text: 'Take a calculated risk for a big reward.', value: 'Risk-Taker', category: 'personality' },
      { text: 'Choose the safe, reliable option.', value: 'Risk-Averse', category: 'personality' },
    ],
  },
  {
    id: 'q19_subject_preference',
    question: 'Which school subject do you enjoy the most?',
    isMultiSelect: true,
    options: [
        { text: 'Math or Computer Science', value: 'STEM', category: 'interest' },
        { text: 'Art, Music, or Drama', value: 'Arts', category: 'interest' },
        { text: 'History or Social Studies', value: 'Humanities', category: 'interest' },
        { text: 'Biology or Chemistry', value: 'Life Sciences', category: 'interest' },
        { text: 'English or Language Arts', value: 'Language', category: 'interest' },
        { text: 'Physical Education', value: 'Physical Ed', category: 'interest' },
    ],
  },
  {
    id: 'q20_ideal_task',
    question: 'Which of these sounds like the most satisfying task?',
    options: [
      { text: 'Building something tangible with your hands.', value: 'Building', category: 'skill' },
      { text: 'Organizing complex information into a simple format.', value: 'Organizing', category: 'skill' },
      { text: 'Persuading someone to see your point of view.', value: 'Persuasion', category: 'skill' },
      { text: 'Caring for a person or animal.', value: 'Care-giving', category: 'skill' },
    ],
  },
];
