import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const startTime = Date.now();
  
  try {
    // Basic health check
    if (req.query.type === 'deps') {
      // Check external dependencies
      const resendStatus = await checkResend();
      const redisStatus = await checkRedis();
      
      return res.status(200).json({
        status: "ok",
        timestamp: new Date().toISOString(),
        version: process.env.npm_package_version || "1.0.0",
        uptime: process.uptime(),
        dependencies: {
          resend: resendStatus,
          redis: redisStatus,
        },
        responseTime: Date.now() - startTime,
      });
    }
    
    if (req.query.type === 'db') {
      // Check Redis connection
      const redisStatus = await checkRedis();
      return res.status(redisStatus.healthy ? 200 : 503).json({
        status: redisStatus.healthy ? "ok" : "error",
        timestamp: new Date().toISOString(),
        version: process.env.npm_package_version || "1.0.0",
        uptime: process.uptime(),
        database: redisStatus,
        responseTime: Date.now() - startTime,
      });
    }

    // Default health check
    return res.status(200).json({
      status: "ok",
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || "1.0.0",
      uptime: process.uptime(),
      responseTime: Date.now() - startTime,
    });
  } catch (error: any) {
    console.error('Health check failed:', error);
    return res.status(500).json({
      status: "error",
      timestamp: new Date().toISOString(),
      version: process.env.npm_package_version || "1.0.0",
      error: error.message,
      responseTime: Date.now() - startTime,
    });
  }
}

async function checkResend() {
  try {
    // Simple check - we can't actually ping Resend, so we just check if key is set
    const hasKey = !!process.env.RESEND_API_KEY;
    return {
      healthy: hasKey,
      message: hasKey ? "API key configured" : "Missing RESEND_API_KEY",
    };
  } catch (error) {
    return {
      healthy: false,
      message: (error as Error).message,
    };
  }
}

async function checkRedis() {
  try {
    // Test Redis connection with a simple ping
    const response = await redis.ping();
    return {
      healthy: response === 'PONG',
      message: response === 'PONG' ? "Connected successfully" : `Unexpected response: ${response}`,
    };
  } catch (error) {
    return {
      healthy: false,
      message: (error as Error).message,
    };
  }
}