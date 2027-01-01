import type { CookieOptions, Request, Response } from "express";
import {
  readSessionToken,
  SESSION_COOKIE,
} from "../middleware/auth.middleware.js";
import type { UserDocument } from "../models/user.model.js";
import {
  checkLogin,
  createUser,
  EmailInUseError,
  endSession,
  findSessionUser,
  SESSION_DAYS,
  startSession,
} from "../services/auth.service.js";
import {
  loginSchema,
  signUpSchema,
  toFieldErrors,
} from "../validation/auth.validation.js";

const COOKIE_OPTIONS: CookieOptions = {
  // Scripts in the page cannot read the cookie.
  httpOnly: true,
  // Other websites cannot send requests with this cookie.
  sameSite: "lax",
  // A local address has no HTTPS.
  secure: process.env.NODE_ENV === "production",
};

function toResponse(user: UserDocument) {
  return {
    name: user.name,
    email: user.email,
    role: user.role,
    block: user.block ?? null,
    flat: user.flat ?? null,
  };
}

async function logIn(res: Response, user: UserDocument): Promise<void> {
  res.cookie(SESSION_COOKIE, await startSession(user), {
    ...COOKIE_OPTIONS,
    maxAge: SESSION_DAYS * 24 * 60 * 60 * 1000,
  });
}

export async function signUp(req: Request, res: Response) {
  const input = signUpSchema.safeParse(req.body ?? {});
  if (!input.success) {
    res.status(400).json({
      message: "The data is not valid",
      errors: toFieldErrors(input.error),
    });
    return;
  }

  try {
    const user = await createUser(input.data, "resident");
    await logIn(res, user);
    res.status(201).json(toResponse(user));
  } catch (error) {
    if (!(error instanceof EmailInUseError)) throw error;
    res.status(409).json({
      message: error.message,
      errors: { email: error.message },
    });
  }
}

export async function login(req: Request, res: Response) {
  const input = loginSchema.safeParse(req.body ?? {});
  const user = input.success
    ? await checkLogin(input.data.email, input.data.password)
    : null;
  if (!user) {
    // Do not say which one is wrong, so that nobody can look for accounts.
    res.status(401).json({ message: "The email or the password is wrong" });
    return;
  }
  await logIn(res, user);
  res.json(toResponse(user));
}

export async function logout(req: Request, res: Response) {
  const token = readSessionToken(req);
  if (token) await endSession(token);
  res.clearCookie(SESSION_COOKIE, COOKIE_OPTIONS);
  res.status(204).end();
}

/** Returns the logged-in user, or null if nobody is logged in. */
export async function me(req: Request, res: Response) {
  const token = readSessionToken(req);
  const user = token ? await findSessionUser(token) : null;
  res.json(user ? toResponse(user) : null);
}
