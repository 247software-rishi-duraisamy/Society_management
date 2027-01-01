import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { connectDatabase, disconnectDatabase } from "../config/db.js";
import { readEnv } from "../config/env.js";
import { prepareDatabase } from "../config/prepare.js";
import { createUser } from "../services/auth.service.js";
import { accountSchema, toFieldErrors } from "../validation/auth.validation.js";

async function askDetails() {
  let isHidden = false;
  const output = new Writable({
    write(chunk, _encoding, done) {
      if (!isHidden) process.stdout.write(chunk);
      done();
    },
  });
  const prompt = createInterface({ input: process.stdin, output, terminal: true });
  prompt.once("SIGINT", () => process.exit(1));

  try {
    const name = await prompt.question("Name: ");
    const email = await prompt.question("Email: ");
    process.stdout.write("Password (it does not show): ");
    isHidden = true;
    const password = await prompt.question("");
    process.stdout.write("\n");
    return { name, email, password };
  } finally {
    prompt.close();
  }
}

async function run(): Promise<void> {
  const input = accountSchema.safeParse(await askDetails());
  if (!input.success) {
    throw new Error(Object.values(toFieldErrors(input.error)).join("\n"));
  }

  await connectDatabase(readEnv().mongoUri);
  try {
    // The unique email index must exist before the first account.
    await prepareDatabase();
    const admin = await createUser(input.data, "admin");
    console.log(`Admin account created for ${admin.email}`);
  } finally {
    await disconnectDatabase();
  }
}

run().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
