import axios from 'axios';
import { WebClient } from '@slack/web-api';

const HEALTH_CHECK_URL = process.env.HEALTH_CHECK_URL || 'https://designfolio.com/api/health';
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;
const SLACK_TOKEN = process.env.SLACK_TOKEN;
const SLACK_CHANNEL = process.env.SLACK_CHANNEL || '#monitoring';

interface HealthCheckResponse {
  status: string;
  timestamp: string;
  version: string;
  uptime: number;
  responseTime?: number;
  error?: string;
  dependencies?: {
    [key: string]: {
      healthy: boolean;
      message: string;
    };
  };
}

async function sendDiscordAlert(message: string, color: number = 15158332) {
  if (!DISCORD_WEBHOOK_URL) return;
  
  try {
    await axios.post(DISCORD_WEBHOOK_URL, {
      embeds: [{
        title: 'Service Alert',
        description: message,
        color: color,
        timestamp: new Date().toISOString(),
        footer: {
          text: 'Designfolio Monitoring'
        }
      }]
    });
  } catch (error) {
    console.error('Failed to send Discord alert:', error);
  }
}

async function sendSlackAlert(message: string, isError: boolean = true) {
  if (!SLACK_TOKEN) return;
  
  try {
    const slack = new WebClient(SLACK_TOKEN);
    await slack.chat.postMessage({
      channel: SLACK_CHANNEL,
      text: message,
      mrkdwn: true,
      attachments: isError ? [{
        color: 'danger',
        text: message
      }] : undefined
    });
  } catch (error) {
    console.error('Failed to send Slack alert:', error);
  }
}

async function checkService() {
  try {
    const response = await axios.get<HealthCheckResponse>(HEALTH_CHECK_URL, {
      timeout: 10000
    });
    
    const data = response.data;
    
    if (data.status !== 'ok') {
      const message = `Service unhealthy: ${data.error || 'Unknown error'}`;
      await sendDiscordAlert(message, 15158332); // Red
      await sendSlackAlert(message);
      return;
    }
    
    // Check response time
    if (data.responseTime && data.responseTime > 2000) {
      const message = `High latency detected: ${data.responseTime}ms`;
      await sendDiscordAlert(message, 16763904); // Orange
      await sendSlackAlert(message, false);
      return;
    }
    
    // Check dependencies
    if (data.dependencies) {
      for (const [name, status] of Object.entries(data.dependencies)) {
        if (!status.healthy) {
          const message = `Dependency failure: ${name} - ${status.message}`;
          await sendDiscordAlert(message, 15158332); // Red
          await sendSlackAlert(message);
          return;
        }
      }
    }
    
    console.log('Health check passed:', data);
    
  } catch (error: any) {
    const message = `Service down: ${error.message}`;
    await sendDiscordAlert(message, 15158332); // Red
    await sendSlackAlert(message);
  }
}

// Run check immediately when script is executed
checkService().catch(console.error);

// Set up recurring check (every 5 minutes)
setInterval(() => {
  checkService().catch(console.error);
}, 5 * 60 * 1000);