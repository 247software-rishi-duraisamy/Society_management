import { Router } from "express";
import { chat } from "../controllers/assistant.controller.js";

export const assistantRouter = Router();

assistantRouter.post("/", chat);
