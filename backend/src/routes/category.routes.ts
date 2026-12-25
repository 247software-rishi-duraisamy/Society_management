import { Router } from "express";
import { listCategories } from "../services/category.service.js";

export const categoryRouter = Router();

categoryRouter.get("/", async (_req, res) => {
  res.json(await listCategories());
});
