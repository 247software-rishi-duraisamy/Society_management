import "dotenv/config";
import { createApp } from "./app.js";
import { connectDatabase, disconnectDatabase } from "./config/db.js";
import { readEnv } from "./config/env.js";
import { prepareDatabase } from "./config/prepare.js";

async function start(): Promise<void> {
  const { mongoUri, host, port } = readEnv();

  await connectDatabase(mongoUri);
  await prepareDatabase();
  console.log("Connected to MongoDB");

  const server = createApp().listen(port, host, (error) => {
    if (error) {
      console.error("The server could not start:", error.message);
      process.exit(1);
    }
    console.log(`API running at http://${host}:${port}`);
  });

  const stop = () => {
    server.close(() => {
      void disconnectDatabase().finally(() => process.exit(0));
    });
  };
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
}

start().catch((error: unknown) => {
  console.error(
    "The server could not start:",
    error instanceof Error ? error.message : error,
  );
  process.exit(1);
});
