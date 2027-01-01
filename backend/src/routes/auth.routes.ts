import { Router } from "express";
import { login, logout, me, signUp } from "../controllers/auth.controller.js";

export const authRouter = Router();

authRouter.post("/signup", signUp);
authRouter.post("/login", login);
authRouter.post("/logout", logout);
authRouter.get("/me", me);
