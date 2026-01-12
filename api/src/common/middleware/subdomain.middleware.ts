import { Request, Response, NextFunction } from 'express';

export function subdomainMiddleware(
  req: Request & { subdomain?: string },
  res: Response,
  next: NextFunction,
) {
  const host = req.hostname; // sporting.aminhaequipa.com
  const parts = host.split('.');

  if (parts.length > 2) {
    req.subdomain = parts[0];
  }

  next();
}
