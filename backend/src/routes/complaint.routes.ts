import { Router } from "express";
import {
  create,
  getOne,
  list,
  updateStatus,
} from "../controllers/complaint.controller.js";

export const complaintRouter = Router();

complaintRouter.post("/", create);
complaintRouter.get("/", list);
complaintRouter.get("/:id", getOne);
complaintRouter.patch("/:id/status", updateStatus);
