import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import pinoHttp from 'pino-http';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { sequelize } from './config/db';
import { logger } from './config/logger';
import apiRouter from './routes';

export const app = express();

app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false
  })
);
app.use(
  pinoHttp({
    logger,
    autoLogging: true
  })
);

app.get('/healthz', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.use('/api', apiRouter);

// Error handler
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: any, req: Request, res: Response, _next: NextFunction) => {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  (req as any)?.log?.error?.({ err }, 'Unhandled error');
  res.status(status).json({ error: { message } });
});

const httpServer = createServer(app);
export const io = new SocketIOServer(httpServer, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  socket.on('disconnect', () => {});
});

const port = Number(process.env.PORT || 4000);

export async function start() {
  try {
    await sequelize.authenticate();
    logger.info('Database connected');
    httpServer.listen(port, () => {
      logger.info(`API listening on :${port}`);
    });
  } catch (e) {
    logger.error(e, 'Failed to start');
    process.exit(1);
  }
}

if (process.env.NODE_ENV !== 'test') {
  // Only auto-start in non-test environments
  start();
}


