import { z } from "zod";

const email = z
  .string("Email is required")
  .trim()
  .toLowerCase()
  .pipe(z.email("Enter a valid email address").max(254, "Email is too long"));

/** Required text with a maximum length. */
function text(label: string, maxLength: number) {
  return z
    .string(`${label} is required`)
    .trim()
    .min(1, `${label} is required`)
    .max(maxLength, `${label} must be ${maxLength} characters or fewer`);
}

/** The details that every account needs. */
export const accountSchema = z.object({
  name: text("Name", 80),
  email,
  password: z
    .string("Password is required")
    .min(8, "Password must be 8 characters or more")
    .max(128, "Password must be 128 characters or fewer"),
});

export const signUpSchema = accountSchema.extend({
  // The app adds the words "Block" and "Flat", so remove them from the input.
  block: text("Block", 20)
    .transform((value) => value.replace(/^block\s+/i, "").toUpperCase()),
  flat: text("Flat number", 20)
    .transform((value) => value.replace(/^flat\s+/i, "").toUpperCase()),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1).max(128),
});

/** Returns the first problem of each field. */
export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    errors[String(issue.path[0] ?? "form")] ??= issue.message;
  }
  return errors;
}
