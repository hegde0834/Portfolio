export const PERSONAL_INFO = {
  fullName: 'Akshay Madhukeshwar Hegde',
  displayName: 'Akshay Hegde',
  brandLogo: 'AKSHAY.',
  headline: 'Full Stack Developer | Software Developer | Machine Learning Intern | MCA Student',
  tagline: 'I build modern web applications and intelligent solutions that solve real-world problems.',
  aboutIntro:
    'I am a Master of Computer Applications (MCA) student at the National Institute of Engineering (NIE), Mysuru, passionate about building scalable full-stack web applications and practical AI/ML systems.',
  aboutDetails: [
    'With a strong foundation from my Bachelor of Computer Applications (BCA) at NIE First Grade College, Mysuru, I combine clean software engineering principles with hands-on problem solving across React, Node.js, PHP, MySQL, Firebase, and Python.',
    'From real-time Indian Sign Language gesture recognition using MediaPipe and XGBoost to full-stack booking and rental platforms, I focus on creating intuitive, reliable, and impactful digital products while continuously learning emerging technologies.',
  ],
  location: 'Mysuru, Karnataka, India',
  email: 'hegde0834@gmail.com',
  githubUsername: 'hegde0834',
  githubUrl: 'https://github.com/hegde0834',
  linkedinUrl: 'https://www.linkedin.com/in/akshay-hegde-305938317',
  resumeUrl: '/Akshay_Hegde_Resume.html',
  availabilityBadge: 'Open to Opportunities',
};

// Easily editable skills configuration — add, remove, or adjust items here
export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    accent: 'from-violet-500 to-cyan-400',
    skills: [
      { name: 'HTML5', level: 'Advanced' },
      { name: 'CSS3', level: 'Advanced' },
      { name: 'JavaScript', level: 'Advanced' },
      { name: 'React.js', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Advanced' },
      { name: 'TypeScript', level: 'Intermediate' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    accent: 'from-cyan-400 to-blue-500',
    skills: [
      { name: 'Node.js', level: 'Intermediate' },
      { name: 'Express.js', level: 'Intermediate' },
      { name: 'PHP', level: 'Intermediate' },
      { name: 'Flask', level: 'Intermediate' },
      { name: 'REST APIs', level: 'Advanced' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    accent: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'Python', level: 'Advanced' },
      { name: 'JavaScript', level: 'Advanced' },
      { name: 'C', level: 'Intermediate' },
      { name: 'PHP', level: 'Intermediate' },
    ],
  },
  {
    id: 'database',
    title: 'Databases & Cloud',
    accent: 'from-emerald-400 to-cyan-500',
    skills: [
      { name: 'MySQL', level: 'Advanced' },
      { name: 'Firebase', level: 'Intermediate' },
      { name: 'Cloud Firestore', level: 'Intermediate' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    accent: 'from-fuchsia-500 to-violet-500',
    skills: [
      { name: 'Machine Learning', level: 'Intermediate' },
      { name: 'TensorFlow', level: 'Intermediate' },
      { name: 'XGBoost', level: 'Intermediate' },
      { name: 'OpenCV', level: 'Intermediate' },
      { name: 'MediaPipe', level: 'Intermediate' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    accent: 'from-amber-400 to-orange-500',
    skills: [
      { name: 'Git', level: 'Advanced' },
      { name: 'GitHub', level: 'Advanced' },
      { name: 'VS Code', level: 'Advanced' },
      { name: 'Vite', level: 'Advanced' },
    ],
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'National Institute of Engineering (NIE), Mysuru',
    affiliation: 'Affiliated with Visvesvaraya Technological University (VTU)',
    period: '2025 – 2027',
    status: 'Currently Pursuing',
    description:
      'Focused on full-stack web engineering, software architecture, artificial intelligence, computer vision, and practical database systems.',
    highlights: [
      'Developed SAMANVAYA 2.0, the official MCA college fest website with responsive design and modern navigation.',
      'Built an AI-powered Indian Sign Language (ISL) Assistive Communication System using Python, MediaPipe, XGBoost, and Flask.',
      'Active focus on full-stack applications, machine learning pipelines, and clean software design.',
    ],
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'NIE First Grade College, Mysuru',
    affiliation: 'Undergraduate Computer Science Foundation',
    period: 'Completed',
    status: 'Graduated',
    description:
      'Built a strong academic and practical foundation in computer science, structured programming in C and Python, relational database management (MySQL), and web application development.',
    highlights: [
      'Core coursework in Data Structures, DBMS, Operating Systems, and Software Engineering.',
      'Built foundational web applications using HTML, CSS, JavaScript, PHP, and MySQL.',
    ],
  },
];

export const JOURNEY_TIMELINE = [
  {
    id: 'isl-major',
    role: 'AI & Machine Learning Project Lead',
    organization: 'Indian Sign Language Assistive Communication System',
    period: '2026',
    type: 'Major Technical Project',
    description:
      'Engineered a real-time A–Z Indian Sign Language recognition web application using MediaPipe hand-landmark extraction, OpenCV, and XGBoost classification served via Flask, complete with text-to-speech, quizzes, and video lessons.',
    tags: ['Python', 'MediaPipe', 'XGBoost', 'OpenCV', 'Flask'],
  },
  {
    id: 'fullstack-builds',
    role: 'Full Stack Web Developer (Project Portfolio)',
    organization: 'Mysuru Drive & CelebrationCraft',
    period: '2026',
    type: 'Practical Full-Stack Engineering',
    description:
      'Designed and implemented end-to-end web platforms including Mysuru Drive (React + PHP + MySQL car rental system with admin dashboard) and CelebrationCraft (React + Firebase Authentication + Cloud Firestore event booking app).',
    tags: ['React', 'PHP', 'MySQL', 'Firebase', 'Node.js'],
  },
  {
    id: 'samanvaya-web',
    role: 'Web Developer — SAMANVAYA 2.0',
    organization: 'MCA Department Fest, NIE Mysuru',
    period: '2026',
    type: 'Academic & Campus Initiative',
    description:
      'Built and deployed SAMANVAYA 2.0, the digital event showcase for the MCA college fest, emphasizing clean typography, responsive layouts, and intuitive event discovery.',
    tags: ['TypeScript', 'React', 'Tailwind CSS', 'Vercel'],
  },
  {
    id: 'ml-intern-focus',
    role: 'Machine Learning & Software Development',
    organization: 'Continuous Technical Learning',
    period: 'Ongoing',
    type: 'Skill Development',
    description:
      'Exploring TensorFlow, computer vision, voice/text AI chatbots, and scalable REST APIs with Node.js and Express.js while preparing for software developer and ML engineering roles.',
    tags: ['TensorFlow', 'Node.js', 'Express.js', 'REST APIs'],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    title: 'Full Stack Web Development & Modern JavaScript',
    issuer: 'Self-Directed & Academic Coursework',
    description: 'Hands-on mastery of React.js, Node.js, Express.js, Tailwind CSS, PHP, and MySQL through production-grade projects.',
    status: 'Verified via Projects',
  },
  {
    id: 'cert-2',
    title: 'Applied Machine Learning & Computer Vision',
    issuer: 'Academic & Project Implementation',
    description: 'Practical implementation of MediaPipe, OpenCV, XGBoost, and TensorFlow in real-time gesture recognition and predictive modeling.',
    status: 'Verified via Projects',
  },
];
