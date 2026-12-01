import { Router } from 'express';
import { getProfile, getRepositories } from '../controllers/githubController.js';
import { getProjects } from '../controllers/projectController.js';
import { submitContactForm } from '../controllers/contactController.js';
import { apiLimiter, contactLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

router.get('/github/profile', apiLimiter, getProfile);
router.get('/github/repositories', apiLimiter, getRepositories);
router.get('/projects', apiLimiter, getProjects);
router.post('/contact', contactLimiter, submitContactForm);

export default router;
