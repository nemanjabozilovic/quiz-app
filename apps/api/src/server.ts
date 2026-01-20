import { app } from './app';
import { env } from './config/env';
import { logger } from './shared/logger';

const PORT = parseInt(env.PORT, 10);

const server = app.listen(PORT, () => {
  logger.info({ port: PORT }, 'Server started');
});

server.on('error', (error: NodeJS.ErrnoException) => {
  if (error.code === 'EADDRINUSE') {
    logger.error({ port: PORT, error: error.message }, 'Port is already in use');
    process.exit(1);
  } else {
    logger.error({ error: error.message }, 'Server error');
    process.exit(1);
  }
});

process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully');
  server.close(() => {
    logger.info('Process terminated');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully');
  server.close(() => {
    logger.info('Process terminated');
    process.exit(0);
  });
});

process.on('uncaughtException', (error) => {
  logger.error({ error: error.message, stack: error.stack }, 'Uncaught exception');
  server.close(() => {
    process.exit(1);
  });
});

process.on('unhandledRejection', (reason, promise) => {
  logger.error({ reason, promise }, 'Unhandled promise rejection');
  if (env.NODE_ENV === 'production') {
    server.close(() => {
      process.exit(1);
    });
  }
});
