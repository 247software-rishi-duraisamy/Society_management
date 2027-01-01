import { Router } from "express";
import {
  create,
  getOne,
  list,
  updateStatus,
} from "../controllers/complaint.controller.js";
import { requireRole } from "../middleware/auth.middleware.js";

export const complaintRouter = Router();

complaintRouter.post("/", requireRole("resident"), create);
complaintRouter.get("/", list);
complaintRouter.get("/:id", getOne);
complaintRouter.patch("/:id/status", requireRole("admin"), updateStatus);
