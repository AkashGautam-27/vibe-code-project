import app from './app.js';
import env from './config/env.js';
import { connectDB } from './config/db.js';

async function startServer() {
  await connectDB();

  const server = app.listen(env.PORT, () => {
    console.log(`[SERVER] PixelCraft AI running on http://localhost:${env.PORT} (${env.NODE_ENV})`);
  });

  process.on('SIGINT', () => {
    console.log('[SERVER] Shutting down gracefully...');
    server.close(() => process.exit(0));
  });
}

startServer();
