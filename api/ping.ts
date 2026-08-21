import type { Request, Response } from "express";

// Minimal test endpoint — no DB, no Express app, just raw Vercel handler
export default function handler(req: Request, res: Response) {
  res.status(200).json({
    ok: true,
    ts: Date.now(),
    env: {
      NODE_ENV: process.env.NODE_ENV ?? "unset",
      DATABASE_URL: process.env.DATABASE_URL ? "set" : "MISSING",
    },
  });
}
