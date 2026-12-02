import { useEffect, useState } from 'react';
import { getGitHubProfile, getGitHubRepositories, getProjects } from '../services/api';

export function usePortfolioData() {
  const [profile, setProfile] = useState(null);
  const [githubData, setGithubData] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadAll() {
      setLoading(true);
      setError(null);
      try {
        const [profileRes, reposRes, projectsRes] = await Promise.allSettled([
          getGitHubProfile(),
          getGitHubRepositories(),
          getProjects(),
        ]);

        if (!active) return;

        if (profileRes.status === 'fulfilled' && profileRes.value) setProfile(profileRes.value);
        if (reposRes.status === 'fulfilled' && reposRes.value) setGithubData(reposRes.value);
        if (projectsRes.status === 'fulfilled' && Array.isArray(projectsRes.value)) {
          setProjects(projectsRes.value);
        }

        if (
          profileRes.status === 'rejected' &&
          reposRes.status === 'rejected' &&
          projectsRes.status === 'rejected'
        ) {
          setError('Unable to reach portfolio API. Please try refreshing.');
        }
      } catch (err) {
        if (active) setError(err.message || 'Failed to load portfolio data.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadAll();
    return () => {
      active = false;
    };
  }, []);

  return { profile, githubData, projects, loading, error };
}
