import express, { type Express } from "express";
import { isDatabaseConnected } from "./config/db.js";
import { requireUser } from "./middleware/auth.middleware.js";
import { handleError } from "./middleware/error.middleware.js";
import { assistantRouter } from "./routes/assistant.routes.js";
import { authRouter } from "./routes/auth.routes.js";
import { categoryRouter } from "./routes/category.routes.js";
import { complaintRouter } from "./routes/complaint.routes.js";

export function createApp(): Express {
  const app = express();

  app.use(express.json());

  app.get("/api/health", (_req, res) => {
    const connected = isDatabaseConnected();
    res.status(connected ? 200 : 503).json({
      status: connected ? "ok" : "error",
      database: connected ? "connected" : "disconnected",
    });
  });

  app.use("/api/auth", authRouter);
  app.use("/api/complaints", requireUser, complaintRouter);
  app.use("/api/categories", requireUser, categoryRouter);
  app.use("/api/assistant", requireUser, assistantRouter);

  app.use((_req, res) => {
    res.status(404).json({ message: "Route not found" });
  });

  app.use(handleError);

  return app;
}
