const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || `Request failed with status ${response.status}`);
    error.status = response.status;
    error.errors = data.errors || null;
    throw error;
  }
  return data;
}

export async function getGitHubProfile() {
  try {
    const res = await requestJson(`${API_BASE}/github/profile`);
    return res.data;
  } catch {
    // Direct public GitHub API fallback if backend is unavailable
    const res = await fetch('https://api.github.com/users/hegde0834');
    if (!res.ok) throw new Error('Unable to load GitHub profile');
    return res.json();
  }
}

export async function getGitHubRepositories() {
  try {
    const res = await requestJson(`${API_BASE}/github/repositories`);
    return res.data;
  } catch {
    const res = await fetch('https://api.github.com/users/hegde0834/repos?per_page=100&sort=updated');
    if (!res.ok) throw new Error('Unable to load GitHub repositories');
    const rawRepos = await res.json();
    const repos = rawRepos.filter((r) => !r.fork && r.name?.toLowerCase() !== 'portfolio');
    const counts = {};
    let total = 0;
    for (const r of repos) {
      if (r.language) {
        counts[r.language] = (counts[r.language] || 0) + 1;
        total += 1;
      }
    }
    const languages = Object.entries(counts)
      .map(([language, count]) => ({
        language,
        count,
        percentage: total > 0 ? Math.round((count / total) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count);

    return {
      repositories: repos,
      languages,
      totalStars: repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
      totalForks: repos.reduce((sum, r) => sum + (r.forks_count || 0), 0),
    };
  }
}

export async function getProjects() {
  const res = await requestJson(`${API_BASE}/projects`);
  return res.data;
}

export async function sendContactMessage(payload) {
  return requestJson(`${API_BASE}/contact`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
