import type { Complaint } from "../types/complaint";

export const questions = [
  "What issue are you experiencing?",
  "Which category does this issue belong to?",
  "Where exactly is this issue happening?",
  "How urgent is this issue?",
];

export function getNextQuestion(
  step: number,
  complaint: Complaint
): string {
  switch (step) {
    case 0:
      return "Could you select a category for this complaint?";
    case 1:
      return "Where exactly is this issue happening?";
    case 2:
      return "How urgent is this issue? (Low, Medium or High)";
    case 3:
      return "Thank you! I've collected the details. Let's review your complaint.";
    default:
      return "Let's review your complaint.";
  }
}