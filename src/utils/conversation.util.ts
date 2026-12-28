import type { NewComplaint } from "../types/complaint";

export type Field = "description" | "category" | "location" | "urgency";
export type Answers = Record<Field, string>;

interface Question {
  field: Field;
  text: string;
  /** The API rejects a longer answer. */
  maxLength: number;
}

export const URGENCIES = ["Low", "Medium", "High"] as const;

/** The chat asks these questions in this order if the AI is not available. */
export const QUESTIONS: Question[] = [
  {
    field: "description",
    text: "What issue are you experiencing?",
    maxLength: 2000,
  },
  {
    field: "category",
    text: "Which category does this issue belong to? Select one, or type a new one.",
    maxLength: 40,
  },
  {
    field: "location",
    text: "Where exactly is this issue? Give the block and flat number, or the exact place in a shared area.",
    maxLength: 200,
  },
  {
    field: "urgency",
    text: "How urgent is this issue? (Low, Medium or High)",
    maxLength: 20,
  },
];

function findUrgency(text: string) {
  return URGENCIES.find((item) => item.toLowerCase() === text.toLowerCase());
}

/** Returns the reason that an answer is not valid, or null if it is valid. */
export function findProblem(question: Question, answer: string): string | null {
  if (answer.length > question.maxLength) {
    return `That answer is too long. Please use ${question.maxLength} characters or fewer.`;
  }
  if (question.field === "urgency" && !findUrgency(answer)) {
    return "Please answer Low, Medium or High.";
  }
  return null;
}

const MAX_TITLE_LENGTH = 80;

/** Makes a short title from the first sentence of the description. */
function makeTitle(description: string): string {
  const sentence = description.split(/[.!?](?:\s|$)|\n/)[0].trim() || description;
  const title = sentence.charAt(0).toUpperCase() + sentence.slice(1);
  return title.length <= MAX_TITLE_LENGTH
    ? title
    : `${title.slice(0, MAX_TITLE_LENGTH - 3).trimEnd()}...`;
}

export function buildComplaint(answers: Answers): NewComplaint {
  return {
    title: makeTitle(answers.description),
    description: answers.description,
    category: answers.category,
    location: answers.location,
    urgency: findUrgency(answers.urgency) ?? "Medium",
  };
}
