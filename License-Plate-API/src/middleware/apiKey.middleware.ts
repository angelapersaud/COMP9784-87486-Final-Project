import type { Request, Response, NextFunction } from "express";

export function apiKey(req: Request, res: Response, next: NextFunction) {
  const key = req.headers["x-api-key"];

  if (!key || key !== process.env.API_KEY) {
    return res.status(401).json({
      message: "Invalid or missing API key.",
    });
  }

  next();
}
