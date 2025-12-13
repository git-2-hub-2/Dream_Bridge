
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
  // --- Broad Interest & Field Questions (First 5) ---
  {
    id: 'q1_core_field',
    question: 'Which of these fields sounds most exciting to you?',
    description: 'This will help us understand your primary area of interest.',
    options: [
      { text: 'Technology & Engineering', value: 'Technology', category: 'interest' },
      { text: 'Arts, Music & Design', value: 'Creative', category: 'interest' },
      { text: 'Science & Medicine', value: 'Science', category: 'interest' },
      { text: 'Business & Entrepreneurship', value: 'Business', category: 'interest' },
      { text: 'Helping People & Community', value: 'Community', category: 'interest' },
      { text: 'Sports & Fitness', value: 'Sports', category: 'interest' },
    ],
  },
  {
    id: 'q2_activity_preference',
    question: 'What kind of activity would you prefer for an afternoon project?',
    options: [
      { text: 'Building a simple website or app.', value: 'Coding', category: 'interest' },
      { text: 'Designing a logo or writing a short story.', value: 'Creative Project', category: 'interest' },
      { text: 'Doing a science experiment.', value: 'Experimentation', category: 'interest' },
      { text: 'Creating a business plan for a lemonade stand.', value: 'Business Planning', category: 'interest' },
    ],
  },
  {
    id: 'q3_problem_solving_preference',
    question: 'What kind of problem would you rather solve?',
    options: [
      { text: 'A technical bug in a piece of software.', value: 'Technical Problem', category: 'skill' },
      { text: 'A design challenge, like making a poster look better.', value: 'Design Problem', category: 'skill' },
      { text: 'A scientific mystery, like why a plant isn\'t growing.', value: 'Scientific Problem', category: 'skill' },
      { text: 'A social problem, like how to improve your community.', value: 'Social Problem', category: 'skill' },
    ],
  },
   {
    id: 'q4_subject_preference',
    question: 'Which school subject area do you enjoy the most?',
    isMultiSelect: true,
    description: 'Select all that apply.',
    options: [
        { text: 'Math or Computer Science', value: 'STEM', category: 'interest' },
        { text: 'Art, Music, or Drama', value: 'Arts', category: 'interest' },
        { text: 'History or Social Studies', value: 'Humanities', category: 'interest' },
        { text: 'Biology or Chemistry', value: 'Life Sciences', category: 'interest' },
        { text: 'English or Language Arts', value: 'Language', category: 'interest' },
        { text: 'Physical Education or Health', value: 'Health/PE', category: 'interest' },
    ],
  },
   {
    id: 'q5_ideal_task_type',
    question: 'Which of these sounds like the most satisfying task to you?',
    options: [
      { text: 'Building something tangible with your hands.', value: 'Building', category: 'skill' },
      { text: 'Organizing complex information into a simple format.', value: 'Organizing', category: 'skill' },
      { text: 'Persuading someone to see your point of view.', value: 'Persuasion', category: 'skill' },
      { text: 'Caring for a person or animal.', value: 'Care-giving', category: 'skill' },
    ],
  },
  // --- Personality & Work Style Questions (Next 10) ---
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
  {
    id: 'q11_leadership_style',
    question: 'If you were leading a team, what would be your focus?',
    options: [
      { text: 'Ensuring the team meets its goals efficiently.', value: 'Results-Oriented Leader', category: 'personality' },
      { text: 'Making sure everyone feels happy and supported.', value: 'Supportive Leader', category: 'personality' },
      { text: 'Driving innovation and new ideas.', value: 'Visionary Leader', category: 'personality' },
      { text: 'I prefer not to be in a leadership role.', value: 'Prefers Not to Lead', category: 'personality' },
    ],
  },
  {
    id: 'q12_risk_tolerance',
    question: 'When making a choice, are you more likely to...',
    options: [
      { text: 'Take a calculated risk for a big reward.', value: 'Risk-Taker', category: 'personality' },
      { text: 'Choose the safe, reliable option.', value: 'Risk-Averse', category: 'personality' },
    ],
  },
  {
    id: 'q13_attention_to_detail',
    question: 'When you complete a project, are you more focused on...',
    options: [
      { text: 'The big picture and overall concept.', value: 'Big-Picture Thinker', category: 'skill' },
      { text: 'The small details and making sure everything is perfect.', value: 'Detail-Oriented', category: 'skill' },
    ],
  },
  {
    id: 'q14_people_vs_things',
    question: 'Would you rather spend your day working with...',
    options: [
      { text: 'People (customers, patients, students).', value: 'People-Oriented', category: 'skill' },
      { text: 'Things (data, machines, code, objects).', value: 'Task-Oriented', category: 'skill' },
    ],
  },
  {
    id: 'q15_structure_vs_flexibility',
    question: 'You work best when you have...',
    options: [
      { text: 'A clear plan and set deadlines.', value: 'Structured-Worker', category: 'personality' },
      { text: 'The freedom to be flexible and improvise.', value: 'Flexible-Worker', category: 'personality' },
    ],
  },
  // --- Deeper Skill & Specific Field Questions (Last 5) ---
  {
    id: 'q16_communication_skill',
    question: 'Which of these communication tasks do you feel most comfortable with?',
    options: [
      { text: 'Writing a detailed report or essay.', value: 'Written Communication', category: 'skill' },
      { text: 'Giving a presentation to a group.', value: 'Public Speaking', category: 'skill' },
      { text: 'Explaining a complex topic one-on-one.', value: 'Interpersonal Communication', category: 'skill' },
      { text: 'Creating a visual presentation (slides, graphics).', value: 'Visual Communication', category: 'skill' },
    ],
  },
  {
    id: 'q17_tech_comfort',
    question: 'Are you the person friends or family ask for tech help?',
    options: [
      { text: 'Yes, I\'m the go-to tech wizard.', value: 'Tech Savvy', category: 'skill' },
      { text: 'Sometimes, for basic problems.', value: 'Tech Competent', category: 'skill' },
      { text: 'No, I usually ask for help myself.', value: 'Tech Novice', category: 'skill' },
    ],
  },
  {
    id: 'q18_creative_outlet',
    question: 'If you had to choose one creative outlet, which would it be?',
    isMultiSelect: true,
    description: 'Select all that apply.',
    options: [
      { text: 'Visual Arts (Drawing, Painting, Digital Art)', value: 'Visual Arts', category: 'interest' },
      { text: 'Writing (Stories, Poems, Articles)', value: 'Writing', category: 'interest' },
      { text: 'Music (Playing, Composing, Singing)', value: 'Music', category: 'interest' },
      { text: 'Design (Fashion, Interior, Graphic)', value: 'Design', category: 'interest' },
      { text: 'Performance (Acting, Dancing)', value: 'Performance', category: 'interest' },
    ],
  },
  {
    id: 'q19_sports_role',
    question: 'Which role in the world of sports seems most interesting?',
    options: [
        { text: 'Playing on the field as an athlete.', value: 'Athlete', category: 'interest' },
        { text: 'Coaching a team and creating strategies.', value: 'Coaching', category: 'interest' },
        { text: 'Analyzing player performance with data.', value: 'Sports Analytics', category: 'interest' },
        { text: 'Managing the team\'s business and marketing.', value: 'Sports Management', category: 'interest' },
        { text: 'Helping athletes with health and fitness.', value: 'Sports Medicine', category: 'interest' },
    ],
  },
  {
    id: 'q20_final_preference',
    question: 'Finally, which statement best describes your ideal career?',
    options: [
        { text: 'I want to invent something new.', value: 'Inventor', category: 'personality' },
        { text: 'I want to help improve people\'s lives.', value: 'Helper', category: 'personality' },
        { text: 'I want to express my creativity.', value: 'Artist', category: 'personality' },
        { text: 'I want to build a successful company.', value: 'Entrepreneur', category: 'personality' },
    ],
  },
];
