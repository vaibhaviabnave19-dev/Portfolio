// =========================================================================
// PORTFOLIO DATA
// -------------------------------------------------------------------------
// This is the ONLY file you need to edit to customize your portfolio.
// Replace every [PLACEHOLDER] below with your real information.
// Do not rename the keys — components read these exact property names.
// See README.md at the project root for a full walkthrough.
// =========================================================================

export const siteMeta = {
  initials: 'VA', // e.g. "AR" — shown in the navbar logo
  name: 'Vaibhavi Abnave',
  favicon: '/favicon.ico',
};

export const navLinks = [
  { label: 'My Journey', href: '#journey' },
  { label: 'Technical Expertise', href: '#expertise' },
  { label: 'Selected Work', href: '#work' },
  { label: 'Experience & Highlights', href: '#experience' },
  { label: 'Beyond the Screen', href: '#beyond' },
  { label: "Let's Connect", href: '#connect' },
];

// -------------------------------------------------------------------------
// HERO
// -------------------------------------------------------------------------
export const hero = {
  eyebrow: 'Aspiring Software Engineer | Computer Science Student',
  name: 'Vaibhavi Abnave',
  title: 'Building Practical Solutions Through Code & AI',
  intro: 'Computer Science Engineering student at Amity University Mumbai passionate about Artificial Intelligence, Machine Learning, and Full-Stack Development. I enjoy building practical software solutions that solve real-world problems while continuously learning and growing as an engineer.',
  badges: ['Artificial Intelligence',
  'Machine Learning',
  'Full Stack',
  'React',
  'Python',
  'Problem Solving',
],
  ctaPrimary: { label: 'View Projects', href: '#work' },
  ctaSecondary: { label: 'Download Resume', href: '/resume.pdf' },
  ctaTertiary: { label: "Let's Connect", href: '#connect' },
  stats: [
    { value: '5+', label: 'Projects Built' },
    { value: '2', label: 'Hackathons' },
    { value: "02", label: "Internships" },
    { value: '9.00', label: "SGPA" },
  ],
  quote: 'Learning. Building. Evolving.',
  floatingCards: [
    { title: 'AI & Machine Learning', caption: 'Models, data, and applied research' },
    { title: 'Full Stack Development', caption: 'Modern web applications' },
    { title: 'Problem Solving', caption: 'DSA, competitive programming' },
    { title: 'Hackathons', caption: 'Innovation under pressure' },
    { title: 'Continuous Learning', caption: 'Always shipping something new' },
    { title: 'Software Development', caption: 'Clean, scalable, thoughtful code' },
  ],
};

// -------------------------------------------------------------------------
// SECTION 1 — MY JOURNEY
// -------------------------------------------------------------------------
export const journey = {
  eyebrow: 'My Journey',
  heading: 'Curiosity Started It All.',
  paragraphs: [
  "Hi, I'm Vaibhavi Rajesh Abnave, a second-year B.Tech Computer Science Engineering student at Amity University Mumbai with a strong interest in Software Development, Artificial Intelligence, Machine Learning, and Full-Stack Web Development. Through academic learning, personal projects, internships, and hackathons, I have been building a solid technical foundation while exploring how technology can be used to solve real-world challenges.",

  "My journey has given me hands-on experience in developing web applications, working on machine learning projects, building predictive models, and practical implementation. As a member of the Google Developer Group (GDG), I actively participate in technical events, workshops, and collaborative learning. Focused on building scalable, user-centric applications, continuously strengthening my problem-solving abilities, and contributing to meaningful technology-driven solutions.",
  ],
  sideNote: {
    label: 'Currently',
    text: 'Exploring AI & Machine Learning | Building Full Stack Web Applications | Python | DSA',
  },
  education: {
    university: 'Amity University Mumbai',
    degree: 'B.Tech in Computer Science Engineering',
    duration: '2025 — 2029',
    cgpa: '9.00',
  },
};

