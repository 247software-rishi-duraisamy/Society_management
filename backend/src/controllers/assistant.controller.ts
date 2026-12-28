import type { Request, Response } from "express";
import { z } from "zod";
import {
  AssistantUnavailableError,
  continueChat,
} from "../services/assistant.service.js";

// The limits keep the cost of one request low.
const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        sender: z.enum(["bot", "user"]),
        text: z.string().trim().min(1).max(2000),
      }),
    )
    .max(40)
    .refine((messages) => messages.at(-1)?.sender === "user"),
});

export async function chat(req: Request, res: Response) {
  const input = chatSchema.safeParse(req.body);
  if (!input.success) {
    res.status(400).json({ message: "The conversation is not valid" });
    return;
  }

  try {
    res.json(await continueChat(input.data.messages));
  } catch (error) {
    if (!(error instanceof AssistantUnavailableError)) throw error;
    const { cause } = error;
    console.error(
      `${error.message}:`,
      cause instanceof Error ? cause.message : cause,
    );
    res.status(503).json({ message: error.message });
  }
}
