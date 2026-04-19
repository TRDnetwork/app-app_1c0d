import { NextRequest } from 'next/server';
import { v4 as uuidv4 } from 'uuid';

interface LogEntry {
  level: 'error' | 'warn' | 'info' | 'debug';
  message: string;
  timestamp: string;
  correlationId: string;
  method: string;
  url: string;
  status?: number;
  duration?: number;
  userAgent?: string;
  ip?: string;
}

export function createLogger(correlationId: string) {
  return {
    info: (message: string, meta?: Record<string, any>) => log('info', message, correlationId, meta),
    warn: (message: string, meta?: Record<string, any>) => log('warn', message, correlationId, meta),
    error: (message: string, meta?: Record<string, any>) => log('error', message, correlationId, meta),
    debug: (message: string, meta?: Record<string, any>) => log('debug', message, correlationId, meta),
  };
}

function log(
  level: 'error' | 'warn' | 'info' | 'debug',
  message: string,
  correlationId: string,
  meta?: Record<string, any>
) {
  const entry: LogEntry = {
    level,
    message,
    timestamp: new Date().toISOString(),
    correlationId,
    method: '',
    url: '',
    ...meta,
  };

  // In a real app, you might send this to a logging service
  // For now, we'll just use console.log with JSON format
  console.log(JSON.stringify(entry));
}

export function loggingMiddleware(request: NextRequest) {
  const startTime = Date.now();
  const correlationId = uuidv4();
  const logger = createLogger(correlationId);
  
  logger.info('Request received', {
    method: request.method,
    url: request.url,
    userAgent: request.headers.get('user-agent'),
    ip: request.headers.get('x-forwarded-for') || request.ip,
  });

  // Store logger in request for use in route handlers
  (request as any).log = logger;
  (request as any).correlationId = correlationId;

  return {
    next: () => {
      const duration = Date.now() - startTime;
      logger.info('Request completed', {
        status: 200,
        duration,
      });
    },
    onError: (error: Error) => {
      const duration = Date.now() - startTime;
      logger.error('Request failed', {
        error: error.message,
        duration,
      });
    }
  };
}