// -------------------------------------------------------------------------
// SECTION 2 — TECHNICAL EXPERTISE
// -------------------------------------------------------------------------
export const skillGroups = [
  {
    category: 'Programming Languages',
    skills: ['Python', 'JavaScript','C-Programming','HTML', 'CSS'],
  },
  {
    category: 'Frontend',
    skills: ['React', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'Rest APIs'],
  },
  {
    category: 'Databases',
    skills: ['MongoDB'],
  },
  {
    category: 'AI & Machine Learning',
    skills: ['Python-Scikit-learn,Pandas,Numpy', 'Google Colab', 'Data Processing, ML Modelling, Data Evaluations'],
  },
  {
    category: 'Developer Tools',
    skills: ['VS Code', 'Canva', 'Vercel', 'Render', 'Figma' ,'Microsoft Excel'],
  },
  {
    category: 'Version Control',
    skills: ['Git', 'GitHub'],
  },
  {
    category: 'Soft Skills',
    skills: ['German','Problem Solving', 'Communication', 'Teamwork'],
  },
];

// -------------------------------------------------------------------------
// SECTION 3 — SELECTED WORK
// -------------------------------------------------------------------------
export const projects = [
  {
    title: 'RYDE',
    description: 'RYDE is an AI-powered ride-hailing platform that compares real-time fares, ETAs, and ride availability across multiple providers. It features secure authentication, intelligent ride recommendations, and a backup ride support system to ensure reliable bookings, delivering a faster and more seamless ride-booking experience.',
    images: [
      '/projects/ryde/1.png',
      '/projects/ryde/2.png',
      '/projects/ryde/3.png',
      '/projects/ryde/4.png',
      '/projects/ryde/5.png',
      '/projects/ryde/6.png'
    ],
    tech: ['React.js • Vite • Framer Motion • CSS • Node.js • Express.js • MongoDB • Mongoose • Twilio • Nodemailer • Google Maps API'],
    github: 'https://github.com/vaibhaviabnave19-dev/Ryde-.git',
    demo: 'https://youtu.be/qO-BfYIjOxs?si=HC7n-cHznovDbBL3',
    featured:true
  },
  {
    title: 'SpendWise – Personal Finance Manager',
    description: 'A full-stack personal finance management application that enables users to track expenses, analyze spending habits, and improve budgeting through an intuitive dashboard. The platform features secure JWT authentication, RESTful API integration, cloud deployment, and an AI-powered financial assistant for personalized guidance.',
    images: [
      '/projects/spendwise/1.png',
      '/projects/spendwise/2.png',
      '/projects/spendwise/3.png',
      '/projects/spendwise/4.png',
      '/projects/spendwise/5.png',
      '/projects/spendwise/6.png'
    ],
    tech: ['React.js • Python • Flask • CSS • HTML5 • Render • Vercel • JWT Authentication • REST API '],
    github: 'https://github.com/vaibhaviabnave19-dev/SpendWise.git',
    demo: 'https://spendwise-nine-rust.vercel.app',
    featured:true
  },
  {
    title: 'Movie Genre Classification',
    description: 'Developed a machine learning model that predicts a movie genre based on its plot summary using Natural Language Processing (NLP). The project involved text preprocessing, feature extraction, model training, and performance evaluation to accurately classify movie genres.',
    images: '/projects/moviegenre.png',
    tech: 'Python • Scikit-learn • TF-IDF vectorization • NLP • LR,NB,SVM Models • Matplotlib • Pandas • NumPy ',
    github: 'https://github.com/vaibhaviabnave19-dev/CODSOFT.git',
    demo: '[PROJECT LIVE DEMO]',
  },
  {
    title: 'Spam SMS-Detector',
    description: 'Developed a machine learning model to classify SMS messages as spam or legitimate using Natural Language Processing (NLP). Performed text preprocessing, TF-IDF vectorization, and trained Naive Bayes, Logistic Regression, and Support Vector Machine (SVM) models to compare performance and improve classification accuracy.',
    images: '/projects/spamsms.png',
    tech: 'Python • Scikit-learn • TF-IDF • NLP • Naive Bayes • Logistic Regression • SVM • Pandas • NumPy',
    github: 'https://github.com/vaibhaviabnave19-dev/CODSOFT.git',
    demo: '[PROJECT LIVE DEMO]',
  },
  {
    title: 'Credit Card Fraud-Detector',
    description: 'Built a machine learning model to detect fraudulent credit card transactions through data preprocessing and feature engineering. Trained and evaluated Logistic Regression, Decision Tree, and Random Forest models to identify fraudulent transactions while optimizing prediction performance.',
    image: '/projects/creditcard.png',
    tech: 'Python • Scikit-learn • Logistic Regression • Decision Tree • Random Forest • Pandas • NumPy • Matplotlib',
    github: 'https://github.com/vaibhaviabnave19-dev/CODSOFT.git',
  }
];

