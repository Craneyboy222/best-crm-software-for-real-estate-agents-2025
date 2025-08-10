import express from 'express';
import { performance, PerformanceObserver } from 'perf_hooks';

const performanceMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const start = performance.now();

  res.on('finish', () => {
    const duration = performance.now() - start;
    console.log(`Request to ${req.path} took ${duration}ms`);
  });

  next();
};

const obs = new PerformanceObserver((list) => {
  console.log(list.getEntries()[0].duration);
});
obs.observe({ entryTypes: ['measure'] });

export default performanceMiddleware;