import { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import xss from 'xss-clean';
import hpp from 'hpp';

export const securityMiddleware = [
  helmet(),
  xss(),
  hpp()
];