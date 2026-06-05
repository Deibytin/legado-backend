import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env";
import routes from "./interface/routes";
import { errorHandler } from "./interface/middlewares/error.middleware";

export const app = express();

const allowedOrigins: (string | RegExp)[] = [
  "http://localhost:3000",
  "https://legado-frontend.vercel.app",
  /^https:\/\/.*\.vercel\.app$/,
];

// Allow an extra origin to be injected via CLIENT_URL (e.g. custom domain)
if (env.clientUrl && !allowedOrigins.includes(env.clientUrl)) {
  allowedOrigins.push(env.clientUrl);
}

app.use(helmet());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "legado-sport-api" });
});

app.use("/api/v1", routes);
app.use(errorHandler);
