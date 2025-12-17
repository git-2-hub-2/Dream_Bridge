
export type QuizOption = {
  text: string;
  value: string;
  category: 'interest' | 'skill' | 'personality' | 'learningStyle' | 'value' | 'aptitude' | 'awareness' | 'none';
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
      { text: 'Building a cool project (like a robot or a website)', value: 'Building', category: 'interest' },
      { text: 'Getting lost in a creative activity (drawing, writing music)', value: 'Creating', category: 'interest' },
      { text: 'Exploring nature or a science museum', value: 'Exploring', category: 'interest' },
      { text: 'Organizing a fun event for friends', value: 'Organizing', category: 'interest' },
    ],
  },
  interest_q2: {
    id: 'interest_q2',
    section: 'Interest',
    question: 'Which school subject do you look forward to the most?',
    options: [
      { text: 'Math or Physics', value: 'STEM', category: 'interest' },
      { text: 'Art, Music, or English', value: 'Arts', category: 'interest' },
      { text: 'Biology or Chemistry', value: 'Life Sciences', category: 'interest' },
      { text: 'History or Social Studies', value: 'Humanities', category: 'interest' },
    ],
  },
  interest_q3: {
    id: 'interest_q3',
    section: 'Interest',
    question: 'What kind of TV show or movie genre do you prefer?',
    options: [
      { text: 'Sci-Fi or documentaries that explain how things work', value: 'Sci-Fi/Doc', category: 'interest' },
      { text: 'Dramas, comedies, or fantasy with rich stories', value: 'Drama/Fantasy', category: 'interest' },
      { text: 'Medical dramas or nature documentaries', value: 'Medical/Nature', category: 'interest' },
      { text: 'News, political thrillers, or competition shows', value: 'News/Competition', category: 'interest' },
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
      { text: 'I don\'t really read for fun', value: 'No Reading', category: 'interest' },
    ],
  },
   interest_q5: {
    id: 'interest_q5',
    section: 'Interest',
    question: 'If you were to start a club, what would it be about?',
    options: [
      { text: 'A coding or robotics club', value: 'Coding Club', category: 'interest' },
      { text: 'A drama or band club', value: 'Arts Club', category: 'interest' },
      { text: 'A science or debate club', value: 'Science Club', category: 'interest' },
      { text: 'A student government or volunteering club', value: 'Social Club', category: 'interest' },
    ],
  },
  interest_q6: {
    id: 'interest_q6',
    section: 'Interest',
    question: 'Which of these activities sounds most appealing?',
    options: [
      { text: 'Solving a complex logic puzzle', value: 'Puzzles', category: 'interest' },
      { text: 'Designing a poster for an event', value: 'Design', category: 'interest' },
      { text: 'Conducting a science experiment', value: 'Experiments', category: 'interest' },
      { text: 'Persuading someone to agree with your point of view', value: 'Persuasion', category: 'interest' },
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
      { text: 'I would not create content', value: 'No Content', category: 'interest'},
    ],
  },
  interest_q8: {
    id: 'interest_q8',
    section: 'Interest',
    question: 'Which role in a group project do you naturally take on?',
    options: [
      { text: 'The one who figures out the technical stuff', value: 'Technical Lead', category: 'interest' },
      { text: 'The one who makes the presentation look amazing', value: 'Presenter', category: 'interest' },
      { text: 'The one who does the deep research and fact-checking', value: 'Researcher', category: 'interest' },
      { text: 'The one who organizes the team and keeps everyone on track', value: 'Leader', category: 'interest' },
    ],
  },
  interest_q9: {
    id: 'interest_q9',
    section: 'Interest',
    question: 'What kind of problems do you enjoy solving?',
    options: [
      { text: 'Problems with clear, logical solutions (like math problems)', value: 'Logical Problems', category: 'interest' },
      { text: 'Open-ended problems with many possible creative solutions', value: 'Creative Problems', category: 'interest' },
      { text: 'Problems that help you understand the world better', value: 'Understanding Problems', category: 'interest' },
      { text: 'Problems that involve helping people or improving a system', value: 'People Problems', category: 'interest' },
    ],
  },
  interest_q10: {
    id: 'interest_q10',
    section: 'Interest',
    question: 'When you daydream, what are you thinking about?',
    options: [
      { text: 'A new invention or a better way to do something', value: 'Invention', category: 'interest' },
      { text: 'A story, a song, or a piece of art', value: 'Art', category: 'interest' },
      { text: 'A big question about the universe or life', value: 'Big Questions', category: 'interest' },
      { text: 'A plan to achieve a goal or make a difference', value: 'Planning', category: 'interest' },
    ],
  },
  
  // --- Section 2: Aptitude (10 questions) ---
  aptitude_q1: {
    id: 'aptitude_q1',
    section: 'Aptitude',
    question: 'Your computer is running slow. What\'s your first move?',
    options: [
      { text: 'Look up a step-by-step guide online and follow it carefully', value: 'Following Instructions', category: 'aptitude' },
      { text: 'Start disabling programs and changing settings to see what works', value: 'Experimenting', category: 'aptitude' },
      { text: 'Think about what changed recently and try to reverse it', value: 'Logical Deduction', category: 'aptitude' },
      { text: 'Ask a friend who is good with computers for help', value: 'Collaboration', category: 'aptitude' },
    ],
  },
  aptitude_q2: {
    id: 'aptitude_q2',
    section: 'Aptitude',
    question: 'You have to explain a complex topic to a classmate. How do you do it?',
    options: [
      { text: 'Create a visual diagram or drawing', value: 'Visual Communication', category: 'aptitude' },
      { text: 'Use a story or a real-world analogy', value: 'Storytelling', category: 'aptitude' },
      { text: 'Break it down into a logical, step-by-step list', value: 'Systematic explanation', category: 'aptitude' },
      { text: 'Have a back-and-forth conversation, answering their questions', value: 'Dialogue', category: 'aptitude' },
    ],
  },
  aptitude_q3: {
    id: 'aptitude_q3',
    section: 'Aptitude',
    question: 'You are given a pile of random data (e.g., your classmates\' favorite foods). What do you do?',
    options: [
      { text: 'Organize it into categories and make a chart or graph', value: 'Data Organization', category: 'aptitude' },
      { text: 'Look for unexpected patterns or connections', value: 'Pattern Recognition', category: 'aptitude' },
      { text: 'Try to calculate statistics like averages or percentages', value: 'Statistical Analysis', category: 'aptitude' },
      { text: 'Not much, numbers and data aren\'t really my thing', value: 'Data Aversion', category: 'aptitude' },
    ],
  },
  aptitude_q4: {
    id: 'aptitude_q4',
    section: 'Aptitude',
    question: 'You have to memorize a long list of facts for a test. What\'s your strategy?',
    options: [
      { text: 'Create flashcards and drill them over and over', value: 'Rote Memorization', category: 'aptitude' },
      { text: 'Turn the facts into a song or a story', value: 'Mnemonic Devices', category: 'aptitude' },
      { text: 'Understand the "why" behind each fact to connect them', value: 'Conceptual Understanding', category: 'aptitude' },
      { text: 'Study with a friend and quiz each other', value: 'Social Learning', category: 'aptitude' },
    ],
  },
  aptitude_q5: {
    id: 'aptitude_q5',
    section: 'Aptitude',
    question: 'When assembling furniture from a kit, you are most likely to:',
    options: [
      { text: 'Follow the instruction manual picture by picture, step by step', value: 'Instruction Following', category: 'aptitude' },
      { text: 'Glance at the final picture and figure it out on my own', value: 'Intuitive Building', category: 'aptitude' },
      { text: 'Organize all the pieces and screws before starting', value: 'Systematic Planning', category: 'aptitude' },
      { text: 'Build it with a friend or family member', value: 'Teamwork', category: 'aptitude' },
    ],
  },
  aptitude_q6: {
    id: 'aptitude_q6',
    section: 'Aptitude',
    question: 'You notice a small detail that is out of place. How do you feel?',
    options: [
      { text: 'Satisfied. I have a good eye for detail.', value: 'Detail-Oriented', category: 'aptitude' },
      { text: 'Bothered. It needs to be fixed immediately.', value: 'Precision-focused', category: 'aptitude' },
      { text: 'Curious. I wonder why it is out of place.', value: 'Inquisitive', category: 'aptitude' },
      { text: 'Indifferent. I rarely notice small details.', value: 'Big-Picture', category: 'aptitude' },
    ],
  },
  aptitude_q7: {
    id: 'aptitude_q7',
    section: 'Aptitude',
    question: 'Which of these tasks feels easiest for you?',
    options: [
      { text: 'Writing a persuasive essay', value: 'Writing', category: 'aptitude' },
      { text: 'Solving a complex math equation', value: 'Math', category: 'aptitude' },
      { text: 'Giving a presentation to the class', value: 'Public Speaking', category: 'aptitude' },
      { text: 'Building a 3D model with your hands', value: 'Manual Dexterity', category: 'aptitude' },
    ],
  },
  aptitude_q8: {
    id: 'aptitude_q8',
    section: 'Aptitude',
    question: 'A friend is upset. What is your first instinct?',
    options: [
      { text: 'To listen to them and offer emotional support', value: 'Empathy', category: 'aptitude' },
      { text: 'To help them think of a logical plan to solve their problem', value: 'Problem-Solving', category: 'aptitude' },
      { text: 'To distract them with a fun activity', value: 'Diversion', category: 'aptitude' },
      { text: 'To give them space until they are ready to talk', value: 'Patience', category: 'aptitude' },
    ],
  },
  aptitude_q9: {
    id: 'aptitude_q9',
    section: 'Aptitude',
    question: 'How do you react when you encounter a major setback on a project?',
    options: [
      { text: 'I get frustrated, but then I focus on finding a workaround.', value: 'Resilience', category: 'aptitude' },
      { text: 'I analyze what went wrong to avoid it in the future.', value: 'Analytical', category: 'aptitude' },
      { text: 'I ask for help or other opinions on how to move forward.', value: 'Collaborative Problem-Solving', category: 'aptitude' },
      { text: 'I feel discouraged and might want to give up for a bit.', value: 'Discouraged', category: 'aptitude' },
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
      { text: 'I just start with the easiest one to get some momentum.', value: 'Momentum Building', category: 'aptitude' },
    ],
  },

  // --- Section 3: Personality (10 questions) ---
  personality_q1: {
    id: 'personality_q1',
    section: 'Personality',
    question: 'At a party, you are most likely to be found...',
    options: [
      { text: 'In the center of a large group, telling stories.', value: 'Extrovert', category: 'personality' },
      { text: 'Having a deep conversation with one or two people.', value: 'Introvert', category: 'personality' },
      { text: 'Observing people from the sidelines.', value: 'Observer', category: 'personality' },
      { text: 'Floating between different groups.', value: 'Ambivert', category: 'personality' },
    ],
  },
  personality_q2: {
    id: 'personality_q2',
    section: 'Personality',
    question: 'When making a decision, you rely more on...',
    options: [
      { text: 'Logic and objective facts.', value: 'Thinking', category: 'personality' },
      { text: 'Your gut feelings and how it will affect people.', value: 'Feeling', category: 'personality' },
      { text: 'What has worked for you in the past.', value: 'Experience', category: 'personality' },
      { text: 'Advice from people you trust.', value: 'Counsel', category: 'personality' },
    ],
  },
  personality_q3: {
    id: 'personality_q3',
    section: 'Personality',
    question: 'Do you prefer to have a plan, or do you like to keep your options open?',
    options: [
      { text: 'I need a detailed plan. I like to know what\'s coming.', value: 'Planner', category: 'personality' },
      { text: 'I prefer to be spontaneous and adaptable.', value: 'Spontaneous', category: 'personality' },
      { text: 'I like a general plan, but with room for flexibility.', value: 'Flexible Planner', category: 'personality' },
      { text: 'I go with the flow and see where it takes me.', value: 'Go-with-the-flow', category: 'personality' },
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
      { text: 'I engage in a hobby or physical activity to unwind.', value: 'Active', category: 'personality' },
    ],
  },
  personality_q5: {
    id: 'personality_q5',
    section: 'Personality',
    question: 'Are you more focused on the present moment or the future possibilities?',
    options: [
      { text: 'The present. I focus on what is real and tangible right now.', value: 'Sensing', category: 'personality' },
      { text: 'The future. I love thinking about ideas and possibilities.', value: 'Intuitive', category: 'personality' },
      { text: 'A healthy mix of both.', value: 'Balanced', category: 'personality' },
      { text: 'The past. I learn from history and experience.', value: 'Reflective', category: 'personality' },
    ],
  },
  personality_q6: {
    id: 'personality_q6',
    section: 'Personality',
    question: 'Which statement describes you better?',
    options: [
      { text: 'I\'m naturally curious and love to learn new things.', value: 'Curious', category: 'personality' },
      { text: 'I\'m very disciplined and focused on my goals.', value: 'Disciplined', category: 'personality' },
    ],
  },
  personality_q7: {
    id: 'personality_q7',
    section: 'Personality',
    question: 'How comfortable are you with change?',
    options: [
      { text: 'I love it! Change is exciting.', value: 'Change-Embracing', category: 'personality' },
      { text: 'I prefer things to be stable and predictable.', value: 'Stability-Seeking', category: 'personality' },
      { text: 'I can adapt, but it takes me a little while to adjust.', value: 'Adaptable', category: 'personality' },
      { text: 'It depends on the change.', value: 'Contextual', category: 'personality' },
    ],
  },
  personality_q8: {
    id: 'personality_q8',
    section: 'Personality',
    question: 'You see a problem in your community. What are you most likely to do?',
    options: [
      { text: 'Research the problem thoroughly to understand its root causes.', value: 'Analyst', category: 'personality' },
      { text: 'Organize a group of people to take action.', value: 'Organizer', category: 'personality' },
      { text: 'Come up with a creative, new solution nobody has thought of.', value: 'Innovator', category: 'personality' },
      { text: 'Provide direct, hands-on help to those affected.', value: 'Helper', category: 'personality' },
    ],
  },
  personality_q9: {
    id: 'personality_q9',
    section: 'Personality',
    question: 'Are you more of an optimist or a realist?',
    options: [
      { text: 'An optimist. I always believe things will work out for the best.', value: 'Optimist', category: 'personality' },
      { text: 'A realist. I see things as they are, good and bad.', value: 'Realist', category: 'personality' },
      { text: 'A skeptical optimist. I hope for the best but prepare for the worst.', value: 'Skeptical Optimist', category: 'personality' },
      { text: 'A pessimist. I tend to expect things to go wrong.', value: 'Pessimist', category: 'personality' },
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
      { text: 'Driven', value: 'Driven', category: 'personality' },
    ],
  },

  // --- Section 4: Values (10 questions) ---
  values_q1: {
    id: 'values_q1',
    section: 'Values',
    question: 'Which of these is most important to you in a future job?',
    options: [
      { text: 'High salary and financial security', value: 'Salary', category: 'value' },
      { text: 'Making a positive difference in the world', value: 'Impact', category: 'value' },
      { text: 'Having a good work-life balance', value: 'Work-Life Balance', category: 'value' },
      { text: 'The opportunity for continuous learning and growth', value: 'Growth', category: 'value' },
    ],
  },
  values_q2: {
    id: 'values_q2',
    section: 'Values',
    question: 'I would rather work in a role that is...',
    options: [
      { text: 'Stable and secure, even if it\'s less exciting.', value: 'Stability', category: 'value' },
      { text: 'Challenging and risky, with a higher potential for reward.', value: 'Challenge', category: 'value' },
      { text: 'Creative and allows for a lot of self-expression.', value: 'Creativity', category: 'value' },
      { text: 'Collaborative and team-oriented.', value: 'Teamwork', category: 'value' },
    ],
  },
  values_q3: {
    id: 'values_q3',
    section: 'Values',
    question: 'How important is having prestige or a well-regarded title in your career?',
    options: [
      { text: 'Very important. I want to be recognized as an expert.', value: 'Prestige', category: 'value' },
      { text: 'Somewhat important, but not a top priority.', value: 'Some Prestige', category: 'value' },
      { text: 'Not important at all. I care more about the work itself.', value: 'No Prestige', category: 'value' },
      { text: 'I care more about respect from my peers than a public title.', value: 'Peer Respect', category: 'value' },
    ],
  },
  values_q4: {
    id: 'values_q4',
    section: 'Values',
    question: 'Which work environment would you prefer?',
    options: [
      { text: 'A fast-paced, competitive environment.', value: 'Competitive Environment', category: 'value' },
      { text: 'A relaxed, supportive, and friendly environment.', value: 'Supportive Environment', category: 'value' },
      { text: 'A quiet, independent environment where I can focus.', value: 'Independent Environment', category: 'value' },
      { text: 'A highly innovative environment where ideas are always changing.', value: 'Innovative Environment', category: 'value' },
    ],
  },
  values_q5: {
    id: 'values_q5',
    section: 'Values',
    question: 'How important is it for you to be a leader in your career?',
    options: [
      { text: 'Very important. I want to lead teams and make big decisions.', value: 'Leadership', category: 'value' },
      { text: 'I\'d like to be a leader eventually, but I want to be an expert first.', value: 'Future Leadership', category: 'value' },
      { text: 'I have no desire to be a manager; I prefer being an individual contributor.', value: 'Individual Contributor', category: 'value' },
      { text: 'I like leading on a project basis, but not managing people full-time.', value: 'Project Leadership', category: 'value' },
    ],
  },
  values_q6: {
    id: 'values_q6',
    section: 'Values',
    question: 'It\'s more important for my work to be...',
    options: [
      { text: 'Interesting and engaging.', value: 'Interesting', category: 'value' },
      { text: 'Well-paid and secure.', value: 'Secure', category: 'value' },
    ],
  },
  values_q7: {
    id: 'values_q7',
    section: 'Values',
    question: 'How much variety do you need in your daily work?',
    options: [
      { text: 'A lot! I get bored doing the same thing every day.', value: 'Variety', category: 'value' },
      { text: 'I prefer a predictable routine.', value: 'Routine', category: 'value' },
      { text: 'A good balance between routine tasks and new challenges.', value: 'Balance', category: 'value' },
      { text: 'I don\'t mind routine as long as the work is meaningful.', value: 'Meaningful Routine', category: 'value' },
    ],
  },
  values_q8: {
    id: 'values_q8',
    section: 'Values',
    question: 'Would you be willing to work long hours for a job you are passionate about?',
    options: [
      { text: 'Absolutely. If I love it, it doesn\'t feel like work.', value: 'Passion-Driven', category: 'value' },
      { text: 'Sometimes, but my personal time is very important to me.', value: 'Balance-Driven', category: 'value' },
      { text: 'No, a job is a job. My life outside of work comes first.', value: 'Work-to-Live', category: 'value' },
      { text: 'Only if there is a clear and significant reward (like a promotion).', value: 'Reward-Driven', category: 'value' },
    ],
  },
  values_q9: {
    id: 'values_q9',
    section: 'Values',
    question: 'How important is physical activity or movement in your ideal job?',
    options: [
      { text: 'Very important. I can\'t sit at a desk all day.', value: 'Active Job', category: 'value' },
      { text: 'I prefer a desk job where I can focus mentally.', value: 'Desk Job', category: 'value' },
      { text: 'A mix of both would be ideal.', value: 'Mixed Activity', category: 'value' },
      { text: 'Not important at all.', value: 'Activity Not Important', category: 'value' },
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
      { text: '...win a competition or achieve a difficult goal.', value: 'Winning', category: 'value' },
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
      { text: 'None of these', value: 'None', category: 'awareness' },
    ],
  },
  awareness_q2: {
    id: 'awareness_q2',
    section: 'Awareness',
    question: 'What do you think a "Software Engineer" does most of their day?',
    options: [
      { text: 'Writes code and builds applications.', value: 'Correct', category: 'awareness' },
      { text: 'Fixes computers and hardware.', value: 'Incorrect-1', category: 'awareness' },
      { text: 'Manages the company\'s website content.', value: 'Incorrect-2', category: 'awareness' },
      { text: 'I have no idea.', value: 'Unsure', category: 'awareness' },
    ],
  },
  awareness_q3: {
    id: 'awareness_q3',
    section: 'Awareness',
    question: 'Which of these fields do you think has the highest potential for job growth in the next 10 years?',
    options: [
      { text: 'Technology and Artificial Intelligence', value: 'High Growth-1', category: 'awareness' },
      { text: 'Traditional Manufacturing', value: 'Low Growth-1', category: 'awareness' },
      { text: 'Healthcare for an aging population', value: 'High Growth-2', category: 'awareness' },
      { text: 'Print Journalism', value: 'Low Growth-2', category: 'awareness' },
    ],
  },
  awareness_q4: {
    id: 'awareness_q4',
    section: 'Awareness',
    question: 'Do you know what "soft skills" are in the context of a job?',
    options: [
      { text: 'Yes (e.g., communication, teamwork)', value: 'Yes', category: 'awareness' },
      { text: 'No, I\'m not sure what that means.', value: 'No', category: 'awareness' },
      { text: 'I have a vague idea.', value: 'Vague', category: 'awareness' },
    ],
  },
  awareness_q5: {
    id: 'awareness_q5',
    section: 'Awareness',
    question: 'Have you ever talked to someone about their job to learn what they do?',
    options: [
      { text: 'Yes, I\'ve interviewed a family member or friend.', value: 'Yes-1', category: 'awareness' },
      { text: 'Yes, at a career fair or school event.', value: 'Yes-2', category: 'awareness' },
      { text: 'No, I haven\'t had the opportunity.', value: 'No-1', category: 'awareness' },
      { text: 'No, it never occurred to me.', value: 'No-2', category: 'awareness' },
    ],
  },
  awareness_q6: {
    id: 'awareness_q6',
    section: 'Awareness',
    question: 'Which career path do you think generally requires the most years of university education?',
    options: [
      { text: 'Graphic Designer', value: 'Less-1', category: 'awareness' },
      { text: 'Physician / Doctor', value: 'Most', category: 'awareness' },
      { text: 'Electrician', value: 'Less-2', category: 'awareness' },
      { text: 'Marketing Manager', value: 'Less-3', category: 'awareness' },
    ],
  },
  awareness_q7: {
    id: 'awareness_q7',
    section: 'Awareness',
    question: 'Are you aware of careers that do not require a 4-year university degree but require specialized training (e.g., trades)?',
    options: [
      { text: 'Yes, like plumbers, welders, etc.', value: 'Yes', category: 'awareness' },
      { text: 'I\'ve heard of them, but don\'t know much.', value: 'Vague', category: 'awareness' },
      { text: 'No, I thought university was the only path to a good career.', value: 'No', category: 'awareness' },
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
      { text: 'I\'m not actively exploring careers right now', value: 'Not Exploring', category: 'awareness' },
    ],
  },
  awareness_q9: {
    id: 'awareness_q9',
    section: 'Awareness',
    question: 'Do you have a dream job in mind right now?',
    options: [
      { text: 'Yes, I have a very specific goal.', value: 'Specific Dream Job', category: 'awareness' },
      { text: 'I have a few ideas I\'m considering.', value: 'A Few Ideas', category: 'awareness' },
      { text: 'Not really, I\'m open to anything.', value: 'Open', category: 'awareness' },
      { text: 'No, and it\'s starting to worry me.', value: 'Worried', category: 'awareness' },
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
