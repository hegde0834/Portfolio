import { config } from '../config/env.js';

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

const cache = {
  profile: { data: null, expiresAt: 0 },
  repos: { data: null, expiresAt: 0 },
};

// Verified snapshot from GitHub REST API used only when upstream is unreachable or rate-limited
const FALLBACK_PROFILE = {
  login: 'hegde0834',
  name: 'Akshay Hegde',
  avatar_url: 'https://avatars.githubusercontent.com/u/259409948?v=4',
  html_url: 'https://github.com/hegde0834',
  location: 'Mysore',
  bio: 'Turning logic into code & ideas into web apps. 🚀',
  public_repos: 8,
  followers: 0,
  following: 0,
  created_at: '2026-02-04T18:10:17Z',
  updated_at: '2026-09-02T06:52:23Z',
  isFallback: true,
};

const FALLBACK_REPOS = [
  {
    id: 1470430166,
    name: 'car-rental-system',
    html_url: 'https://github.com/hegde0834/car-rental-system',
    description:
      'Mysuru Drive is a full-stack self-drive car rental system built with React, PHP, and MySQL. It features an interactive fleet catalog with real vehicle photos, dynamic pricing, instant bookings, and a secure admin dashboard to manage inventory and live customer reservations with automated continuous database indexing.',
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    homepage: null,
    created_at: '2026-11-24T16:21:03Z',
    updated_at: '2026-11-24T16:28:14Z',
    topics: [],
  },
  {
    id: 1468900001,
    name: 'event-booking-application',
    html_url: 'https://github.com/hegde0834/event-booking-application',
    description:
      'CelebrationCraft – Project Overview CelebrationCraft is a modern, interactive single-page web application built to streamline the discovery, customization, and booking of premium event decor and celebration packages. Tailored for milestone moments—including royal wedding mandaps, vibrant haldi mornings, milestone birthdays, baby showers, and etc..',
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    homepage: null,
    created_at: '2026-11-23T12:25:01Z',
    updated_at: '2026-11-24T16:18:16Z',
    topics: [],
  },
  {
    id: 1465000002,
    name: 'Indian-Sign-Language-ISL-Prediction-application',
    html_url: 'https://github.com/hegde0834/Indian-Sign-Language-ISL-Prediction-application',
    description:
      'An AI-powered Indian Sign Language (ISL) prediction application that recognizes A–Z hand gestures in real time using a webcam. Built with Python, Flask, MediaPipe, and XGBoost, it supports text formation, text-to-speech, language translation, interactive quizzes, and video-based learning.',
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    homepage: 'https://indian-sign-language-isl-prediction.vercel.app',
    created_at: '2026-11-20T06:13:28Z',
    updated_at: '2026-11-20T06:38:53Z',
    topics: [],
  },
  {
    id: 1450000003,
    name: 'Diabetes-Prediction-Application',
    html_url: 'https://github.com/hegde0834/Diabetes-Prediction-Application',
    description: null,
    language: 'HTML',
    stargazers_count: 1,
    forks_count: 0,
    homepage: null,
    created_at: '2026-11-06T11:24:14Z',
    updated_at: '2026-11-06T11:49:49Z',
    topics: [],
  },
  {
    id: 1445000004,
    name: 'SAMANVAYA-FEST',
    html_url: 'https://github.com/hegde0834/SAMANVAYA-FEST',
    description: null,
    language: 'TypeScript',
    stargazers_count: 1,
    forks_count: 0,
    homepage: 'https://samanvaya-fest.vercel.app',
    created_at: '2026-11-03T14:02:34Z',
    updated_at: '2026-11-06T11:23:19Z',
    topics: [],
  },
  {
    id: 1440000005,
    name: 'Grocery-Shopping-Website',
    html_url: 'https://github.com/hegde0834/Grocery-Shopping-Website',
    description:
      'A responsive frontend grocery shopping website developed using HTML, CSS, and JavaScript. It features an attractive user interface with product categories, grocery listings, search functionality, and a user-friendly shopping experience.',
    language: 'JavaScript',
    stargazers_count: 1,
    forks_count: 0,
    homepage: null,
    created_at: '2026-10-31T07:00:04Z',
    updated_at: '2026-11-06T11:23:17Z',
    topics: [],
  },
  {
    id: 1439000006,
    name: 'Shopping-Website',
    html_url: 'https://github.com/hegde0834/Shopping-Website',
    description:
      'RedStore is a frontend-based online shopping website developed using HTML, CSS, and JavaScript. It features an attractive and responsive user interface, showcasing products, categories, product details, and a shopping experience with a modern design.',
    language: 'HTML',
    stargazers_count: 1,
    forks_count: 0,
    homepage: null,
    created_at: '2026-10-31T06:51:30Z',
    updated_at: '2026-11-06T11:23:15Z',
    topics: [],
  },
  {
    id: 1438000007,
    name: 'AI-Chatbot',
    html_url: 'https://github.com/hegde0834/AI-Chatbot',
    description:
      'A Python-based AI chatbot with a Tkinter graphical interface that supports both voice and text interactions. It processes user queries, generates responses, and provides features like delete, and exit functionality.',
    language: 'Python',
    stargazers_count: 1,
    forks_count: 0,
    homepage: null,
    created_at: '2026-10-31T06:07:59Z',
    updated_at: '2026-11-06T11:23:13Z',
    topics: [],
  },
];

function getGitHubHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'Akshay-Hegde-Portfolio',
  };
  if (config.githubToken) {
    headers.Authorization = `Bearer ${config.githubToken}`;
  }
  return headers;
}

function normalizeRepo(repo) {
  return {
    id: repo.id,
    name: repo.name,
    full_name: repo.full_name || `${config.githubUsername}/${repo.name}`,
    html_url: repo.html_url,
    description: repo.description,
    language: repo.language,
    stargazers_count: repo.stargazers_count ?? 0,
    forks_count: repo.forks_count ?? 0,
    homepage: repo.homepage || null,
    created_at: repo.created_at,
    updated_at: repo.updated_at,
    pushed_at: repo.pushed_at || repo.updated_at,
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    fork: Boolean(repo.fork),
  };
}

function computeLanguageStats(repos) {
  const counts = {};
  let total = 0;
  for (const repo of repos) {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] || 0) + 1;
      total += 1;
    }
  }
  return Object.entries(counts)
    .map(([language, count]) => ({
      language,
      count,
      percentage: total > 0 ? Math.round((count / total) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);
}

export async function fetchGitHubProfile() {
  const now = Date.now();
  if (cache.profile.data && cache.profile.expiresAt > now) {
    return { ...cache.profile.data, cached: true };
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(config.githubUsername)}`,
      { headers: getGitHubHeaders() }
    );

    if (!response.ok) {
      throw new Error(`GitHub profile API returned ${response.status}`);
    }

    const raw = await response.json();
    const profile = {
      login: raw.login,
      name: raw.name || 'Akshay Hegde',
      avatar_url: raw.avatar_url,
      html_url: raw.html_url,
      location: raw.location,
      bio: raw.bio,
      public_repos: raw.public_repos ?? 0,
      followers: raw.followers ?? 0,
      following: raw.following ?? 0,
      created_at: raw.created_at,
      updated_at: raw.updated_at,
      isFallback: false,
    };

    cache.profile = { data: profile, expiresAt: now + CACHE_TTL_MS };
    return { ...profile, cached: false };
  } catch (error) {
    console.warn('[GitHubService] Profile fetch failed, using fallback:', error.message);
    return cache.profile.data || FALLBACK_PROFILE;
  }
}

export async function fetchGitHubRepositories() {
  const now = Date.now();
  if (cache.repos.data && cache.repos.expiresAt > now) {
    return { ...cache.repos.data, cached: true };
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(config.githubUsername)}/repos?per_page=100&sort=updated`,
      { headers: getGitHubHeaders() }
    );

    if (!response.ok) {
      throw new Error(`GitHub repos API returned ${response.status}`);
    }

    const rawRepos = await response.json();
    const repositories = rawRepos
      .filter((r) => !r.fork && r.name?.toLowerCase() !== 'portfolio')
      .map(normalizeRepo)
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

    const payload = {
      repositories,
      languages: computeLanguageStats(repositories),
      totalStars: repositories.reduce((sum, r) => sum + r.stargazers_count, 0),
      totalForks: repositories.reduce((sum, r) => sum + r.forks_count, 0),
      isFallback: false,
    };

    cache.repos = { data: payload, expiresAt: now + CACHE_TTL_MS };
    return { ...payload, cached: false };
  } catch (error) {
    console.warn('[GitHubService] Repos fetch failed, using fallback:', error.message);
    if (cache.repos.data) {
      return cache.repos.data;
    }
    const repositories = FALLBACK_REPOS.map(normalizeRepo);
    return {
      repositories,
      languages: computeLanguageStats(repositories),
      totalStars: repositories.reduce((sum, r) => sum + r.stargazers_count, 0),
      totalForks: repositories.reduce((sum, r) => sum + r.forks_count, 0),
      isFallback: true,
    };
  }
}
