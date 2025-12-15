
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
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q2' }, // Default skip to tech branch
    ],
  },

  // --- TECHNOLOGY BRANCH (Questions 2-15) ---
  tech_q2: {
    id: 'tech_q2',
    question: 'In the world of technology, what captures your interest the most?',
    options: [
      { text: 'Writing code and building applications (Software)', value: 'Software', category: 'interest', nextQuestionId: 'tech_q3' },
      { text: 'Designing physical components and electronics (Hardware)', value: 'Hardware', category: 'interest', nextQuestionId: 'tech_q3' },
      { text: 'Analyzing data to discover insights and trends (Data)', value: 'Data', category: 'interest', nextQuestionId: 'tech_q3' },
      { text: 'Creating intuitive and beautiful user interfaces (UI/UX)', value: 'UI/UX', category: 'interest', nextQuestionId: 'tech_q3' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q3' },
    ],
  },
  tech_q3: { id: 'tech_q3', question: 'What kind of project would you be most excited to build?', options: [
      { text: 'A sleek mobile app for daily use', value: 'Mobile Dev', category: 'interest', nextQuestionId: 'tech_q4' }, 
      { text: 'A dynamic, feature-rich website', value: 'Web Dev', category: 'interest', nextQuestionId: 'tech_q4' },
      { text: 'A complex, powerful backend system', value: 'Backend Dev', category: 'interest', nextQuestionId: 'tech_q4' },
      { text: 'An entertaining and immersive video game', value: 'Game Dev', category: 'interest', nextQuestionId: 'tech_q4' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q4' },
  ] },
  tech_q4: { id: 'tech_q4', question: 'When thinking about a product, what is most important to you?', options: [
      { text: 'How it looks and feels to the user (Front-end)', value: 'Front-end', category: 'interest', nextQuestionId: 'tech_q5' }, 
      { text: 'How it works efficiently behind the scenes (Back-end)', value: 'Back-end', category: 'interest', nextQuestionId: 'tech_q5' },
      { text: 'The massive infrastructure that supports it (Cloud)', value: 'Cloud', category: 'interest', nextQuestionId: 'tech_q5' },
      { text: 'The insights we can gain from its data (Analytics)', value: 'Analytics', category: 'interest', nextQuestionId: 'tech_q5' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q5' },
  ] },
  tech_q5: { id: 'tech_q5', question: 'Does the idea of securing systems from hackers sound exciting?', options: [
      { text: 'Yes, I want to be a digital defender.', value: 'Cybersecurity', category: 'interest', nextQuestionId: 'tech_q6' }, 
      { text: 'No, I prefer building new features.', value: 'Feature Development', category: 'interest', nextQuestionId: 'tech_q6' },
      { text: 'I\'m more interested in the "why" behind attacks.', value: 'Security Analysis', category: 'interest', nextQuestionId: 'tech_q6' },
      { text: 'I find the ethical side of hacking intriguing.', value: 'Ethical Hacking', category: 'interest', nextQuestionId: 'tech_q6' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q6' },
  ] },
  tech_q6: { id: 'tech_q6', question: 'What about analyzing large amounts of data to find patterns?', options: [
      { text: 'Fascinating! I want to uncover hidden stories in data.', value: 'Data Science', category: 'interest', nextQuestionId: 'tech_q7' }, 
      { text: 'I prefer building the systems that handle data.', value: 'Data Engineering', category: 'interest', nextQuestionId: 'tech_q7' },
      { text: 'I\'d rather visualize the data to make it understandable.', value: 'Data Visualization', category: 'interest', nextQuestionId: 'tech_q7' },
      { text: 'Not really my thing, I prefer other areas.', value: 'Not Data', category: 'interest', nextQuestionId: 'tech_q7' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q7' },
  ] },
  tech_q7: { id: 'tech_q7', question: 'Would you enjoy designing and managing computer networks?', options: [
      { text: 'Yes, connecting the world is my goal.', value: 'Networking', category: 'interest', nextQuestionId: 'tech_q8' }, 
      { text: 'No, I prefer working on applications.', value: 'Not Networking', category: 'interest', nextQuestionId: 'tech_q8' },
      { text: 'I\'m more interested in wireless communication.', value: 'Wireless Networking', category: 'interest', nextQuestionId: 'tech_q8' },
      { text: 'I\'m intrigued by network security.', value: 'Network Security', category: 'interest', nextQuestionId: 'tech_q8' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q8' },
  ] },
  tech_q8: { id: 'tech_q8', question: 'Are you interested in how AI and Machine Learning models work?', options: [
      { text: 'Yes, very much so. I want to build intelligent systems.', value: 'AI/ML', category: 'interest', nextQuestionId: 'tech_q9' }, 
      { text: 'I\'m more interested in the ethical implications of AI.', value: 'AI Ethics', category: 'interest', nextQuestionId: 'tech_q9' },
      { text: 'I\'d like to apply AI to solve real-world problems.', value: 'Applied AI', category: 'interest', nextQuestionId: 'tech_q9' },
      { text: 'It\'s a bit too abstract for me.', value: 'Not AI/ML', category: 'interest', nextQuestionId: 'tech_q9' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q9' },
  ] },
  tech_q9: { id: 'tech_q9', question: 'How do you feel about designing the "brains" of a robot?', options: [
      { text: 'Sounds like a dream job! I love robotics.', value: 'Robotics', category: 'interest', nextQuestionId: 'tech_q10' }, 
      { text: 'I\'d rather work on the software that people use directly.', value: 'Not Robotics', category: 'interest', nextQuestionId: 'tech_q10' },
      { text: 'I\'m more interested in the physical design of robots.', value: 'Robotics Engineering', category: 'interest', nextQuestionId: 'tech_q10' },
      { text: 'I\'m fascinated by robot automation in factories.', value: 'Industrial Automation', category: 'interest', nextQuestionId: 'tech_q10' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q10' },
  ] },
  tech_q10: { id: 'tech_q10', question: 'Would you be interested in creating video games?', options: [
      { text: 'Yes, I want to design and build entire game worlds!', value: 'Game Development', category: 'interest', nextQuestionId: 'tech_q11' }, 
      { text: 'I\'m more interested in the story and characters.', value: 'Game Narrative', category: 'interest', nextQuestionId: 'tech_q11' },
      { text: 'I enjoy the competitive side of gaming (eSports).', value: 'eSports', category: 'interest', nextQuestionId: 'tech_q11' },
      { text: 'No, I prefer building other types of applications.', value: 'Not Gaming', category: 'interest', nextQuestionId: 'tech_q11' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q11' },
  ] },
  tech_q11: { id: 'tech_q11', question: 'Does designing the physical chips that power computers interest you?', options: [
      { text: 'Yes, that\'s fascinating. I love hardware.', value: 'Chip Design', category: 'interest', nextQuestionId: 'tech_q12' }, 
      { text: 'No, I\'m much more into software.', value: 'Not Chip Design', category: 'interest', nextQuestionId: 'tech_q12' },
      { text: 'I\'m curious about how they are manufactured.', value: 'Semiconductor Manufacturing', category: 'interest', nextQuestionId: 'tech_q12' },
      { text: 'I\'m interested in quantum computing chips.', value: 'Quantum Computing', category: 'interest', nextQuestionId: 'tech_q12' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q12' },
  ] },
  tech_q12: { id: 'tech_q12', question: 'What about building and managing cloud infrastructure?', options: [
      { text: 'Yes, I want to manage the backbone of the internet!', value: 'Cloud Computing', category: 'interest', nextQuestionId: 'tech_q13' }, 
      { text: 'I prefer to be closer to the end-user applications.', value: 'Not Cloud', category: 'interest', nextQuestionId: 'tech_q13' },
      { text: 'I\'m interested in a "DevOps" role, blending development and operations.', value: 'DevOps', category: 'interest', nextQuestionId: 'tech_q13' },
      { text: 'I want to build serverless applications in the cloud.', value: 'Serverless', category: 'interest', nextQuestionId: 'tech_q13' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q13' },
  ] },
  tech_q13: { id: 'tech_q13', question: 'Are you interested in the intersection of technology and business strategy?', options: [
      { text: 'Yes, I want to lead tech projects and teams.', value: 'Tech Management', category: 'interest', nextQuestionId: 'tech_q14' }, 
      { text: 'I prefer to remain a hands-on technical builder.', value: 'Not Management', category: 'interest', nextQuestionId: 'tech_q14' },
      { text: 'I\'d like to be a Product Manager, defining the "what" and "why".', value: 'Product Management', category: 'interest', nextQuestionId: 'tech_q14' },
      { text: 'I want to start my own tech company.', value: 'Tech Entrepreneurship', category: 'interest', nextQuestionId: 'tech_q14' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q14' },
  ] },
  tech_q14: { id: 'tech_q14', question: 'Does creating technology for embedded systems (like in cars or smart homes) seem interesting?', options: [
      { text: 'Yes, I like making smart, physical devices.', value: 'Embedded Systems', category: 'interest', nextQuestionId: 'tech_q15' }, 
      { text: 'No, I prefer more general-purpose software.', value: 'Not Embedded', category: 'interest', nextQuestionId: 'tech_q15' },
      { text: 'I\'m fascinated by the Internet of Things (IoT).', value: 'IoT', category: 'interest', nextQuestionId: 'tech_q15' },
      { text: 'I\'m interested in firmware development.', value: 'Firmware', category: 'interest', nextQuestionId: 'tech_q15' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'tech_q15' },
  ] },
  tech_q15: { id: 'tech_q15', question: 'Do you enjoy troubleshooting and solving technical problems for people?', options: [
      { text: 'Yes, I love helping others with their tech issues.', value: 'IT Support', category: 'interest', nextQuestionId: 'shared_q16' }, 
      { text: 'I\'d rather focus on creating new things from scratch.', value: 'Not Support', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'I enjoy teaching people how to use technology.', value: 'Tech Education', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'I like managing IT systems for a whole company.', value: 'Systems Administration', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'shared_q16' },
  ] },


  // --- CREATIVE BRANCH (Questions 2-15) ---
  creative_q2: {
    id: 'creative_q2',
    question: 'How do you prefer to express your creativity?',
    options: [
      { text: 'Visually (drawing, design, film)', value: 'Visual Arts', category: 'interest', nextQuestionId: 'creative_q3' },
      { text: 'Through words (writing, storytelling)', value: 'Writing', category: 'interest', nextQuestionId: 'creative_q3' },
      { text: 'Through performance (music, acting, dance)', value: 'Performing Arts', category: 'interest', nextQuestionId: 'creative_q3' },
      { text: 'Digitally (web design, animation, UI/UX)', value: 'Digital Arts', category: 'interest', nextQuestionId: 'creative_q3' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q3' },
    ],
  },
  creative_q3: { id: 'creative_q3', question: 'Do you prefer digital tools (like a tablet) or traditional tools (like paint and paper)?', options: [
      { text: 'Digital tools give me more flexibility.', value: 'Digital Art', category: 'interest', nextQuestionId: 'creative_q4' }, 
      { text: 'Traditional tools feel more authentic to me.', value: 'Traditional Art', category: 'interest', nextQuestionId: 'creative_q4' },
      { text: 'I enjoy using both digital and traditional tools.', value: 'Mixed Media', category: 'interest', nextQuestionId: 'creative_q4' },
      { text: 'The tool doesn\'t matter as much as the idea.', value: 'Concept-focused', category: 'interest', nextQuestionId: 'creative_q4' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q4' },
  ] },
  creative_q4: { id: 'creative_q4', question: 'Are you more drawn to creating for commercial purposes (ads, logos) or for personal expression?', options: [
      { text: 'Commercial projects that solve a business need.', value: 'Graphic Design', category: 'interest', nextQuestionId: 'creative_q5' }, 
      { text: 'Art that expresses my own ideas and emotions.', value: 'Fine Arts', category: 'interest', nextQuestionId: 'creative_q5' },
      { text: 'Creating functional and beautiful products.', value: 'Product Design', category: 'interest', nextQuestionId: 'creative_q5' },
      { text: 'Telling a story through my work.', value: 'Illustration', category: 'interest', nextQuestionId: 'creative_q5' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q5' },
  ] },
  creative_q5: { id: 'creative_q5', question: 'Does the idea of designing clothes and accessories excite you?', options: [
      { text: 'Yes, I live and breathe style!', value: 'Fashion Design', category: 'interest', nextQuestionId: 'creative_q6' }, 
      { text: 'I\'m more interested in the business side of fashion.', value: 'Fashion Business', category: 'interest', nextQuestionId: 'creative_q6' },
      { text: 'I prefer designing textiles and patterns.', value: 'Textile Design', category: 'interest', nextQuestionId: 'creative_q6' },
      { text: 'Not really, I prefer other areas of design.', value: 'Not Fashion', category: 'interest', nextQuestionId: 'creative_q6' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q6' },
  ] },
  creative_q6: { id: 'creative_q6', question: 'What about designing physical spaces, like rooms or buildings?', options: [
      { text: 'Yes, I love creating functional and beautiful environments.', value: 'Interior Design', category: 'interest', nextQuestionId: 'creative_q7' }, 
      { text: 'I\'m more interested in the exterior and structure of buildings.', value: 'Architecture', category: 'interest', nextQuestionId: 'creative_q7' },
      { text: 'I prefer designing outdoor spaces and landscapes.', value: 'Landscape Architecture', category: 'interest', nextQuestionId: 'creative_q7' },
      { text: 'No, I prefer other forms of art and design.', value: 'Not Architecture', category: 'interest', nextQuestionId: 'creative_q7' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q7' },
  ] },
  creative_q7: { id: 'creative_q7', question: 'Are you interested in creating animated movies or visual effects?', options: [
      { text: 'Yes, I want to bring characters and worlds to life!', value: 'Animation/VFX', category: 'interest', nextQuestionId: 'creative_q8' }, 
      { text: 'I prefer traditional, hand-drawn animation.', value: '2D Animation', category: 'interest', nextQuestionId: 'creative_q8' },
      { text: 'I\'m fascinated by 3D modeling and computer graphics.', value: '3D Art', category: 'interest', nextQuestionId: 'creative_q8' },
      { text: 'No, I prefer static art or live-action film.', value: 'Not Animation', category: 'interest', nextQuestionId: 'creative_q8' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q8' },
  ] },
  creative_q8: { id: 'creative_q8', question: 'Would you enjoy writing fiction (novels, scripts) or non-fiction (articles, journalism)?', options: [
      { text: 'Fiction - I love creating new worlds and characters.', value: 'Creative Writing', category: 'interest', nextQuestionId: 'creative_q9' }, 
      { text: 'Non-Fiction - I enjoy reporting on facts and real events.', value: 'Journalism', category: 'interest', nextQuestionId: 'creative_q9' },
      { text: 'I\'d like to write for marketing and advertising.', value: 'Copywriting', category: 'interest', nextQuestionId: 'creative_q9' },
      { text: 'I\'m interested in writing for websites and social media.', value: 'Content Creation', category: 'interest', nextQuestionId: 'creative_q9' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q9' },
  ] },
  creative_q9: { id: 'creative_q9', question: 'How do you feel about playing a musical instrument or singing?', options: [
      { text: 'I love to perform on stage!', value: 'Musician', category: 'interest', nextQuestionId: 'creative_q10' }, 
      { text: 'I prefer composing music for others to perform.', value: 'Composer', category: 'interest', nextQuestionId: 'creative_q10' },
      { text: 'I enjoy teaching music to others.', value: 'Music Teacher', category: 'interest', nextQuestionId: 'creative_q10' },
      { text: 'I prefer to just listen and appreciate music.', value: 'Not Musician', category: 'interest', nextQuestionId: 'creative_q10' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q10' },
  ] },
  creative_q10: { id: 'creative_q10', question: 'Would you be interested in the technical side of music, like sound engineering or producing?', options: [
      { text: 'Yes, I love the technology behind crafting the perfect sound.', value: 'Music Production', category: 'interest', nextQuestionId: 'creative_q11' }, 
      { text: 'No, I\'m much more focused on the performance or composition side.', value: 'Not Production', category: 'interest', nextQuestionId: 'creative_q11' },
      { text: 'I\'m interested in designing sound for films and games.', value: 'Sound Design', category: 'interest', nextQuestionId: 'creative_q11' },
      { text: 'I would enjoy running the live sound for concerts.', value: 'Live Sound Engineer', category: 'interest', nextQuestionId: 'creative_q11' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q11' },
  ] },
  creative_q11: { id: 'creative_q11', question: 'Does acting on stage or in front of a camera appeal to you?', options: [
      { text: 'Yes, I love being in the spotlight and embodying a character.', value: 'Acting', category: 'interest', nextQuestionId: 'creative_q12' }, 
      { text: 'No, I\'m more of a behind-the-scenes person.', value: 'Not Acting', category: 'interest', nextQuestionId: 'creative_q12' },
      { text: 'I\'m interested in voice acting for animation or video games.', value: 'Voice Acting', category: 'interest', nextQuestionId: 'creative_q12' },
      { text: 'I prefer the spontaneity of improvisational theater.', value: 'Improv', category: 'interest', nextQuestionId: 'creative_q12' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q12' },
  ] },
  creative_q12: { id: 'creative_q12', question: 'What about directing or managing a creative project?', options: [
      { text: 'I\'d love to be in charge of the overall creative vision.', value: 'Directing', category: 'interest', nextQuestionId: 'creative_q13' }, 
      { text: 'I prefer managing the logistics and budget.', value: 'Producing', category: 'interest', nextQuestionId: 'creative_q13' },
      { text: 'I enjoy managing the stage and crew in a theater production.', value: 'Stage Management', category: 'interest', nextQuestionId: 'creative_q13' },
      { text: 'I prefer to be an individual contributor to the project.', value: 'Not Directing', category: 'interest', nextQuestionId: 'creative_q13' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q13' },
  ] },
  creative_q13: { id: 'creative_q13', question: 'Are you interested in creating user-friendly and beautiful app interfaces (UX/UI)?', options: [
      { text: 'Yes, I want to design seamless digital experiences.', value: 'UX/UI Design', category: 'interest', nextQuestionId: 'creative_q14' }, 
      { text: 'I\'m more focused on the research and understanding user needs (UX).', value: 'UX Research', category: 'interest', nextQuestionId: 'creative_q14' },
      { text: 'I enjoy creating the visual elements and branding (UI).', value: 'UI Design', category: 'interest', nextQuestionId: 'creative_q14' },
      { text: 'No, I prefer non-digital art forms.', value: 'Not UX/UI', category: 'interest', nextQuestionId: 'creative_q14' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q14' },
  ] },
  creative_q14: { id: 'creative_q14', question: 'Does photography as a form of storytelling interest you?', options: [
      { text: 'Yes, I love capturing decisive moments and beautiful scenes.', value: 'Photography', category: 'interest', nextQuestionId: 'creative_q15' }, 
      { text: 'I\'m more interested in filmmaking and videography.', value: 'Videography', category: 'interest', nextQuestionId: 'creative_q15' },
      { text: 'I enjoy the technical side, like editing and retouching photos.', value: 'Photo Editing', category: 'interest', nextQuestionId: 'creative_q15' },
      { text: 'Not as a career, it\'s more of a hobby.', value: 'Not Photography', category: 'interest', nextQuestionId: 'creative_q15' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'creative_q15' },
  ] },
  creative_q15: { id: 'creative_q15', question: 'Would you enjoy curating art for a museum or gallery?', options: [
      { text: 'Yes, I love art history and creating compelling exhibitions.', value: 'Curation', category: 'interest', nextQuestionId: 'shared_q16' }, 
      { text: 'I\'d rather create the art that gets displayed.', value: 'Not Curation', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'I\'m interested in the conservation and restoration of art.', value: 'Art Restoration', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'I prefer managing the gallery or museum as a business.', value: 'Arts Management', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'shared_q16' },
  ] },

  // --- SCIENCE BRANCH (Questions 2-15) ---
  science_q2: {
    id: 'science_q2',
    question: 'Which scientific domain fascinates you more?',
    options: [
      { text: 'Living organisms and the human body (Life Sciences)', value: 'Life Science', category: 'interest', nextQuestionId: 'science_q3' },
      { text: 'The laws of the universe, from atoms to galaxies (Physical Sciences)', value: 'Physical Science', category: 'interest', nextQuestionId: 'science_q3' },
      { text: 'Planet Earth, its systems, and its history (Earth Sciences)', value: 'Earth Science', category: 'interest', nextQuestionId: 'science_q3' },
      { text: 'The human mind and behavior (Social Sciences)', value: 'Social Science', category: 'interest', nextQuestionId: 'science_q3' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q3' },
    ],
  },
  science_q3: { id: 'science_q3', question: 'Would you rather work in a lab, in a hospital, or out in nature?', options: [
      { text: 'In a laboratory, conducting experiments.', value: 'Lab Work', category: 'interest', nextQuestionId: 'science_q4' }, 
      { text: 'In a hospital or clinic, helping patients.', value: 'Clinical Work', category: 'interest', nextQuestionId: 'science_q4' }, 
      { text: 'Out in the field, collecting data from nature.', value: 'Field Work', category: 'interest', nextQuestionId: 'science_q4' },
      { text: 'In an office, analyzing data and writing reports.', value: 'Analytical Work', category: 'interest', nextQuestionId: 'science_q4' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q4' },
  ] },
  science_q4: { id: 'science_q4', question: 'Are you more interested in studying animals, plants, or microscopic organisms?', options: [
      { text: 'Animals and their behavior (Zoology)', value: 'Zoology', category: 'interest', nextQuestionId: 'science_q5' }, 
      { text: 'Plants and their ecosystems (Botany)', value: 'Botany', category: 'interest', nextQuestionId: 'science_q5' }, 
      { text: 'Bacteria, viruses, and fungi (Microbiology)', value: 'Microbiology', category: 'interest', nextQuestionId: 'science_q5' },
      { text: 'The entire ecosystem and how it interacts (Ecology)', value: 'Ecology', category: 'interest', nextQuestionId: 'science_q5' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q5' },
  ] },
  science_q5: { id: 'science_q5', question: 'Does the idea of treating patients and diagnosing illnesses appeal to you?', options: [
      { text: 'Yes, I want to be a doctor, nurse, or physician assistant.', value: 'Medicine', category: 'interest', nextQuestionId: 'science_q6' }, 
      { text: 'I\'m more interested in the research behind the cures.', value: 'Medical Research', category: 'interest', nextQuestionId: 'science_q6' },
      { text: 'I would prefer a role in public health, helping communities.', value: 'Public Health', category: 'interest', nextQuestionId: 'science_q6' },
      { text: 'No, I prefer research that is not directly patient-facing.', value: 'Not Clinical', category: 'interest', nextQuestionId: 'science_q6' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q6' },
  ] },
  science_q6: { id: 'science_q6', question: 'What about studying the chemistry of life, like DNA and proteins?', options: [
      { text: 'Fascinating! I want to understand life at a molecular level.', value: 'Biochemistry', category: 'interest', nextQuestionId: 'science_q7' }, 
      { text: 'I\'m more interested in how genes are inherited and expressed (Genetics).', value: 'Genetics', category: 'interest', nextQuestionId: 'science_q7' },
      { text: 'I prefer studying whole organisms or ecosystems.', value: 'Not Biochemistry', category: 'interest', nextQuestionId: 'science_q7' },
      { text: 'The chemical aspect is less interesting than the biological.', value: 'Organismal Biology', category: 'interest', nextQuestionId: 'science_q7' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q7' },
  ] },
  science_q7: { id: 'science_q7', question: 'Are you interested in the study of the stars, planets, and galaxies?', options: [
      { text: 'Yes, I\'m a stargazer and want to explore the cosmos.', value: 'Astronomy', category: 'interest', nextQuestionId: 'science_q8' }, 
      { text: 'I\'m more interested in the underlying physics of the universe.', value: 'Astrophysics', category: 'interest', nextQuestionId: 'science_q8' },
      { text: 'I would love to design missions to other planets.', value: 'Planetary Science', category: 'interest', nextQuestionId: 'science_q8' },
      { text: 'No, I prefer Earth-based sciences.', value: 'Not Astronomy', category: 'interest', nextQuestionId: 'science_q8' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q8' },
  ] },
  science_q8: { id: 'science_q8', question: 'How do you feel about studying the Earth, its rocks, and its history (Geology)?', options: [
      { text: 'Sounds grounding! I love rocks and fossils.', value: 'Geology', category: 'interest', nextQuestionId: 'science_q9' }, 
      { text: 'I\'m more interested in earthquakes and volcanoes (Seismology/Volcanology).', value: 'Geophysics', category: 'interest', nextQuestionId: 'science_q9' },
      { text: 'I\'m fascinated by the history of the Earth and its climate.', value: 'Paleoclimatology', category: 'interest', nextQuestionId: 'science_q9' },
      { text: 'I\'d rather look up at the sky or inwards at life.', value: 'Not Geology', category: 'interest', nextQuestionId: 'science_q9' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q9' },
  ] },
  science_q9: { id: 'science_q9', question: 'Does studying the weather and climate (Meteorology) interest you?', options: [
      { text: 'Yes, I\'m always checking the forecast and tracking storms.', value: 'Meteorology', category: 'interest', nextQuestionId: 'science_q10' }, 
      { text: 'I\'m more concerned with long-term climate change.', value: 'Climatology', category: 'interest', nextQuestionId: 'science_q10' },
      { text: 'I\'m interested in the physics of the atmosphere.', value: 'Atmospheric Science', category: 'interest', nextQuestionId: 'science_q10' },
      { text: 'Not particularly, other sciences are more appealing.', value: 'Not Meteorology', category: 'interest', nextQuestionId: 'science_q10' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q10' },
  ] },
  science_q10: { id: 'science_q10', question: 'Would you be interested in the fundamental laws of physics and energy?', options: [
      { text: 'Yes, I want to know how the universe works at the deepest level.', value: 'Theoretical Physics', category: 'interest', nextQuestionId: 'science_q11' }, 
      { text: 'I prefer applying physics to build new things (Engineering).', value: 'Applied Physics', category: 'interest', nextQuestionId: 'science_q11' },
      { text: 'The quantum world of particles is what fascinates me.', value: 'Particle Physics', category: 'interest', nextQuestionId: 'science_q11' },
      { text: 'A bit too theoretical and mathematical for me.', value: 'Not Physics', category: 'interest', nextQuestionId: 'science_q11' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q11' },
  ] },
  science_q11: { id: 'science_q11', question: 'What about exploring the oceans and marine life (Marine Biology)?', options: [
      { text: 'Yes, the deep sea is my ultimate frontier!', value: 'Marine Biology', category: 'interest', nextQuestionId: 'science_q12' }, 
      { text: 'I\'m more interested in the physical ocean currents and chemistry (Oceanography).', value: 'Oceanography', category: 'interest', nextQuestionId: 'science_q12' },
      { text: 'I want to help protect and conserve marine ecosystems.', value: 'Marine Conservation', category: 'interest', nextQuestionId: 'science_q12' },
      { text: 'I prefer to stay on dry land.', value: 'Not Marine Bio', category: 'interest', nextQuestionId: 'science_q12' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q12' },
  ] },
  science_q12: { id: 'science_q12', question: 'Are you interested in how to conserve nature and protect ecosystems?', options: [
      { text: 'Yes, I want to be on the front lines of protecting the planet.', value: 'Environmental Science', category: 'interest', nextQuestionId: 'science_q13' }, 
      { text: 'I\'m interested in developing sustainable resources and energy.', value: 'Sustainability', category: 'interest', nextQuestionId: 'science_q13' },
      { text: 'I want to work on policy and law to protect nature.', value: 'Environmental Policy', category: 'interest', nextQuestionId: 'science_q13' },
      { text: 'My scientific focus lies elsewhere.', value: 'Not Environmental', category: 'interest', nextQuestionId: 'science_q13' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q13' },
  ] },
  science_q13: { id: 'science_q13', question: 'Does studying the human mind and behavior (Psychology) seem interesting?', options: [
      { text: 'Yes, I\'m fascinated by what makes people tick.', value: 'Psychology', category: 'interest', nextQuestionId: 'science_q14' }, 
      { text: 'I\'m more interested in the brain and nervous system (Neuroscience).', value: 'Neuroscience', category: 'interest', nextQuestionId: 'science_q14' },
      { text: 'I want to apply psychology to help people in a clinical setting.', value: 'Clinical Psychology', category: 'interest', nextQuestionId: 'science_q14' },
      { text: 'I prefer more "hard" sciences with less subjectivity.', value: 'Not Psychology', category: 'interest', nextQuestionId: 'science_q14' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q14' },
  ] },
  science_q14: { id: 'science_q14', question: 'Would you enjoy developing new medicines and drugs (Pharmacology)?', options: [
      { text: 'Yes, I want to be at the forefront of creating new cures.', value: 'Pharmacology', category: 'interest', nextQuestionId: 'science_q15' }, 
      { text: 'I\'m more interested in the process of clinical trials.', value: 'Clinical Research', category: 'interest', nextQuestionId: 'science_q15' },
      { text: 'I\'d prefer to be a pharmacist, dispensing medication.', value: 'Pharmacy', category: 'interest', nextQuestionId: 'science_q15' },
      { text: 'No, the chemical side of medicine doesn\'t interest me.', value: 'Not Pharmacology', category: 'interest', nextQuestionId: 'science_q15' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'science_q15' },
  ] },
  science_q15: { id: 'science_q15', question: 'What about using science to solve crimes (Forensic Science)?', options: [
      { text: 'Yes, like a real-life CSI! Analyzing evidence sounds amazing.', value: 'Forensic Science', category: 'interest', nextQuestionId: 'shared_q16' }, 
      { text: 'I\'m more interested in the psychological profiling of criminals.', value: 'Forensic Psychology', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'I\'m interested in the computer and digital side of forensics.', value: 'Digital Forensics', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'Not for me, it\'s too grim.', value: 'Not Forensics', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'shared_q16' },
  ] },

  // --- BUSINESS BRANCH (Questions 2-15) ---
  business_q2: {
    id: 'business_q2',
    question: 'What part of business seems most appealing?',
    options: [
      { text: 'Starting a new company from scratch (Entrepreneurship).', value: 'Entrepreneurship', category: 'interest', nextQuestionId: 'business_q3' },
      { text: 'Managing money and investments (Finance).', value: 'Finance', category: 'interest', nextQuestionId: 'business_q3' },
      { text: 'Promoting and selling a product (Marketing/Sales).', value: 'Marketing', category: 'interest', nextQuestionId: 'business_q3' },
      { text: 'Organizing and leading teams to success (Management).', value: 'Management', category: 'interest', nextQuestionId: 'business_q3' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q3' },
    ],
  },
  business_q3: { id: 'business_q3', question: 'Are you more of a risk-taker or do you prefer stable, predictable outcomes?', options: [
      { text: 'Risk-taker, high risk can mean high reward!', value: 'Risk-Taker', category: 'personality', nextQuestionId: 'business_q4' }, 
      { text: 'I prefer stability and careful, strategic planning.', value: 'Risk-Averse', category: 'personality', nextQuestionId: 'business_q4' },
      { text: 'I like calculated risks based on solid data.', value: 'Calculated Risk', category: 'personality', nextQuestionId: 'business_q4' },
      { text: 'I\'m good at managing and minimizing risk.', value: 'Risk Manager', category: 'personality', nextQuestionId: 'business_q4' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q4' },
  ] },
  business_q4: { id: 'business_q4', question: 'Would you enjoy negotiating deals and partnerships?', options: [
      { text: 'Yes, I love the art of the deal and finding win-win solutions.', value: 'Negotiation', category: 'skill', nextQuestionId: 'business_q5' }, 
      { text: 'No, I find confrontational situations stressful.', value: 'Not Negotiation', category: 'skill', nextQuestionId: 'business_q5' },
      { text: 'I enjoy the strategic planning before the negotiation.', value: 'Strategy', category: 'skill', nextQuestionId: 'business_q5' },
      { text: 'I\'m better at building long-term relationships than hard negotiation.', value: 'Relationship Building', category: 'skill', nextQuestionId: 'business_q5' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q5' },
  ] },
  business_q5: { id: 'business_q5', question: 'How do you feel about public speaking and presenting your ideas?', options: [
      { text: 'I love it! I enjoy commanding a room and being persuasive.', value: 'Public Speaking', category: 'skill', nextQuestionId: 'business_q6' }, 
      { text: 'I prefer to present my ideas in writing.', value: 'Written Communication', category: 'skill', nextQuestionId: 'business_q6' },
      { text: 'I\'m better in small groups or one-on-one.', value: 'Interpersonal Communication', category: 'skill', nextQuestionId: 'business_q6' },
      { text: 'I prefer to stay in the background and analyze.', value: 'Not Public Speaking', category: 'skill', nextQuestionId: 'business_q6' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q6' },
  ] },
  business_q6: { id: 'business_q6', question: 'Are you interested in analyzing market trends and consumer behavior?', options: [
      { text: 'Yes, I want to know what makes people buy.', value: 'Market Analysis', category: 'interest', nextQuestionId: 'business_q7' }, 
      { text: 'I\'m more focused on the creative side of marketing.', value: 'Creative Marketing', category: 'interest', nextQuestionId: 'business_q7' },
      { text: 'I prefer the data and numbers side of marketing analytics.', value: 'Marketing Analytics', category: 'interest', nextQuestionId: 'business_q7' },
      { text: 'No, I\'m more focused on the product or the people.', value: 'Not Market Analysis', category: 'interest', nextQuestionId: 'business_q7' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q7' },
  ] },
  business_q7: { id: 'business_q7', question: 'Would you like to manage a team and help them achieve their goals?', options: [
      { text: 'Yes, I\'m a natural leader and love to mentor others.', value: 'Leadership', category: 'skill', nextQuestionId: 'business_q8' }, 
      { text: 'I prefer to be a senior individual contributor.', value: 'Not Leadership', category: 'skill', nextQuestionId: 'business_q8' },
      { text: 'I enjoy the project management side - organizing the work.', value: 'Project Management', category: 'skill', nextQuestionId: 'business_q8' },
      { text: 'I like leading, but only on short-term projects.', value: 'Team Lead', category: 'skill', nextQuestionId: 'business_q8' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q8' },
  ] },
  business_q8: { id: 'business_q8', question: 'Is understanding the stock market and financial instruments interesting to you?', options: [
      { text: 'Yes, I want to be an investor or a trader.', value: 'Investing', category: 'interest', nextQuestionId: 'business_q9' }, 
      { text: 'I\'m more interested in personal finance and financial planning.', value: 'Financial Planning', category: 'interest', nextQuestionId: 'business_q9' },
      { text: 'I prefer managing a company\'s finances (Corporate Finance).', value: 'Corporate Finance', category: 'interest', nextQuestionId: 'business_q9' },
      { text: 'It seems too abstract and complicated.', value: 'Not Investing', category: 'interest', nextQuestionId: 'business_q9' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q9' },
  ] },
  business_q9: { id: 'business_q9', question: 'What about managing the day-to-day workings of a company (Operations)?', options: [
      { text: 'Yes, I love making things run smoothly and efficiently.', value: 'Operations', category: 'interest', nextQuestionId: 'business_q10' }, 
      { text: 'I\'d rather focus on long-term strategy and growth.', value: 'Not Operations', category: 'interest', nextQuestionId: 'business_q10' },
      { text: 'I enjoy improving processes to make them better.', value: 'Process Improvement', category: 'interest', nextQuestionId: 'business_q10' },
      { text: 'I\'m interested in the logistics and supply chain side.', value: 'Logistics', category: 'interest', nextQuestionId: 'business_q10' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q10' },
  ] },
  business_q10: { id: 'business_q10', question: 'Are you interested in building a brand\'s image and communicating with the public?', options: [
      { text: 'Yes, I love branding, storytelling, and public relations.', value: 'Brand Management', category: 'interest', nextQuestionId: 'business_q11' }, 
      { text: 'I\'m more of a numbers and analytics person.', value: 'Not Branding', category: 'interest', nextQuestionId: 'business_q11' },
      { text: 'I enjoy using social media to build a brand.', value: 'Social Media Marketing', category: 'interest', nextQuestionId: 'business_q11' },
      { text: 'I\'m interested in crisis management and communication.', value: 'Crisis Communication', category: 'interest', nextQuestionId: 'business_q11' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q11' },
  ] },
  business_q11: { id: 'business_q11', question: 'How do you feel about creating advertising campaigns?', options: [
      { text: 'Sounds fun and creative! I want to make memorable ads.', value: 'Advertising', category: 'interest', nextQuestionId: 'business_q12' }, 
      { text: 'I\'m more interested in digital advertising and SEO/SEM.', value: 'Digital Advertising', category: 'interest', nextQuestionId: 'business_q12' },
      { text: 'I prefer analyzing the results of campaigns.', value: 'Campaign Analysis', category: 'interest', nextQuestionId: 'business_q12' },
      { text: 'Not my area of interest, it feels manipulative.', value: 'Not Advertising', category: 'interest', nextQuestionId: 'business_q12' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q12' },
  ] },
  business_q12: { id: 'business_q12', question: 'Would you be interested in the legal side of business, like contracts and compliance?', options: [
      { text: 'Yes, ensuring a business follows the rules is critical.', value: 'Business Law', category: 'interest', nextQuestionId: 'business_q13' }, 
      { text: 'No, that sounds too restrictive and boring.', value: 'Not Law', category: 'interest', nextQuestionId: 'business_q13' },
      { text: 'I\'m interested in intellectual property (trademarks, patents).', value: 'IP Law', category: 'interest', nextQuestionId: 'business_q13' },
      { text: 'I\'d prefer to work on the ethical guidelines for a company.', value: 'Business Ethics', category: 'interest', nextQuestionId: 'business_q13' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q13' },
  ] },
  business_q13: { id: 'business_q13', question: 'Does recruiting, hiring, and managing employees (Human Resources) seem rewarding?', options: [
      { text: 'Yes, I love helping people grow their careers.', value: 'Human Resources', category: 'interest', nextQuestionId: 'business_q14' }, 
      { text: 'I\'m more interested in training and development.', value: 'Training & Development', category: 'interest', nextQuestionId: 'business_q14' },
      { text: 'I want to focus on creating a great company culture.', value: 'Company Culture', category: 'interest', nextQuestionId: 'business_q14' },
      { text: 'I prefer to focus on product, customers, or finance.', value: 'Not HR', category: 'interest', nextQuestionId: 'business_q14' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q14' },
  ] },
  business_q14: { id: 'business_q14', question: 'Are you interested in international business and global markets?', options: [
      { text: 'Yes, I want to work on a global scale and travel.', value: 'International Business', category: 'interest', nextQuestionId: 'business_q15' }, 
      { text: 'I prefer to focus on the domestic or local market.', value: 'Local Business', category: 'interest', nextQuestionId: 'business_q15' },
      { text: 'I\'m interested in global logistics and supply chains.', value: 'Global Supply Chain', category: 'interest', nextQuestionId: 'business_q15' },
      { text: 'I\'m fascinated by different cultures and how they do business.', value: 'Cross-cultural Business', category: 'interest', nextQuestionId: 'business_q15' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'business_q15' },
  ] },
  business_q15: { id: 'business_q15', question: 'What about managing the supply chain, from manufacturing to delivery?', options: [
      { text: 'Yes, I love logistics and making complex systems efficient.', value: 'Supply Chain Management', category: 'interest', nextQuestionId: 'shared_q16' }, 
      { text: 'I\'m more interested in sourcing materials and procurement.', value: 'Procurement', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'I enjoy the transportation and shipping side of things.', value: 'Logistics', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'No, that seems like too much coordination and stress.', value: 'Not Supply Chain', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'shared_q16' },
  ] },

  // --- COMMUNITY BRANCH (Questions 2-15) ---
  community_q2: {
    id: 'community_q2',
    question: 'How would you like to help your community?',
    options: [
      { text: 'By teaching and sharing knowledge (Education).', value: 'Education', category: 'interest', nextQuestionId: 'community_q3' },
      { text: 'By ensuring justice and safety (Public Service/Law).', value: 'Public Service', category: 'interest', nextQuestionId: 'community_q3' },
      { text: 'By providing healthcare and wellness support.', value: 'Healthcare', category: 'interest', nextQuestionId: 'community_q3' },
      { text: 'By organizing and advocating for change (Social Work/Activism).', value: 'Social Work', category: 'interest', nextQuestionId: 'community_q3' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q3' },
    ],
  },
  community_q3: { id: 'community_q3', question: 'Would you prefer working with children, adults, or the community as a whole?', options: [
      { text: 'Children and young adults.', value: 'Work with Children', category: 'interest', nextQuestionId: 'community_q4' }, 
      { text: 'Adults and seniors.', value: 'Work with Adults', category: 'interest', nextQuestionId: 'community_q4' }, 
      { text: 'The community as a whole, on policy and programs.', value: 'Community-wide', category: 'interest', nextQuestionId: 'community_q4' },
      { text: 'With families and groups.', value: 'Work with Families', category: 'interest', nextQuestionId: 'community_q4' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q4' },
  ] },
  community_q4: { id: 'community_q4', question: 'Are you more interested in being a classroom teacher or a school administrator?', options: [
      { text: 'A classroom teacher, directly educating students.', value: 'Teaching', category: 'interest', nextQuestionId: 'community_q5' }, 
      { text: 'A school administrator, managing the school.', value: 'Administration', category: 'interest', nextQuestionId: 'community_q5' },
      { text: 'A specialist, like a school counselor or librarian.', value: 'Specialist', category: 'interest', nextQuestionId: 'community_q5' },
      { text: 'I\'m interested in developing curriculum and educational materials.', value: 'Curriculum Development', category: 'interest', nextQuestionId: 'community_q5' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q5' },
  ] },
  community_q5: { id: 'community_q5', question: 'How do you feel about being a first responder, like a firefighter or police officer?', options: [
      { text: 'I\'m ready to help in emergencies, I thrive under pressure.', value: 'First Responder', category: 'interest', nextQuestionId: 'community_q6' }, 
      { text: 'That\'s too much pressure and risk for me.', value: 'Not First Responder', category: 'interest', nextQuestionId: 'community_q6' },
      { text: 'I\'m more interested in the paramedic/EMT medical side.', value: 'EMT/Paramedic', category: 'interest', nextQuestionId: 'community_q6' },
      { text: 'I prefer a preventative role in public safety.', value: 'Public Safety', category: 'interest', nextQuestionId: 'community_q6' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q6' },
  ] },
  community_q6: { id: 'community_q6', question: 'Would you be interested in working for the government or for a non-profit organization?', options: [
      { text: 'Government, for stability and wide-scale impact.', value: 'Government', category: 'interest', nextQuestionId: 'community_q7' }, 
      { text: 'A non-profit, for passion-driven and focused work.', value: 'Non-profit', category: 'interest', nextQuestionId: 'community_q7' },
      { text: 'An NGO (Non-Governmental Organization) on an international level.', value: 'NGO', category: 'interest', nextQuestionId: 'community_q7' },
      { text: 'Either, as long as I\'m making a difference.', value: 'Impact-focused', category: 'interest', nextQuestionId: 'community_q7' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q7' },
  ] },
  community_q7: { id: 'community_q7', question: 'Does providing mental health support as a counselor or therapist appeal to you?', options: [
      { text: 'Yes, I want to help people navigate their struggles one-on-one.', value: 'Counseling', category: 'interest', nextQuestionId: 'community_q8' }, 
      { text: 'I\'m more interested in marriage and family therapy.', value: 'Family Therapy', category: 'interest', nextQuestionId: 'community_q8' },
      { text: 'I\'m interested in clinical psychology research.', value: 'Psychology Research', category: 'interest', nextQuestionId: 'community_q8' },
      { text: 'The emotional toll might be too high for me.', value: 'Not Counseling', category: 'interest', nextQuestionId: 'community_q8' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q8' },
  ] },
  community_q8: { id: 'community_q8', question: 'Are you interested in advocating for social change and justice?', options: [
      { text: 'Yes, I want to be an activist and organize movements.', value: 'Social Justice Activism', category: 'interest', nextQuestionId: 'community_q9' }, 
      { text: 'I prefer more direct, individual help through social work.', value: 'Social Work', category: 'interest', nextQuestionId: 'community_q9' },
      { text: 'I want to advocate through law and policy.', value: 'Public Interest Law', category: 'interest', nextQuestionId: 'community_q9' },
      { text: 'I prefer to work within established systems for change.', value: 'Systemic Change', category: 'interest', nextQuestionId: 'community_q9' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q9' },
  ] },
  community_q9: { id: 'community_q9', question: 'Would you enjoy urban planning and designing better cities?', options: [
      { text: 'Yes, I want to design sustainable and livable communities.', value: 'Urban Planning', category: 'interest', nextQuestionId: 'community_q10' }, 
      { text: 'I\'m more focused on the people and social services within cities.', value: 'Community Development', category: 'interest', nextQuestionId: 'community_q10' },
      { text: 'I\'m interested in public transportation systems.', value: 'Transportation Planning', category: 'interest', nextQuestionId: 'community_q10' },
      { text: 'I\'m more interested in rural or environmental planning.', value: 'Not Urban Planning', category: 'interest', nextQuestionId: 'community_q10' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q10' },
  ] },
  community_q10: { id: 'community_q10', question: 'What about working in a library and helping people find information?', options: [
      { text: 'I love books and knowledge, being a librarian sounds perfect.', value: 'Librarian', category: 'interest', nextQuestionId: 'community_q11' }, 
      { text: 'I\'m more interested in archiving historical documents.', value: 'Archivist', category: 'interest', nextQuestionId: 'community_q11' },
      { text: 'I would enjoy organizing community programs at a library.', value: 'Library Programs', category: 'interest', nextQuestionId: 'community_q11' },
      { text: 'I prefer more active, hands-on community roles.', value: 'Not Librarian', category: 'interest', nextQuestionId: 'community_q11' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q11' },
  ] },
  community_q11: { id: 'community_q11', question: 'How do you feel about working with the elderly population?', options: [
      { text: 'I find it very rewarding and enjoy their wisdom.', value: 'Gerontology', category: 'interest', nextQuestionId: 'community_q12' }, 
      { text: 'I prefer working with children and young people.', value: 'Not Gerontology', category: 'interest', nextQuestionId: 'community_q12' },
      { text: 'I\'m interested in healthcare for the elderly.', value: 'Geriatric Healthcare', category: 'interest', nextQuestionId: 'community_q12' },
      { text: 'I would enjoy organizing recreational activities for seniors.', value: 'Senior Recreation', category: 'interest', nextQuestionId: 'community_q12' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q12' },
  ] },
  community_q12: { id: 'community_q12', question: 'Are you interested in public policy and shaping laws?', options: [
      { text: 'Yes, I want to make a difference at a high level of government.', value: 'Public Policy', category: 'interest', nextQuestionId: 'community_q13' }, 
      { text: 'I prefer grassroots, hands-on work in the community.', value: 'Not Public Policy', category: 'interest', nextQuestionId: 'community_q13' },
      { text: 'I am interested in becoming a politician or diplomat.', value: 'Politics/Diplomacy', category: 'interest', nextQuestionId: 'community_q13' },
      { text: 'I\'m interested in analyzing policy, not creating it.', value: 'Policy Analysis', category: 'interest', nextQuestionId: 'community_q13' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q13' },
  ] },
  community_q13: { id: 'community_q13', question: 'Would you be interested in being a social worker?', options: [
      { text: 'Yes, I want to provide direct support to families and individuals in need.', value: 'Social Work', category: 'interest', nextQuestionId: 'community_q14' }, 
      { text: 'The emotional toll might be too high for me.', value: 'Not Social Work', category: 'interest', nextQuestionId: 'community_q14' },
      { text: 'I am specifically interested in child protective services.', value: 'Child Protective Services', category: 'interest', nextQuestionId: 'community_q14' },
      { text: 'I prefer working on a macro level, changing the systems that affect people.', value: 'Macro Social Work', category: 'interest', nextQuestionId: 'community_q14' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q14' },
  ] },
  community_q14: { id: 'community_q14', question: 'Does fundraising for a good cause sound appealing?', options: [
      { text: 'Yes, I can be very persuasive for a cause I believe in.', value: 'Fundraising', category: 'interest', nextQuestionId: 'community_q15' }, 
      { text: 'I\'m more interested in writing grants for non-profits.', value: 'Grant Writing', category: 'interest', nextQuestionId: 'community_q15' },
      { text: 'I enjoy planning and executing fundraising events.', value: 'Event Planning', category: 'interest', nextQuestionId: 'community_q15' },
      { text: 'No, I don\'t enjoy asking people for money.', value: 'Not Fundraising', category: 'interest', nextQuestionId: 'community_q15' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'community_q15' },
  ] },
  community_q15: { id: 'community_q15', question: 'What about working in disaster relief and humanitarian aid?', options: [
      { text: 'Yes, I want to help people in times of crisis, wherever they are.', value: 'Humanitarian Aid', category: 'interest', nextQuestionId: 'shared_q16' }, 
      { text: 'I prefer a more stable and predictable work environment.', value: 'Not Aid Worker', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'I\'m interested in the logistics of delivering aid.', value: 'Aid Logistics', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'I want to work on long-term development projects, not immediate relief.', value: 'International Development', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'shared_q16' },
  ] },
  
  // --- SPORTS BRANCH (Questions 2-15) ---
  sports_q2: {
    id: 'sports_q2',
    question: 'What role in the world of sports excites you most?',
    options: [
      { text: 'Playing and competing as an athlete.', value: 'Athlete', category: 'interest', nextQuestionId: 'sports_q3' },
      { text: 'Coaching a team and developing strategy.', value: 'Coaching', category: 'interest', nextQuestionId: 'sports_q3' },
      { text: 'The business and management side of a team or league.', value: 'Sports Management', category: 'interest', nextQuestionId: 'sports_q3' },
      { text: 'The health and science of athlete performance.', value: 'Sports Science', category: 'interest', nextQuestionId: 'sports_q3' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q3' },
    ],
  },
  sports_q3: { id: 'sports_q3', question: 'Are you more interested in individual sports (like tennis or track) or team sports (like soccer or basketball)?', options: [
      { text: 'Individual sports, where success is all on me.', value: 'Individual Sports', category: 'interest', nextQuestionId: 'sports_q4' }, 
      { text: 'Team sports, I love the camaraderie and collaboration.', value: 'Team Sports', category: 'interest', nextQuestionId: 'sports_q4' },
      { text: 'Extreme or adventure sports.', value: 'Adventure Sports', category: 'interest', nextQuestionId: 'sports_q4' },
      { text: 'I enjoy both equally.', value: 'Both', category: 'interest', nextQuestionId: 'sports_q4' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q4' },
  ] },
  sports_q4: { id: 'sports_q4', question: 'Does analyzing game film and statistics to find an edge appeal to you?', options: [
      { text: 'Yes, I love the strategy and numbers behind the game.', value: 'Sports Analytics', category: 'interest', nextQuestionId: 'sports_q5' }, 
      { text: 'I\'d rather be on the field playing or coaching.', value: 'Not Analytics', category: 'interest', nextQuestionId: 'sports_q5' },
      { text: 'I\'m interested in scouting new talent.', value: 'Scouting', category: 'interest', nextQuestionId: 'sports_q5' },
      { text: 'I like analyzing for betting or fantasy sports.', value: 'Sports Gaming', category: 'interest', nextQuestionId: 'sports_q5' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q5' },
  ] },
  sports_q5: { id: 'sports_q5', question: 'How do you feel about helping athletes recover from injuries (Physical Therapy)?', options: [
      { text: 'I find it very fulfilling to help someone get back in the game.', value: 'Physical Therapy', category: 'interest', nextQuestionId: 'sports_q6' }, 
      { text: 'I\'m more interested in strength and conditioning to prevent injuries.', value: 'Strength & Conditioning', category: 'interest', nextQuestionId: 'sports_q6' },
      { text: 'I\'m interested in the role of a team doctor.', value: 'Sports Medicine', category: 'interest', nextQuestionId: 'sports_q6' },
      { text: 'I\'m a bit squeamish and prefer non-medical roles.', value: 'Not PT', category: 'interest', nextQuestionId: 'sports_q6' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q6' },
  ] },
  sports_q6: { id: 'sports_q6', question: 'Would you be interested in reporting on sports as a journalist or broadcaster?', options: [
      { text: 'Yes, I want to be the voice of the game or write about it.', value: 'Sports Journalism', category: 'interest', nextQuestionId: 'sports_q7' }, 
      { text: 'I\'m more interested in sports photography or videography.', value: 'Sports Media', category: 'interest', nextQuestionId: 'sports_q7' },
      { text: 'I would enjoy working on the production of a live sports broadcast.', value: 'Broadcast Production', category: 'interest', nextQuestionId: 'sports_q7' },
      { text: 'No, I prefer to participate rather than commentate.', value: 'Not Journalism', category: 'interest', nextQuestionId: 'sports_q7' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q7' },
  ] },
  sports_q7: { id: 'sports_q7', question: 'What about managing a sports team or league?', options: [
      { text: 'Yes, I want to be a General Manager and build a winning organization.', value: 'General Manager', category: 'interest', nextQuestionId: 'sports_q8' }, 
      { text: 'I\'m more focused on managing the business and finances.', value: 'Sports Finance', category: 'interest', nextQuestionId: 'sports_q8' },
      { text: 'I prefer managing the players and their needs.', value: 'Player Relations', category: 'interest', nextQuestionId: 'sports_q8' },
      { text: 'I\'m more interested in coaching the team directly.', value: 'Not GM', category: 'interest', nextQuestionId: 'sports_q8' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q8' },
  ] },
  sports_q8: { id: 'sports_q8', question: 'Does representing athletes and negotiating their contracts (Sports Agent) sound exciting?', options: [
      { text: 'Yes, I want to advocate for players and get them the best deals.', value: 'Sports Agent', category: 'interest', nextQuestionId: 'sports_q9' }, 
      { text: 'I\'m more interested in the legal side of sports.', value: 'Sports Law', category: 'interest', nextQuestionId: 'sports_q9' },
      { text: 'I would prefer to work for a team in contract negotiations.', value: 'Team Management', category: 'interest', nextQuestionId: 'sports_q9' },
      { text: 'No, that\'s too much business and negotiation for me.', value: 'Not Agent', category: 'interest', nextQuestionId: 'sports_q9' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q9' },
  ] },
  sports_q9: { id: 'sports_q9', question: 'Are you interested in the science of nutrition and how it affects performance?', options: [
      { text: 'Yes, I believe optimizing diet is key to winning.', value: 'Sports Nutrition', category: 'interest', nextQuestionId: 'sports_q10' }, 
      { text: 'Not my main interest, I\'m more into training and strategy.', value: 'Not Nutrition', category: 'interest', nextQuestionId: 'sports_q10' },
      { text: 'I am interested in cooking for athletes.', value: 'Sports Chef', category: 'interest', nextQuestionId: 'sports_q10' },
      { text: 'I want to develop new sports nutrition products.', value: 'Product Development', category: 'interest', nextQuestionId: 'sports_q10' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q10' },
  ] },
  sports_q10: { id: 'sports_q10', question: 'Would you enjoy being a referee or umpire?', options: [
      { text: 'Yes, I believe in fair play and know the rulebook inside-out.', value: 'Referee', category: 'interest', nextQuestionId: 'sports_q11' }, 
      { text: 'No, I don\'t want to be the one making the tough, controversial calls.', value: 'Not Referee', category: 'interest', nextQuestionId: 'sports_q11' },
      { text: 'I\'m interested in managing officials for a league.', value: 'Officiating Management', category: 'interest', nextQuestionId: 'sports_q11' },
      { text: 'I\'d rather be a coach and argue with the ref!', value: 'Coaching Mentality', category: 'interest', nextQuestionId: 'sports_q11' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q11' },
  ] },
  sports_q11: { id: 'sports_q11', question: 'What about marketing a team or a major sporting event?', options: [
      { text: 'Yes, I love creating hype and a great fan experience.', value: 'Sports Marketing', category: 'interest', nextQuestionId: 'sports_q12' }, 
      { text: 'I prefer working on sponsorships and corporate partnerships.', value: 'Sponsorships', category: 'interest', nextQuestionId: 'sports_q12' },
      { text: 'I enjoy using social media to engage with fans.', value: 'Sports Social Media', category: 'interest', nextQuestionId: 'sports_q12' },
      { text: 'No, I prefer the on-field action to the business side.', value: 'Not Marketing', category: 'interest', nextQuestionId: 'sports_q12' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q12' },
  ] },
  sports_q12: { id: 'sports_q12', question: 'Are you interested in designing sports equipment or apparel?', options: [
      { text: 'Yes, I want to innovate the gear that helps athletes perform.', value: 'Equipment Design', category: 'interest', nextQuestionId: 'sports_q13' }, 
      { text: 'I\'m more interested in testing the equipment for performance.', value: 'Equipment Testing', category: 'interest', nextQuestionId: 'sports_q13' },
      { text: 'I want to design the fashion and apparel side of sportswear.', value: 'Sportswear Design', category: 'interest', nextQuestionId: 'sports_q13' },
      { text: 'Not really, I\'m more interested in the athletes themselves.', value: 'Not Design', category: 'interest', nextQuestionId: 'sports_q13' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q13' },
  ] },
  sports_q13: { id: 'sports_q13', question: 'Does managing a stadium or sports facility seem interesting?', options: [
      { text: 'Yes, I love the idea of creating a great fan experience from top to bottom.', value: 'Facility Management', category: 'interest', nextQuestionId: 'sports_q14' }, 
      { text: 'I\'m more interested in managing the turf and grounds.', value: 'Groundskeeper', category: 'interest', nextQuestionId: 'sports_q14' },
      { text: 'I want to be in charge of event operations on game day.', value: 'Event Operations', category: 'interest', nextQuestionId: 'sports_q14' },
      { text: 'I\'m more focused on the team, not the building they play in.', value: 'Not Facility', category: 'interest', nextQuestionId: 'sports_q14' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q14' },
  ] },
  sports_q14: { id: 'sports_q14', question: 'Would you be interested in the psychology of performance and motivation?', options: [
      { text: 'Yes, the mental game is just as important as the physical one.', value: 'Sports Psychology', category: 'interest', nextQuestionId: 'sports_q15' }, 
      { text: 'I prefer focusing on physical training and conditioning.', value: 'Not Psychology', category: 'interest', nextQuestionId: 'sports_q15' },
      { text: 'I\'m interested in team dynamics and cohesion.', value: 'Team Psychology', category: 'interest', nextQuestionId: 'sports_q15' },
      { text: 'I want to be a life coach for athletes.', value: 'Athlete Life Coach', category: 'interest', nextQuestionId: 'sports_q15' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'sports_q15' },
  ] },
  sports_q15: { id: 'sports_q15', question: 'How about a role in community sports development, helping kids get active?', options: [
      { text: 'Yes, I want to promote health and fun at the grassroots level.', value: 'Community Sports', category: 'interest', nextQuestionId: 'shared_q16' }, 
      { text: 'I prefer the high-performance, professional level of sport.', value: 'Not Community', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'I\'m interested in adaptive sports for people with disabilities.', value: 'Adaptive Sports', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: 'I would enjoy organizing local leagues and tournaments.', value: 'League Organization', category: 'interest', nextQuestionId: 'shared_q16' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'shared_q16' },
  ] },


  // --- SHARED CONCLUDING QUESTIONS (Questions 16-20) ---
  shared_q16: {
    id: 'shared_q16',
    question: 'When you work on a project, do you prefer to work alone or with a team?',
    options: [
      { text: 'Alone, I focus better by myself.', value: 'Independent', category: 'personality', nextQuestionId: 'shared_q17' },
      { text: 'With a team, I love collaborating.', value: 'Collaborative', category: 'personality', nextQuestionId: 'shared_q17' },
      { text: 'In a small group of 2-3 people.', value: 'Small Team', category: 'personality', nextQuestionId: 'shared_q17' },
      { text: 'I like a mix of both solo work and team collaboration.', value: 'Hybrid', category: 'personality', nextQuestionId: 'shared_q17' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'shared_q17' },
    ],
  },
  shared_q17: {
    id: 'shared_q17',
    question: 'Which work environment sounds best?',
    options: [
      { text: 'A predictable and structured office.', value: 'Structured', category: 'personality', nextQuestionId: 'shared_q18' },
      { text: 'A fast-paced, ever-changing environment.', value: 'Dynamic', category: 'personality', nextQuestionId: 'shared_q18' },
      { text: 'Working outdoors or in the field.', value: 'Outdoors', category: 'personality', nextQuestionId: 'shared_q18' },
      { text: 'A remote or flexible work-from-home setup.', value: 'Remote', category: 'personality', nextQuestionId: 'shared_q18' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'shared_q18' },
    ],
  },
  shared_q18: {
    id: 'shared_q18',
    question: 'Are you more of a big-picture thinker or detail-oriented?',
    options: [
      { text: 'Big-picture, I focus on the overall vision and strategy.', value: 'Big-Picture Thinker', category: 'skill', nextQuestionId: 'shared_q19' },
      { text: 'Detail-oriented, I focus on the small but crucial details.', value: 'Detail-Oriented', category: 'skill', nextQuestionId: 'shared_q19' },
      { text: 'I\'m a balance of both, I can zoom in and out as needed.', value: 'Balanced', category: 'skill', nextQuestionId: 'shared_q19' },
      { text: 'I prefer to execute on a plan someone else has made.', value: 'Execution-focused', category: 'skill', nextQuestionId: 'shared_q19' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'shared_q19' },
    ],
  },
  shared_q19: {
    id: 'shared_q19',
    question: 'How do you prefer to learn new things?',
    options: [
      { text: 'By reading books and articles.', value: 'Reading/Writing', category: 'learningStyle', nextQuestionId: 'shared_q20' },
      { text: 'Through videos, diagrams, and observation (Visual).', value: 'Visual', category: 'learningStyle', nextQuestionId: 'shared_q20' },
      { text: 'By listening to lectures and podcasts (Auditory).', value: 'Auditory', category: 'learningStyle', nextQuestionId: 'shared_q20' },
      { text: 'By doing it myself and hands-on practice (Kinesthetic).', value: 'Kinesthetic', category: 'learningStyle', nextQuestionId: 'shared_q20' },
      { text: "I can't decide", value: 'skip', category: 'personality', nextQuestionId: 'shared_q20' },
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
      { text: 'A good work-life balance.', value: 'Work-Life Balance', category: 'personality' },
    ],
  },
};

    

    
