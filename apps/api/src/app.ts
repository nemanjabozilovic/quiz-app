import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';
import swaggerUi from 'swagger-ui-express';
import { logger } from './shared/logger';
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFoundHandler';
import { swaggerSpec } from './config/swagger';
import { env } from './config/env';
import { authRoutes } from './modules/auth/auth.routes';
import { quizRoutes } from './modules/quiz/quiz.routes';
import { scoreboardRoutes } from './modules/scoreboard/scoreboard.routes';
import { adminRoutes } from './modules/admin/admin.routes';

export const app = express();

const corsOptions = {
  origin:
    env.NODE_ENV === 'development'
      ? ['http://localhost:6916', 'http://localhost:5175', 'http://localhost:5173']
      : env.FRONTEND_URL?.split(',').map((url) => url.trim()) || [],
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(pinoHttp({ logger }));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Quiz App API Documentation',
}));

app.get('/', (req, res) => {
  res.json({
    message: 'Quiz App API',
    version: '1.0.0',
    documentation: '/api-docs',
    swagger: '/api-docs',
    health: '/health',
    endpoints: {
      auth: '/api/auth',
      quiz: '/api/quiz',
      scoreboard: '/api/scoreboard',
      admin: '/api/admin',
    },
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/scoreboard', scoreboardRoutes);
app.use('/api/admin', adminRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use(notFoundHandler);
app.use(errorHandler);

