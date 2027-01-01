import type { Request, RequestHandler, Response } from "express";
import type { Role, UserDocument } from "../models/user.model.js";
import { findSessionUser } from "../services/auth.service.js";

export const SESSION_COOKIE = "session";

export function readSessionToken(req: Request): string | null {
  const match = /(?:^|;\s*)session=([0-9a-f]{64})(?:;|$)/.exec(
    req.headers.cookie ?? "",
  );
  return match?.[1] ?? null;
}

/** Returns the logged-in user. Use it only behind `requireUser`. */
export function getCurrentUser(res: Response): UserDocument {
  return res.locals.user as UserDocument;
}

/** Rejects a request without a valid session. */
export const requireUser: RequestHandler = async (req, res, next) => {
  const token = readSessionToken(req);
  const user = token ? await findSessionUser(token) : null;
  if (!user) {
    res.status(401).json({ message: "Please log in" });
    return;
  }
  res.locals.user = user;
  next();
};

/** Rejects a user with a different role. Use it only behind `requireUser`. */
export function requireRole(role: Role): RequestHandler {
  return (_req, res, next) => {
    if (getCurrentUser(res).role !== role) {
      res.status(403).json({ message: "You do not have access to this action" });
      return;
    }
    next();
  };
}
