import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config/env.js';
import apiRoutes from './routes/apiRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

app.use(
  cors({
    origin: config.nodeEnv === 'production' ? config.clientUrl : true,
    methods: ['GET', 'POST'],
  })
);

app.use(express.json({ limit: '50kb' }));

app.use('/api', apiRoutes);

// Serve built client in production if present
if (config.nodeEnv === 'production') {
  const clientDist = path.resolve(__dirname, '../client/dist');
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use((err, _req, res, _next) => {
  console.error('[Server Error]', err);
  res.status(err.status || 500).json({
    success: false,
    message:
      config.nodeEnv === 'production'
        ? 'An unexpected server error occurred. Please try again later.'
        : err.message || 'Internal Server Error',
  });
});

app.listen(config.port, () => {
  console.log(`Portfolio API server running on http://localhost:${config.port}`);
});
