import cors from "cors";
import express from "express";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { apiRouter } from "./modules/index.js";

function normalizeOrigin(origin: string) {
  const trimmedOrigin = origin.trim();

  try {
    const url = new URL(trimmedOrigin);
    return `${url.protocol}//${url.host}`;
  } catch {
    return trimmedOrigin.replace(/\/+$/, "");
  }
}

function getAllowedOrigins() {
  const configuredOrigins = env.CORS_ORIGIN.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return new Set(
    [
      "http://localhost:5173",
      "https://clientflow-opal-seven.vercel.app",
      ...configuredOrigins,
    ].map(normalizeOrigin),
  );
}

export function createApp() {
  const app = express();
  const allowedOrigins = getAllowedOrigins();
  const corsOptions: cors.CorsOptions = {
    origin(origin, callback) {
      if (!origin) {
        callback(null, true);
        return;
      }

      const normalizedOrigin = normalizeOrigin(origin);
      callback(null, allowedOrigins.has(normalizedOrigin));
    },
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204,
  };

  app.use(cors(corsOptions));
  app.options("*", cors(corsOptions));
  app.use(morgan("dev"));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use("/api", apiRouter);

  app.use(errorMiddleware);

  return app;
}
