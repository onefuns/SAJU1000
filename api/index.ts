import express from "express";
import type { Request, Response } from "express";
import { createServer } from "http";
import { registerRoutes } from "../server/routes.js";

const app = express();

app.use(
  express.json({
    verify: (req: any, _res, buf) => {
      req.rawBody = buf;
    },
  })
);
app.use(express.urlencoded({ extended: false }));

const httpServer = createServer(app);
const initPromise = registerRoutes(httpServer, app).catch((err) => {
  console.error("Failed to initialize routes:", err);
  throw err;
});

export default async function handler(req: Request, res: Response) {
  try {
    await initPromise;
  } catch (err: any) {
    console.error("Init error in handler:", err);
    res.status(500).json({ error: "Server init failed", detail: err?.message });
    return;
  }
  app(req, res);
}
