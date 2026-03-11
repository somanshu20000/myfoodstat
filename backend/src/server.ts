import 'dotenv/config';
import app from './app';
import { prisma } from './utils/prisma';
import type { Server } from 'http';

const PORT = parseInt(process.env.PORT || '3001', 10);

async function main() {
  // Test DB connection
  await prisma.$connect();
  console.log('[DB] PostgreSQL connected');

  const server: Server = app.listen(PORT, () => {
    console.log(`[Server] MyFoodStat API running on http://localhost:${PORT}`);
    console.log(`[Server] Environment: ${process.env.NODE_ENV || 'development'}`);
  });

  const shutdown = async (signal: string) => {
    console.log(`[Server] Received ${signal}, shutting down...`);
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await prisma.$disconnect();
    process.exit(0);
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

main().catch((err) => {
  console.error('[Server] Failed to start:', err);
  process.exit(1);
});
