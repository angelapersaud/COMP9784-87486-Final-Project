import express from "express";
import type { Request, Response } from "express";

import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";

import licensePlatesRoutes from "./licensePlates.routes.js";
import { notFound } from "./middleware/notFound.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

import { apiKey } from "./middleware/apiKey.middleware.js";

const app = express();

app.use(express.json());

app.use(helmet());

app.use(compression());

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  }),
);

// Routes

app.use("/api/license-plates", licensePlatesRoutes);

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "License Plate API is running" });
});

app.use("/license-plates", apiKey, licensePlatesRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
