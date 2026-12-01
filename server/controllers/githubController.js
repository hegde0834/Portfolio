import { fetchGitHubProfile, fetchGitHubRepositories } from '../services/githubService.js';

export async function getProfile(req, res, next) {
  try {
    const profile = await fetchGitHubProfile();
    res.json({ success: true, data: profile });
  } catch (error) {
    next(error);
  }
}

export async function getRepositories(req, res, next) {
  try {
    const reposData = await fetchGitHubRepositories();
    res.json({ success: true, data: reposData });
  } catch (error) {
    next(error);
  }
}
