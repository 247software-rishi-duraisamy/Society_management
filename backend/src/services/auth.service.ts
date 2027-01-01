import { createHash, randomBytes } from "node:crypto";
import mongoose from "mongoose";
import { Session } from "../models/session.model.js";
import { User, type Role, type UserDocument } from "../models/user.model.js";
import { hashPassword, isPasswordCorrect } from "./password.service.js";

export const SESSION_DAYS = 7;

const DUPLICATE_KEY = 11000;

export interface NewUser {
  name: string;
  email: string;
  password: string;
  block?: string;
  flat?: string;
}

export class EmailInUseError extends Error {
  constructor() {
    super("An account with this email already exists");
  }
}

/** Creates an account. The caller sets the role, never the request body. */
export async function createUser(
  input: NewUser,
  role: Role,
): Promise<UserDocument> {
  const { password, ...details } = input;
  try {
    return await User.create({
      ...details,
      role,
      passwordHash: await hashPassword(password),
    });
  } catch (error) {
    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === DUPLICATE_KEY
    ) {
      throw new EmailInUseError();
    }
    throw error;
  }
}

/** Returns the user, or null if the email or the password is wrong. */
export async function checkLogin(
  email: string,
  password: string,
): Promise<UserDocument | null> {
  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user) {
    // Use the same time as for a known email, so that the time reveals nothing.
    await hashPassword(password);
    return null;
  }
  return (await isPasswordCorrect(password, user.passwordHash)) ? user : null;
}

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** Starts a session and returns its secret token for the cookie. */
export async function startSession(user: UserDocument): Promise<string> {
  const token = randomBytes(32).toString("hex");
  await Session.create({
    tokenHash: hashToken(token),
    user: user._id,
    expiresAt: new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000),
  });
  return token;
}

export async function findSessionUser(
  token: string,
): Promise<UserDocument | null> {
  // MongoDB deletes expired sessions with a short delay, so check the time too.
  const session = await Session.findOne({
    tokenHash: hashToken(token),
    expiresAt: { $gt: new Date() },
  }).lean();
  return session ? User.findById(session.user) : null;
}

export async function endSession(token: string): Promise<void> {
  await Session.deleteOne({ tokenHash: hashToken(token) });
}
