import type { Message } from "../types/chat";
import type { NewComplaint } from "../types/complaint";
import { request } from "./client";

export interface AssistantReply {
  reply: string;
  /** The full complaint, or null while details are missing. */
  complaint: NewComplaint | null;
}

// The API accepts 40 messages at most.
const MAX_MESSAGES = 40;

/** Sends the conversation to the AI and returns its next message. */
export function askAssistant(messages: Message[]): Promise<AssistantReply> {
  return request("/assistant", {
    method: "POST",
    body: {
      messages: messages
        .slice(-MAX_MESSAGES)
        .map(({ sender, text }) => ({ sender, text })),
    },
  });
}
