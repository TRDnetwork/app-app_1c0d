import { onCLS, onINP, onLCP } from 'web-vitals';

// Track Web Vitals
function sendToAnalytics(metric: any) {
  // In a real app, send to analytics service like PostHog, GA, etc.
  console.log(`${metric.name}:`, metric.value);
  
  // You could also send to your own endpoint
  // fetch('/api/analytics', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(metric),
  // });
}

// Initialize Web Vitals tracking
export function initPerformanceMonitoring() {
  onCLS(sendToAnalytics);
  onINP(sendToAnalytics);
  onLCP(sendToAnalytics);
}

// Track API response times
export function trackApiCall<T>(
  promise: Promise<T>,
  endpoint: string
): Promise<T> {
  const startTime = Date.now();
  
  return promise.finally(() => {
    const duration = Date.now() - startTime;
    
    if (duration > 500) {
      console.warn(`Slow API call to ${endpoint}: ${duration}ms`);
      // In a real app, you might send this to an error tracking service
      // Sentry.captureMessage(`Slow API call to ${endpoint}: ${duration}ms`, {
      //   level: 'warning',
      //   extra: { duration, endpoint },
      // });
    }
  });
}