import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: process.env.NODE_ENV !== 'production' ? { target: 'pino-pretty' } : undefined,
  redact: {
    paths: ['req.headers.authorization', 'password', 'token', 'req.body.password'],
    remove: true
  }
});


