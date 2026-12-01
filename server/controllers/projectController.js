import { fetchGitHubRepositories } from '../services/githubService.js';

const CURATED_PROJECTS = [
  {
    id: 'isl-prediction',
    repoName: 'Indian-Sign-Language-ISL-Prediction-application',
    title: 'Smart Assistive Communication System Using Indian Sign Language',
    shortTitle: 'ISL Assistive Communication',
    category: 'AI & ML',
    featured: true,
    shortDescription:
      'Real-time AI-powered Indian Sign Language (A–Z) recognition system bridging communication gaps via webcam hand-landmark detection and speech synthesis.',
    description:
      'An assistive communication application that recognizes Indian Sign Language (ISL) alphabets in real time using computer vision and machine learning. Built with Python, Flask, MediaPipe, and XGBoost, it supports live webcam prediction, sentence formation, text-to-speech, language translation, interactive quizzes, and video-based learning.',
    technologies: ['Python', 'Flask', 'MediaPipe', 'OpenCV', 'XGBoost', 'JavaScript', 'HTML', 'CSS'],
    features: [
      'Real-time A–Z ISL alphabet recognition via webcam',
      'Hand landmark extraction using MediaPipe & OpenCV',
      'XGBoost machine learning classification pipeline',
      'Text-to-speech output & sentence formation',
      'Interactive learning quiz & video-based lessons',
    ],
    liveUrl: 'https://indian-sign-language-isl-prediction.vercel.app',
    theme: 'violet',
  },
  {
    id: 'mysuru-drive',
    repoName: 'car-rental-system',
    title: 'Mysuru Drive – Car Rental System',
    shortTitle: 'Mysuru Drive',
    category: 'Full Stack',
    featured: true,
    shortDescription:
      'Full-stack self-drive car rental platform with an interactive fleet catalog, dynamic pricing, instant bookings, and a secure admin dashboard.',
    description:
      'Mysuru Drive is a budget-friendly, full-stack self-drive car rental platform built with React, PHP, and MySQL. It provides an interactive vehicle catalog with real vehicle photos, dynamic pricing, instant reservation booking, and an admin dashboard for managing fleet inventory and live customer bookings.',
    technologies: ['React', 'JavaScript', 'PHP', 'MySQL', 'Tailwind CSS'],
    features: [
      'Interactive fleet catalog with real vehicle photography',
      'Dynamic rental pricing & availability filtering',
      'Instant customer booking workflow',
      'Secure admin dashboard for inventory & reservation control',
      'MySQL relational schema with automated indexing',
    ],
    liveUrl: null,
    theme: 'cyan',
  },
  {
    id: 'event-booking',
    repoName: 'event-booking-application',
    title: 'CelebrationCraft – Event Booking Application',
    shortTitle: 'CelebrationCraft',
    category: 'Full Stack',
    featured: true,
    shortDescription:
      'Interactive web platform to discover, customize, and book event decor and celebration packages powered by React and Firebase.',
    description:
      'CelebrationCraft is a modern single-page web application designed to streamline discovery, customization, and booking of event decor and celebration packages—tailored for weddings, haldi ceremonies, milestone birthdays, and baby showers—backed by Firebase Authentication and Cloud Firestore.',
    technologies: ['React', 'JavaScript', 'Firebase', 'Cloud Firestore', 'Firebase Auth'],
    features: [
      'Curated celebration & decor package catalog',
      'Interactive package customization & booking management',
      'Firebase Authentication for secure user accounts',
      'Real-time booking persistence with Cloud Firestore',
    ],
    liveUrl: null,
    theme: 'amber',
  },
  {
    id: 'samanvaya-fest',
    repoName: 'SAMANVAYA-FEST',
    title: 'SAMANVAYA 2.0 – MCA College Fest Website',
    shortTitle: 'SAMANVAYA 2.0',
    category: 'Frontend',
    featured: true,
    shortDescription:
      'Official digital platform for NIE Mysuru MCA fest presenting event schedules, details, and an engaging responsive experience.',
    description:
      'Developed SAMANVAYA 2.0, a college fest web application built for presenting MCA department event information and activities. Focused on modern visual design, organized event discovery, smooth navigation, and responsive performance across desktop and mobile devices.',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Vite'],
    features: [
      'Responsive event showcase & schedule presentation',
      'Modern interactive UI tailored for college fest attendees',
      'Fast client-side navigation and mobile-first layout',
      'Deployed live on Vercel',
    ],
    liveUrl: 'https://samanvaya-fest.vercel.app',
    theme: 'emerald',
  },
  {
    id: 'ai-chatbot',
    repoName: 'AI-Chatbot',
    title: 'AI Chatbot (Voice & Text Assistant)',
    shortTitle: 'AI Chatbot',
    category: 'AI & ML',
    featured: true,
    shortDescription:
      'Python-based AI chatbot with a Tkinter desktop GUI supporting both voice and text interactions for natural query handling.',
    description:
      'A Python-based AI chatbot featuring a Tkinter graphical user interface that supports both voice and text interactions. Processes user queries, generates contextual responses, and includes convenient session controls such as clear/delete and exit.',
    technologies: ['Python', 'Tkinter', 'Speech Recognition', 'NLP'],
    features: [
      'Dual voice and text query input support',
      'Desktop graphical interface built with Tkinter',
      'Automated query processing & response generation',
      'Conversation clear/delete and session controls',
    ],
    liveUrl: null,
    theme: 'indigo',
  },
  {
    id: 'library-management',
    repoName: null,
    title: 'Library Management System',
    shortTitle: 'Library Management System',
    category: 'Full Stack',
    featured: true,
    shortDescription:
      'Web-based library management platform built with PHP and MySQL supporting catalog search, issue/return workflows, availability tracking, and pagination.',
    description:
      'A structured library management web application developed with PHP and MySQL. Streamlines book inventory administration, fast catalog search, book issue and return tracking, real-time availability status, and paginated record browsing.',
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Book catalog management (add, update, remove records)',
      'Fast search & availability status tracking',
      'Book issue and return workflow management',
      'Server-side pagination for large book collections',
    ],
    liveUrl: null,
    githubUrl: null,
    theme: 'slate',
  },
  {
    id: 'diabetes-prediction',
    repoName: 'Diabetes-Prediction-Application',
    title: 'Diabetes Prediction Application',
    shortTitle: 'Diabetes Prediction',
    category: 'AI & ML',
    featured: false,
    shortDescription:
      'Machine learning healthcare web application designed to assist in diabetes risk prediction from clinical parameters.',
    description:
      'A predictive healthcare web application built to evaluate diabetes risk indicators using structured user inputs and a clean web interface.',
    technologies: ['Python', 'Machine Learning', 'HTML', 'CSS'],
    features: [
      'Clinical parameter input form',
      'ML-assisted risk prediction output',
      'Clean, accessible web interface',
    ],
    liveUrl: null,
    theme: 'rose',
  },
];

export async function getProjects(req, res, next) {
  try {
    const { repositories } = await fetchGitHubRepositories();
    const repoMap = new Map(repositories.map((repo) => [repo.name, repo]));

    const projects = CURATED_PROJECTS.map((project) => {
      const gh = project.repoName ? repoMap.get(project.repoName) : null;
      return {
        ...project,
        githubUrl: gh ? gh.html_url : project.githubUrl ?? null,
        liveUrl: project.liveUrl || gh?.homepage || null,
        stars: gh ? gh.stargazers_count : null,
        forks: gh ? gh.forks_count : null,
        primaryLanguage: gh ? gh.language : project.technologies[0],
        updatedAt: gh ? gh.updated_at : null,
        createdAt: gh ? gh.created_at : null,
      };
    });

    res.json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
}
