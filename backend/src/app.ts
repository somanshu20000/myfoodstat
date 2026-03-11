import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'path';

import authRoutes from './routes/auth.routes';
import vendorRoutes from './routes/vendorRoutes';
import dishRoutes from './routes/dishes.routes';
import testRoutes from './routes/tests.routes';
import reportRoutes from './routes/reports.routes';
import mapRoutes from './routes/map.routes';

import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { prisma } from './utils/prisma';

const app = express();

// Security
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin: (origin, cb) => {
      const allowed = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:8080,http://localhost:8081')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      if (!origin) return cb(null, true); // allow curl/postman
      if (allowed.includes(origin)) return cb(null, true);
      return cb(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);

// Rate limiting
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(compression());

// Logging
if (process.env.NODE_ENV !== 'test') {
  app.use(
    morgan('dev', {
      skip: (req) => req.path === '/favicon.ico',
    })
  );
}

// Static uploads
app.use('/uploads', express.static(path.resolve(process.env.UPLOAD_DIR || './uploads')));

// Root + basic noise reduction
app.get('/', (_req, res) => res.json({ status: 'MyFoodStat API running' }));
app.get('/favicon.ico', (_req, res) => res.status(204).end());

// Health check
app.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return res.json({ status: 'ok', service: 'myfoodstat-api', database: 'connected' });
  } catch {
    return res.status(503).json({ status: 'ok', service: 'myfoodstat-api', database: 'disconnected' });
  }
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/dishes', dishRoutes);
app.use('/api/tests', testRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/map', mapRoutes);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
