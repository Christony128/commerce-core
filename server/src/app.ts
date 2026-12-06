import express from "express";
import cors from "cors";
import productRoutes from "./routes/products.js";

import { env } from "./config/env.js";
import healthRoutes from "./modules/health/health.routes.js";
import authRoutes from "./routes/auth.js";
import { notFoundHandler } from "./middleware/not-found.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(
  cors({
    origin: env.CLIENT_URL,
  }),
);

app.use(express.json());

app.use("/api/health", healthRoutes);
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
