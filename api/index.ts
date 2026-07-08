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
const initPromise = registerRoutes(httpServer, app);

export default async function handler(req: Request, res: Response) {
  await initPromise;
  app(req, res);
}
