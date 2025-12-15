
export type QuizOption = {
  text: string;
  value: string;
  category: 'interest' | 'skill' | 'personality' | 'learningStyle' | 'value' | 'aptitude' | 'awareness' | 'none';
  nextQuestionId?: string; // Points to the next question
};

export type QuizQuestion = {
  id: string;
  section: 'Interest' | 'Aptitude' | 'Personality' | 'Values' | 'Awareness';
  question: string;
  description?: string;
  options: QuizOption[];
  isMultiSelect?: boolean;
};

export const totalQuestions = 50;

// A linear quiz with 10 questions per section.
export const quizQuestions: Record<string, QuizQuestion> = {
  // --- Section 1: Interest (10 questions) ---
  interest_q1: {
    id: 'interest_q1',
    section: 'Interest',
    question: 'If you had a completely free weekend, how would you spend it?',
    options: [
      { text: 'Building a cool project (like a robot or a website)', value: 'Building', category: 'interest', nextQuestionId: 'interest_q2' },
      { text: 'Getting lost in a creative activity (drawing, writing music)', value: 'Creating', category: 'interest', nextQuestionId: 'interest_q2' },
      { text: 'Exploring nature or a science museum', value: 'Exploring', category: 'interest', nextQuestionId: 'interest_q2' },
      { text: 'Organizing a fun event for friends', value: 'Organizing', category: 'interest', nextQuestionId: 'interest_q2' },
    ],
  },
  interest_q2: {
    id: 'interest_q2',
    section: 'Interest',
    question: 'Which school subject do you look forward to the most?',
    options: [
      { text: 'Math or Physics', value: 'STEM', category: 'interest', nextQuestionId: 'interest_q3' },
      { text: 'Art, Music, or English', value: 'Arts', category: 'interest', nextQuestionId: 'interest_q3' },
      { text: 'Biology or Chemistry', value: 'Life Sciences', category: 'interest', nextQuestionId: 'interest_q3' },
      { text: 'History or Social Studies', value: 'Humanities', category: 'interest', nextQuestionId: 'interest_q3' },
    ],
  },
  interest_q3: {
    id: 'interest_q3',
    section: 'Interest',
    question: 'What kind of TV show or movie genre do you prefer?',
    options: [
      { text: 'Sci-Fi or documentaries that explain how things work', value: 'Sci-Fi/Doc', category: 'interest', nextQuestionId: 'interest_q4' },
      { text: 'Dramas, comedies, or fantasy with rich stories', value: 'Drama/Fantasy', category: 'interest', nextQuestionId: 'interest_q4' },
      { text: 'Medical dramas or nature documentaries', value: 'Medical/Nature', category: 'interest', nextQuestionId: 'interest_q4' },
      { text: 'News, political thrillers, or competition shows', value: 'News/Competition', category: 'interest', nextQuestionId: 'interest_q4' },
    ],
  },
  interest_q4: {
    id: 'interest_q4',
    section: 'Interest',
    question: 'When you read for fun, what do you pick up?',
    isMultiSelect: true,
    description: 'Select all that apply.',
    options: [
      { text: 'How-to guides or tech manuals', value: 'How-to', category: 'interest' },
      { text: 'Fiction novels or poetry', value: 'Fiction', category: 'interest' },
      { text: 'Non-fiction books about science or history', value: 'Non-fiction', category: 'interest' },
      { text: 'Biographies of successful people or magazines', value: 'Biographies', category: 'interest' },
      { text: 'I don\'t really read for fun', value: 'No Reading', category: 'interest', nextQuestionId: 'interest_q5' },
    ],
  },
   interest_q5: {
    id: 'interest_q5',
    section: 'Interest',
    question: 'If you were to start a club, what would it be about?',
    options: [
      { text: 'A coding or robotics club', value: 'Coding Club', category: 'interest', nextQuestionId: 'interest_q6' },
      { text: 'A drama or band club', value: 'Arts Club', category: 'interest', nextQuestionId: 'interest_q6' },
      { text: 'A science or debate club', value: 'Science Club', category: 'interest', nextQuestionId: 'interest_q6' },
      { text: 'A student government or volunteering club', value: 'Social Club', category: 'interest', nextQuestionId: 'interest_q6' },
    ],
  },
  interest_q6: {
    id: 'interest_q6',
    section: 'Interest',
    question: 'Which of these activities sounds most appealing?',
    options: [
      { text: 'Solving a complex logic puzzle', value: 'Puzzles', category: 'interest', nextQuestionId: 'interest_q7' },
      { text: 'Designing a poster for an event', value: 'Design', category: 'interest', nextQuestionId: 'interest_q7' },
      { text: 'Conducting a science experiment', value: 'Experiments', category: 'interest', nextQuestionId: 'interest_q7' },
      { text: 'Persuading someone to agree with your point of view', value: 'Persuasion', category: 'interest', nextQuestionId: 'interest_q7' },
    ],
  },
  interest_q7: {
    id: 'interest_q7',
    section: 'Interest',
    question: 'If you were on YouTube, what kind of content would you create?',
    isMultiSelect: true,
    description: 'Select all that apply.',
    options: [
      { text: 'Tech reviews or coding tutorials', value: 'Tech Content', category: 'interest' },
      { text: 'Short films or animated stories', value: 'Creative Content', category: 'interest' },
      { text: 'Educational videos explaining scientific concepts', value: 'Educational Content', category: 'interest' },
      { text: 'Commentary on current events or interviews', value: 'Commentary', category: 'interest' },
      { text: 'I would not create content', value: 'No Content', category: 'interest', nextQuestionId: 'interest_q8'},
    ],
  },
  interest_q8: {
    id: 'interest_q8',
    section: 'Interest',
    question: 'Which role in a group project do you naturally take on?',
    options: [
      { text: 'The one who figures out the technical stuff', value: 'Technical Lead', category: 'interest', nextQuestionId: 'interest_q9' },
      { text: 'The one who makes the presentation look amazing', value: 'Presenter', category: 'interest', nextQuestionId: 'interest_q9' },
      { text: 'The one who does the deep research and fact-checking', value: 'Researcher', category: 'interest', nextQuestionId: 'interest_q9' },
      { text: 'The one who organizes the team and keeps everyone on track', value: 'Leader', category: 'interest', nextQuestionId: 'interest_q9' },
    ],
  },
  interest_q9: {
    id: 'interest_q9',
    section: 'Interest',
    question: 'What kind of problems do you enjoy solving?',
    options: [
      { text: 'Problems with clear, logical solutions (like math problems)', value: 'Logical Problems', category: 'interest', nextQuestionId: 'interest_q10' },
      { text: 'Open-ended problems with many possible creative solutions', value: 'Creative Problems', category: 'interest', nextQuestionId: 'interest_q10' },
      { text: 'Problems that help you understand the world better', value: 'Understanding Problems', category: 'interest', nextQuestionId: 'interest_q10' },
      { text: 'Problems that involve helping people or improving a system', value: 'People Problems', category: 'interest', nextQuestionId: 'interest_q10' },
    ],
  },
  interest_q10: {
    id: 'interest_q10',
    section: 'Interest',
    question: 'When you daydream, what are you thinking about?',
    options: [
      { text: 'A new invention or a better way to do something', value: 'Invention', category: 'interest', nextQuestionId: 'aptitude_q1' },
      { text: 'A story, a song, or a piece of art', value: 'Art', category: 'interest', nextQuestionId: 'aptitude_q1' },
      { text: 'A big question about the universe or life', value: 'Big Questions', category: 'interest', nextQuestionId: 'aptitude_q1' },
      { text: 'A plan to achieve a goal or make a difference', value: 'Planning', category: 'interest', nextQuestionId: 'aptitude_q1' },
    ],
  },
  
  // --- Section 2: Aptitude (10 questions) ---
  aptitude_q1: {
    id: 'aptitude_q1',
    section: 'Aptitude',
    question: 'Your computer is running slow. What\'s your first move?',
    options: [
      { text: 'Look up a step-by-step guide online and follow it carefully', value: 'Following Instructions', category: 'aptitude', nextQuestionId: 'aptitude_q2' },
      { text: 'Start disabling programs and changing settings to see what works', value: 'Experimenting', category: 'aptitude', nextQuestionId: 'aptitude_q2' },
      { text: 'Think about what changed recently and try to reverse it', value: 'Logical Deduction', category: 'aptitude', nextQuestionId: 'aptitude_q2' },
      { text: 'Ask a friend who is good with computers for help', value: 'Collaboration', category: 'aptitude', nextQuestionId: 'aptitude_q2' },
    ],
  },
  aptitude_q2: {
    id: 'aptitude_q2',
    section: 'Aptitude',
    question: 'You have to explain a complex topic to a classmate. How do you do it?',
    options: [
      { text: 'Create a visual diagram or drawing', value: 'Visual Communication', category: 'aptitude', nextQuestionId: 'aptitude_q3' },
      { text: 'Use a story or a real-world analogy', value: 'Storytelling', category: 'aptitude', nextQuestionId: 'aptitude_q3' },
      { text: 'Break it down into a logical, step-by-step list', value: 'Systematic explanation', category: 'aptitude', nextQuestionId: 'aptitude_q3' },
      { text: 'Have a back-and-forth conversation, answering their questions', value: 'Dialogue', category: 'aptitude', nextQuestionId: 'aptitude_q3' },
    ],
  },
  aptitude_q3: {
    id: 'aptitude_q3',
    section: 'Aptitude',
    question: 'You are given a pile of random data (e.g., your classmates\' favorite foods). What do you do?',
    options: [
      { text: 'Organize it into categories and make a chart or graph', value: 'Data Organization', category: 'aptitude', nextQuestionId: 'aptitude_q4' },
      { text: 'Look for unexpected patterns or connections', value: 'Pattern Recognition', category: 'aptitude', nextQuestionId: 'aptitude_q4' },
      { text: 'Try to calculate statistics like averages or percentages', value: 'Statistical Analysis', category: 'aptitude', nextQuestionId: 'aptitude_q4' },
      { text: 'Not much, numbers and data aren\'t really my thing', value: 'Data Aversion', category: 'aptitude', nextQuestionId: 'aptitude_q4' },
    ],
  },
  aptitude_q4: {
    id: 'aptitude_q4',
    section: 'Aptitude',
    question: 'You have to memorize a long list of facts for a test. What\'s your strategy?',
    options: [
      { text: 'Create flashcards and drill them over and over', value: 'Rote Memorization', category: 'aptitude', nextQuestionId: 'aptitude_q5' },
      { text: 'Turn the facts into a song or a story', value: 'Mnemonic Devices', category: 'aptitude', nextQuestionId: 'aptitude_q5' },
      { text: 'Understand the "why" behind each fact to connect them', value: 'Conceptual Understanding', category: 'aptitude', nextQuestionId: 'aptitude_q5' },
      { text: 'Study with a friend and quiz each other', value: 'Social Learning', category: 'aptitude', nextQuestionId: 'aptitude_q5' },
    ],
  },
  aptitude_q5: {
    id: 'aptitude_q5',
    section: 'Aptitude',
    question: 'When assembling furniture from a kit, you are most likely to:',
    options: [
      { text: 'Follow the instruction manual picture by picture, step by step', value: 'Instruction Following', category: 'aptitude', nextQuestionId: 'aptitude_q6' },
      { text: 'Glance at the final picture and figure it out on my own', value: 'Intuitive Building', category: 'aptitude', nextQuestionId: 'aptitude_q6' },
      { text: 'Organize all the pieces and screws before starting', value: 'Systematic Planning', category: 'aptitude', nextQuestionId: 'aptitude_q6' },
      { text: 'Build it with a friend or family member', value: 'Teamwork', category: 'aptitude', nextQuestionId: 'aptitude_q6' },
    ],
  },
  aptitude_q6: {
    id: 'aptitude_q6',
    section: 'Aptitude',
    question: 'You notice a small detail that is out of place. How do you feel?',
    options: [
      { text: 'Satisfied. I have a good eye for detail.', value: 'Detail-Oriented', category: 'aptitude', nextQuestionId: 'aptitude_q7' },
      { text: 'Bothered. It needs to be fixed immediately.', value: 'Precision-focused', category: 'aptitude', nextQuestionId: 'aptitude_q7' },
      { text: 'Curious. I wonder why it is out of place.', value: 'Inquisitive', category: 'aptitude', nextQuestionId: 'aptitude_q7' },
      { text: 'Indifferent. I rarely notice small details.', value: 'Big-Picture', category: 'aptitude', nextQuestionId: 'aptitude_q7' },
    ],
  },
  aptitude_q7: {
    id: 'aptitude_q7',
    section: 'Aptitude',
    question: 'Which of these tasks feels easiest for you?',
    options: [
      { text: 'Writing a persuasive essay', value: 'Writing', category: 'aptitude', nextQuestionId: 'aptitude_q8' },
      { text: 'Solving a complex math equation', value: 'Math', category: 'aptitude', nextQuestionId: 'aptitude_q8' },
      { text: 'Giving a presentation to the class', value: 'Public Speaking', category: 'aptitude', nextQuestionId: 'aptitude_q8' },
      { text: 'Building a 3D model with your hands', value: 'Manual Dexterity', category: 'aptitude', nextQuestionId: 'aptitude_q8' },
    ],
  },
  aptitude_q8: {
    id: 'aptitude_q8',
    section: 'Aptitude',
    question: 'A friend is upset. What is your first instinct?',
    options: [
      { text: 'To listen to them and offer emotional support', value: 'Empathy', category: 'aptitude', nextQuestionId: 'aptitude_q9' },
      { text: 'To help them think of a logical plan to solve their problem', value: 'Problem-Solving', category: 'aptitude', nextQuestionId: 'aptitude_q9' },
      { text: 'To distract them with a fun activity', value: 'Diversion', category: 'aptitude', nextQuestionId: 'aptitude_q9' },
      { text: 'To give them space until they are ready to talk', value: 'Patience', category: 'aptitude', nextQuestionId: 'aptitude_q9' },
    ],
  },
  aptitude_q9: {
    id: 'aptitude_q9',
    section: 'Aptitude',
    question: 'How do you react when you encounter a major setback on a project?',
    options: [
      { text: 'I get frustrated, but then I focus on finding a workaround.', value: 'Resilience', category: 'aptitude', nextQuestionId: 'aptitude_q10' },
      { text: 'I analyze what went wrong to avoid it in the future.', value: 'Analytical', category: 'aptitude', nextQuestionId: 'aptitude_q10' },
      { text: 'I ask for help or other opinions on how to move forward.', value: 'Collaborative Problem-Solving', category: 'aptitude', nextQuestionId: 'aptitude_q10' },
      { text: 'I feel discouraged and might want to give up for a bit.', value: 'Discouraged', category: 'aptitude', nextQuestionId: 'aptitude_q10' },
    ],
  },
  aptitude_q10: {
    id: 'aptitude_q10',
    section: 'Aptitude',
    question: 'You have a long list of tasks to do. How do you approach it?',
    isMultiSelect: true,
    description: 'Select all that apply.',
    options: [
      { text: 'I prioritize the most important or urgent tasks first.', value: 'Prioritization', category: 'aptitude' },
      { text: 'I break down large tasks into smaller, manageable steps.', value: 'Task Decomposition', category: 'aptitude' },
      { text: 'I estimate how long each task will take and make a schedule.', value: 'Time Management', category: 'aptitude' },
      { text: 'I just start with the easiest one to get some momentum.', value: 'Momentum Building', category: 'aptitude', nextQuestionId: 'personality_q1' },
    ],
  },

  // --- Section 3: Personality (10 questions) ---
  personality_q1: {
    id: 'personality_q1',
    section: 'Personality',
    question: 'At a party, you are most likely to be found...',
    options: [
      { text: 'In the center of a large group, telling stories.', value: 'Extrovert', category: 'personality', nextQuestionId: 'personality_q2' },
      { text: 'Having a deep conversation with one or two people.', value: 'Introvert', category: 'personality', nextQuestionId: 'personality_q2' },
      { text: 'Observing people from the sidelines.', value: 'Observer', category: 'personality', nextQuestionId: 'personality_q2' },
      { text: 'Floating between different groups.', value: 'Ambivert', category: 'personality', nextQuestionId: 'personality_q2' },
    ],
  },
  personality_q2: {
    id: 'personality_q2',
    section: 'Personality',
    question: 'When making a decision, you rely more on...',
    options: [
      { text: 'Logic and objective facts.', value: 'Thinking', category: 'personality', nextQuestionId: 'personality_q3' },
      { text: 'Your gut feelings and how it will affect people.', value: 'Feeling', category: 'personality', nextQuestionId: 'personality_q3' },
      { text: 'What has worked for you in the past.', value: 'Experience', category: 'personality', nextQuestionId: 'personality_q3' },
      { text: 'Advice from people you trust.', value: 'Counsel', category: 'personality', nextQuestionId: 'personality_q3' },
    ],
  },
  personality_q3: {
    id: 'personality_q3',
    section: 'Personality',
    question: 'Do you prefer to have a plan, or do you like to keep your options open?',
    options: [
      { text: 'I need a detailed plan. I like to know what\'s coming.', value: 'Planner', category: 'personality', nextQuestionId: 'personality_q4' },
      { text: 'I prefer to be spontaneous and adaptable.', value: 'Spontaneous', category: 'personality', nextQuestionId: 'personality_q4' },
      { text: 'I like a general plan, but with room for flexibility.', value: 'Flexible Planner', category: 'personality', nextQuestionId: 'personality_q4' },
      { text: 'I go with the flow and see where it takes me.', value: 'Go-with-the-flow', category: 'personality', nextQuestionId: 'personality_q4' },
    ],
  },
  personality_q4: {
    id: 'personality_q4',
    section: 'Personality',
    question: 'How do you handle stress?',
    isMultiSelect: true,
    description: 'Select all that apply.',
    options: [
      { text: 'I tackle the source of the stress head-on.', value: 'Confrontational', category: 'personality' },
      { text: 'I need some alone time to recharge.', value: 'Solitary', category: 'personality' },
      { text: 'I talk about it with friends or family.', value: 'Social', category: 'personality' },
      { text: 'I engage in a hobby or physical activity to unwind.', value: 'Active', category: 'personality', nextQuestionId: 'personality_q5' },
    ],
  },
  personality_q5: {
    id: 'personality_q5',
    section: 'Personality',
    question: 'Are you more focused on the present moment or the future possibilities?',
    options: [
      { text: 'The present. I focus on what is real and tangible right now.', value: 'Sensing', category: 'personality', nextQuestionId: 'personality_q6' },
      { text: 'The future. I love thinking about ideas and possibilities.', value: 'Intuitive', category: 'personality', nextQuestionId: 'personality_q6' },
      { text: 'A healthy mix of both.', value: 'Balanced', category: 'personality', nextQuestionId: 'personality_q6' },
      { text: 'The past. I learn from history and experience.', value: 'Reflective', category: 'personality', nextQuestionId: 'personality_q6' },
    ],
  },
  personality_q6: {
    id: 'personality_q6',
    section: 'Personality',
    question: 'Which statement describes you better?',
    options: [
      { text: 'I\'m naturally curious and love to learn new things.', value: 'Curious', category: 'personality', nextQuestionId: 'personality_q7' },
      { text: 'I\'m very disciplined and focused on my goals.', value: 'Disciplined', category: 'personality', nextQuestionId: 'personality_q7' },
    ],
  },
  personality_q7: {
    id: 'personality_q7',
    section: 'Personality',
    question: 'How comfortable are you with change?',
    options: [
      { text: 'I love it! Change is exciting.', value: 'Change-Embracing', category: 'personality', nextQuestionId: 'personality_q8' },
      { text: 'I prefer things to be stable and predictable.', value: 'Stability-Seeking', category: 'personality', nextQuestionId: 'personality_q8' },
      { text: 'I can adapt, but it takes me a little while to adjust.', value: 'Adaptable', category: 'personality', nextQuestionId: 'personality_q8' },
      { text: 'It depends on the change.', value: 'Contextual', category: 'personality', nextQuestionId: 'personality_q8' },
    ],
  },
  personality_q8: {
    id: 'personality_q8',
    section: 'Personality',
    question: 'You see a problem in your community. What are you most likely to do?',
    options: [
      { text: 'Research the problem thoroughly to understand its root causes.', value: 'Analyst', category: 'personality', nextQuestionId: 'personality_q9' },
      { text: 'Organize a group of people to take action.', value: 'Organizer', category: 'personality', nextQuestionId: 'personality_q9' },
      { text: 'Come up with a creative, new solution nobody has thought of.', value: 'Innovator', category: 'personality', nextQuestionId: 'personality_q9' },
      { text: 'Provide direct, hands-on help to those affected.', value: 'Helper', category: 'personality', nextQuestionId: 'personality_q9' },
    ],
  },
  personality_q9: {
    id: 'personality_q9',
    section: 'Personality',
    question: 'Are you more of an optimist or a realist?',
    options: [
      { text: 'An optimist. I always believe things will work out for the best.', value: 'Optimist', category: 'personality', nextQuestionId: 'personality_q10' },
      { text: 'A realist. I see things as they are, good and bad.', value: 'Realist', category: 'personality', nextQuestionId: 'personality_q10' },
      { text: 'A skeptical optimist. I hope for the best but prepare for the worst.', value: 'Skeptical Optimist', category: 'personality', nextQuestionId: 'personality_q10' },
      { text: 'A pessimist. I tend to expect things to go wrong.', value: 'Pessimist', category: 'personality', nextQuestionId: 'personality_q10' },
    ],
  },
  personality_q10: {
    id: 'personality_q10',
    section: 'Personality',
    question: 'Which word best describes you?',
    isMultiSelect: true,
    description: 'Select up to three.',
    options: [
      { text: 'Analytical', value: 'Analytical', category: 'personality' },
      { text: 'Creative', value: 'Creative', category: 'personality' },
      { text: 'Empathetic', value: 'Empathetic', category: 'personality' },
      { text: 'Driven', value: 'Driven', category: 'personality', nextQuestionId: 'values_q1' },
    ],
  },

  // --- Section 4: Values (10 questions) ---
  values_q1: {
    id: 'values_q1',
    section: 'Values',
    question: 'Which of these is most important to you in a future job?',
    options: [
      { text: 'High salary and financial security', value: 'Salary', category: 'value', nextQuestionId: 'values_q2' },
      { text: 'Making a positive difference in the world', value: 'Impact', category: 'value', nextQuestionId: 'values_q2' },
      { text: 'Having a good work-life balance', value: 'Work-Life Balance', category: 'value', nextQuestionId: 'values_q2' },
      { text: 'The opportunity for continuous learning and growth', value: 'Growth', category: 'value', nextQuestionId: 'values_q2' },
    ],
  },
  values_q2: {
    id: 'values_q2',
    section: 'Values',
    question: 'I would rather work in a role that is...',
    options: [
      { text: 'Stable and secure, even if it\'s less exciting.', value: 'Stability', category: 'value', nextQuestionId: 'values_q3' },
      { text: 'Challenging and risky, with a higher potential for reward.', value: 'Challenge', category: 'value', nextQuestionId: 'values_q3' },
      { text: 'Creative and allows for a lot of self-expression.', value: 'Creativity', category: 'value', nextQuestionId: 'values_q3' },
      { text: 'Collaborative and team-oriented.', value: 'Teamwork', category: 'value', nextQuestionId: 'values_q3' },
    ],
  },
  values_q3: {
    id: 'values_q3',
    section: 'Values',
    question: 'How important is having prestige or a well-regarded title in your career?',
    options: [
      { text: 'Very important. I want to be recognized as an expert.', value: 'Prestige', category: 'value', nextQuestionId: 'values_q4' },
      { text: 'Somewhat important, but not a top priority.', value: 'Some Prestige', category: 'value', nextQuestionId: 'values_q4' },
      { text: 'Not important at all. I care more about the work itself.', value: 'No Prestige', category: 'value', nextQuestionId: 'values_q4' },
      { text: 'I care more about respect from my peers than a public title.', value: 'Peer Respect', category: 'value', nextQuestionId: 'values_q4' },
    ],
  },
  values_q4: {
    id: 'values_q4',
    section: 'Values',
    question: 'Which work environment would you prefer?',
    options: [
      { text: 'A fast-paced, competitive environment.', value: 'Competitive Environment', category: 'value', nextQuestionId: 'values_q5' },
      { text: 'A relaxed, supportive, and friendly environment.', value: 'Supportive Environment', category: 'value', nextQuestionId: 'values_q5' },
      { text: 'A quiet, independent environment where I can focus.', value: 'Independent Environment', category: 'value', nextQuestionId: 'values_q5' },
      { text: 'A highly innovative environment where ideas are always changing.', value: 'Innovative Environment', category: 'value', nextQuestionId: 'values_q5' },
    ],
  },
  values_q5: {
    id: 'values_q5',
    section: 'Values',
    question: 'How important is it for you to be a leader in your career?',
    options: [
      { text: 'Very important. I want to lead teams and make big decisions.', value: 'Leadership', category: 'value', nextQuestionId: 'values_q6' },
      { text: 'I\'d like to be a leader eventually, but I want to be an expert first.', value: 'Future Leadership', category: 'value', nextQuestionId: 'values_q6' },
      { text: 'I have no desire to be a manager; I prefer being an individual contributor.', value: 'Individual Contributor', category: 'value', nextQuestionId: 'values_q6' },
      { text: 'I like leading on a project basis, but not managing people full-time.', value: 'Project Leadership', category: 'value', nextQuestionId: 'values_q6' },
    ],
  },
  values_q6: {
    id: 'values_q6',
    section: 'Values',
    question: 'It\'s more important for my work to be...',
    options: [
      { text: 'Interesting and engaging.', value: 'Interesting', category: 'value', nextQuestionId: 'values_q7' },
      { text: 'Well-paid and secure.', value: 'Secure', category: 'value', nextQuestionId: 'values_q7' },
    ],
  },
  values_q7: {
    id: 'values_q7',
    section: 'Values',
    question: 'How much variety do you need in your daily work?',
    options: [
      { text: 'A lot! I get bored doing the same thing every day.', value: 'Variety', category: 'value', nextQuestionId: 'values_q8' },
      { text: 'I prefer a predictable routine.', value: 'Routine', category: 'value', nextQuestionId: 'values_q8' },
      { text: 'A good balance between routine tasks and new challenges.', value: 'Balance', category: 'value', nextQuestionId: 'values_q8' },
      { text: 'I don\'t mind routine as long as the work is meaningful.', value: 'Meaningful Routine', category: 'value', nextQuestionId: 'values_q8' },
    ],
  },
  values_q8: {
    id: 'values_q8',
    section: 'Values',
    question: 'Would you be willing to work long hours for a job you are passionate about?',
    options: [
      { text: 'Absolutely. If I love it, it doesn\'t feel like work.', value: 'Passion-Driven', category: 'value', nextQuestionId: 'values_q9' },
      { text: 'Sometimes, but my personal time is very important to me.', value: 'Balance-Driven', category: 'value', nextQuestionId: 'values_q9' },
      { text: 'No, a job is a job. My life outside of work comes first.', value: 'Work-to-Live', category: 'value', nextQuestionId: 'values_q9' },
      { text: 'Only if there is a clear and significant reward (like a promotion).', value: 'Reward-Driven', category: 'value', nextQuestionId: 'values_q9' },
    ],
  },
  values_q9: {
    id: 'values_q9',
    section: 'Values',
    question: 'How important is physical activity or movement in your ideal job?',
    options: [
      { text: 'Very important. I can\'t sit at a desk all day.', value: 'Active Job', category: 'value', nextQuestionId: 'values_q10' },
      { text: 'I prefer a desk job where I can focus mentally.', value: 'Desk Job', category: 'value', nextQuestionId: 'values_q10' },
      { text: 'A mix of both would be ideal.', value: 'Mixed Activity', category: 'value', nextQuestionId: 'values_q10' },
      { text: 'Not important at all.', value: 'Activity Not Important', category: 'value', nextQuestionId: 'values_q10' },
    ],
  },
  values_q10: {
    id: 'values_q10',
    section: 'Values',
    question: 'I feel most successful when I...',
    isMultiSelect: true,
    description: 'Select all that apply.',
    options: [
      { text: '...master a difficult skill.', value: 'Mastery', category: 'value' },
      { text: '...help someone else succeed.', value: 'Helping', category: 'value' },
      { text: '...create something new and beautiful.', value: 'Creating', category: 'value' },
      { text: '...win a competition or achieve a difficult goal.', value: 'Winning', category: 'value', nextQuestionId: 'awareness_q1' },
    ],
  },

  // --- Section 5: Awareness (10 questions) ---
  awareness_q1: {
    id: 'awareness_q1',
    section: 'Awareness',
    question: 'Which of these job titles have you heard of before?',
    description: 'Select all that you recognize.',
    isMultiSelect: true,
    options: [
      { text: 'UX Designer', value: 'UX Designer', category: 'awareness' },
      { text: 'Data Scientist', value: 'Data Scientist', category: 'awareness' },
      { text: 'Supply Chain Manager', value: 'Supply Chain Manager', category: 'awareness' },
      { text: 'Nurse Practitioner', value: 'Nurse Practitioner', category: 'awareness' },
      { text: 'None of these', value: 'None', category: 'awareness', nextQuestionId: 'awareness_q2' },
    ],
  },
  awareness_q2: {
    id: 'awareness_q2',
    section: 'Awareness',
    question: 'What do you think a "Software Engineer" does most of their day?',
    options: [
      { text: 'Writes code and builds applications.', value: 'Correct', category: 'awareness', nextQuestionId: 'awareness_q3' },
      { text: 'Fixes computers and hardware.', value: 'Incorrect', category: 'awareness', nextQuestionId: 'awareness_q3' },
      { text: 'Manages the company\'s website content.', value: 'Incorrect', category: 'awareness', nextQuestionId: 'awareness_q3' },
      { text: 'I have no idea.', value: 'Unsure', category: 'awareness', nextQuestionId: 'awareness_q3' },
    ],
  },
  awareness_q3: {
    id: 'awareness_q3',
    section: 'Awareness',
    question: 'Which of these fields do you think has the highest potential for job growth in the next 10 years?',
    options: [
      { text: 'Technology and Artificial Intelligence', value: 'High Growth', category: 'awareness', nextQuestionId: 'awareness_q4' },
      { text: 'Traditional Manufacturing', value: 'Low Growth', category: 'awareness', nextQuestionId: 'awareness_q4' },
      { text: 'Healthcare for an aging population', value: 'High Growth', category: 'awareness', nextQuestionId: 'awareness_q4' },
      { text: 'Print Journalism', value: 'Low Growth', category: 'awareness', nextQuestionId: 'awareness_q4' },
    ],
  },
  awareness_q4: {
    id: 'awareness_q4',
    section: 'Awareness',
    question: 'Do you know what "soft skills" are in the context of a job?',
    options: [
      { text: 'Yes (e.g., communication, teamwork)', value: 'Yes', category: 'awareness', nextQuestionId: 'awareness_q5' },
      { text: 'No, I\'m not sure what that means.', value: 'No', category: 'awareness', nextQuestionId: 'awareness_q5' },
      { text: 'I have a vague idea.', value: 'Vague', category: 'awareness', nextQuestionId: 'awareness_q5' },
    ],
  },
  awareness_q5: {
    id: 'awareness_q5',
    section: 'Awareness',
    question: 'Have you ever talked to someone about their job to learn what they do?',
    options: [
      { text: 'Yes, I\'ve interviewed a family member or friend.', value: 'Yes', category: 'awareness', nextQuestionId: 'awareness_q6' },
      { text: 'Yes, at a career fair or school event.', value: 'Yes', category: 'awareness', nextQuestionId: 'awareness_q6' },
      { text: 'No, I haven\'t had the opportunity.', value: 'No', category: 'awareness', nextQuestionId: 'awareness_q6' },
      { text: 'No, it never occurred to me.', value: 'No', category: 'awareness', nextQuestionId: 'awareness_q6' },
    ],
  },
  awareness_q6: {
    id: 'awareness_q6',
    section: 'Awareness',
    question: 'Which career path do you think generally requires the most years of university education?',
    options: [
      { text: 'Graphic Designer', value: 'Less', category: 'awareness', nextQuestionId: 'awareness_q7' },
      { text: 'Physician / Doctor', value: 'Most', category: 'awareness', nextQuestionId: 'awareness_q7' },
      { text: 'Electrician', value: 'Less', category: 'awareness', nextQuestionId: 'awareness_q7' },
      { text: 'Marketing Manager', value: 'Less', category: 'awareness', nextQuestionId: 'awareness_q7' },
    ],
  },
  awareness_q7: {
    id: 'awareness_q7',
    section: 'Awareness',
    question: 'Are you aware of careers that do not require a 4-year university degree but require specialized training (e.g., trades)?',
    options: [
      { text: 'Yes, like plumbers, welders, etc.', value: 'Yes', category: 'awareness', nextQuestionId: 'awareness_q8' },
      { text: 'I\'ve heard of them, but don\'t know much.', value: 'Vague', category: 'awareness', nextQuestionId: 'awareness_q8' },
      { text: 'No, I thought university was the only path to a good career.', value: 'No', category: 'awareness', nextQuestionId: 'awareness_q8' },
    ],
  },
  awareness_q8: {
    id: 'awareness_q8',
    section: 'Awareness',
    question: 'How do you currently explore potential career paths?',
    isMultiSelect: true,
    description: 'Select all that apply.',
    options: [
      { text: 'Talking to school counselors, teachers, or parents', value: 'Counselors', category: 'awareness' },
      { text: 'Searching and reading online', value: 'Online Research', category: 'awareness' },
      { text: 'Watching videos or documentaries about jobs', value: 'Videos', category: 'awareness' },
      { text: 'I\'m not actively exploring careers right now', value: 'Not Exploring', category: 'awareness', nextQuestionId: 'awareness_q9' },
    ],
  },
  awareness_q9: {
    id: 'awareness_q9',
    section: 'Awareness',
    question: 'Do you have a dream job in mind right now?',
    options: [
      { text: 'Yes, I have a very specific goal.', value: 'Specific Dream Job', category: 'awareness', nextQuestionId: 'awareness_q10' },
      { text: 'I have a few ideas I\'m considering.', value: 'A Few Ideas', category: 'awareness', nextQuestionId: 'awareness_q10' },
      { text: 'Not really, I\'m open to anything.', value: 'Open', category: 'awareness', nextQuestionId: 'awareness_q10' },
      { text: 'No, and it\'s starting to worry me.', value: 'Worried', category: 'awareness', nextQuestionId: 'awareness_q10' },
    ],
  },
  awareness_q10: {
    id: 'awareness_q10',
    section: 'Awareness',
    question: 'What is your biggest question or concern about choosing a career?',
    options: [
      { text: 'Will I make enough money?', value: 'Concern - Salary', category: 'awareness' },
      { text: 'What if I pick the wrong one and I\'m unhappy?', value: 'Concern - Unhappiness', category: 'awareness' },
      { text: 'Will I be good enough to succeed?', value: 'Concern - Skill', category: 'awareness' },
      { text: 'How do I even get started on a particular path?', value: 'Concern - Getting Started', category: 'awareness' },
    ],
  },

};
