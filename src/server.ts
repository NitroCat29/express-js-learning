import http from 'http';

import app from './app';
import config from '@config/env';

const startServer = (): void => {
  const { port, nodeEnv } = config;

  const server = http.createServer(app);

  server.listen(port, () => {
    const env = nodeEnv.toUpperCase();
    console.log(`🚀 Server running in ${env} mode on port ${port}`);
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    if (error.syscall !== 'listen') {
      throw error;
    }

    const bind = typeof port === 'string' ? `Pipe ${port}` : `Port ${port}`;

    switch (error.code) {
      case 'EACCES':
        console.error(`${bind} requires elevated privileges`);
        process.exit(1);
      case 'EADDRINUSE':
        console.error(`${bind} is already in use`);
        process.exit(1);
      default:
        throw error;
    }
  });
};

try {
  startServer();
} catch (error) {
  console.error('Failed to start server:', error);
  process.exit(1);
}
