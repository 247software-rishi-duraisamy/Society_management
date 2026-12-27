export interface Env {
  mongoUri: string;
  host: string;
  port: number;
}

export function readEnv(source: NodeJS.ProcessEnv = process.env): Env {
  const mongoUri = source.MONGODB_URI?.trim();
  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI is not set. Copy the example environment file and set it.",
    );
  }

  const port = Number(source.PORT || 5000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a whole number from 1 to 65535.");
  }

  // The API has no authentication yet, so by default only this computer can reach it.
  return { mongoUri, host: source.HOST || "127.0.0.1", port };
}
