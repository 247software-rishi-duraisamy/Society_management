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

  // By default, only this computer can reach the API.
  return { mongoUri, host: source.HOST || "127.0.0.1", port };
}
