const app = require('./app');
const env = require('./config/env');
const { connectDB } = require('./config/db');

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
