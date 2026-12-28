import type { Message } from "../types/chat";
import type { NewComplaint } from "../types/complaint";

export interface AssistantReply {
  reply: string;
  /** The full complaint, or null while details are missing. */
  complaint: NewComplaint | null;
}

// The API accepts 40 messages at most.
const MAX_MESSAGES = 40;

/** Sends the conversation to the AI and returns its next message. */
export async function askAssistant(
  messages: Message[],
): Promise<AssistantReply> {
  const response = await fetch("/api/assistant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      messages: messages
        .slice(-MAX_MESSAGES)
        .map(({ sender, text }) => ({ sender, text })),
    }),
  });
  if (!response.ok) {
    throw new Error(`The request failed with status ${response.status}`);
  }
  return response.json();
}