// -------------------------------------------------------------------------
// SECTION 4 — EXPERIENCE & HIGHLIGHTS (timeline)
// Each entry: type controls the small icon/label shown on the timeline.
// Allowed types: 'internship' | 'hackathon' | 'achievement' | 'leadership' | 'certification' | 'academic'
// -------------------------------------------------------------------------
export const timeline = [
  {
    type: 'internship',
    title: 'Machine Learning Intern',
    org: 'CODSOFT',
    date: 'June 2026',
    description: 'Worked on multiple machine learning projects including data preprocessing, feature engineering, model training, prediction, and evaluation using Python, Pandas, NumPy, and Scikit-learn while improving practical AI and data analysis skills.',
  },
  {
    type: 'hackathon',
    entries: [
      {
    title: 'Smart India Hackathon',
    date: 'October 2025',
    description: 'Developed a innovative solution for a Secure Defence Communication Platform using DID-based authentication,encrypted VPN access,role-based controls, and blockchain logging for tamper-proof communication.',
  },
  {
  title: 'Google Developer Group Hackathon',
  date: 'April 2026',
  description: 'Developed RYDE-Compares fare and ETAs across multiple providers and enables secure ride booking with a backup ride support. Successfully demonstrated the working prototype during the hackathon.',
},
    ],
  },
  {
    type: 'certification',
     entries: [
      {
    title: 'Data Analytics Job Simulation',
    org: 'Deloitte Australia (Forage)',
    date: '[June 2026]',
    description: 'Completed a virtual job simulation focused on data analytics, business insights, and data-driven decision-making.',
  },
  {
    title:'Introduction to Cyber Security Job Simulation',
    org: 'Commonwealth Bank (Forage)',
    date: '[June 2026]',
    description: 'Completed Commonwealth Bank Introduction to Cyber Security Virtual Job Simulation on Forage, covering cybersecurity fundamentals, threat analysis, and security best practices.',
  },
  ],
},
{
    type: 'leadership',
    title: 'Event & Venue Management',
    org: 'Amity University Mumbai',
    date: '2025–Present',
    description: `Technical Events:
IC-RACT Conference 2026
Nirmaan

Cultural Event: 
Aminova`,             
  },
];

// -------------------------------------------------------------------------
// SECTION 5 — BEYOND THE SCREEN
// -------------------------------------------------------------------------
export const beyond = [
  { title: 'Activities & Interest', text: 'Dance[Jazz,Contemporary] | Judo | Skating |Fashion.' },
  { title: 'Learning', text: 'Strengthing DSA | Java | AI Fundamentals ' },
  { title: 'Teamwork', text: 'Team Collaboration | Community Engagement' },
  { title: 'Personal Values', text:  'Learning | Integrity | Perseverance' },
];

// -------------------------------------------------------------------------
// SECTION 6 — LET'S CONNECT
// -------------------------------------------------------------------------
export const contact = {
  eyebrow: "Let's Connect",
  heading: 'Open to Opportunities. Ready to Contribute.',
  subheading: 'Currently seeking Research Experiences, Internship/Training opportunities, Collaborative projects, and Software engineering roles where I can learn, contribute, and grow.',
  email: 'vaibhaviabnave19@gmail.com',
  phone: '9076175519',
  linkedin: 'https://www.linkedin.com/in/vaibhavi-abnave-b1133a333/',
  github: 'https://github.com/vaibhaviabnave19-dev',
  location: 'Mumbai,Maharashtra,India',
};

export const footer = {
  text: `© ${new Date().getFullYear()} Vaibhavi Abnave. Designed & built with care.`,
};
