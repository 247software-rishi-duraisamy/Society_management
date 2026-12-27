import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bot } from "lucide-react";
import { createIssue, fetchCategories } from "../../api/issues.api";
import { useLoad } from "../../hooks/useLoad";
import type { Message } from "../../types/chat";
import {
  type Answers,
  buildComplaint,
  findProblem,
  QUESTIONS,
  URGENCIES,
} from "../../utils/conversation.util";
import ChatInput from "./ChatInput";
import ChoiceButtons from "./ChoiceButtons";
import ComplaintSummary from "./ComplaintSummary";
import MessageBubble from "./MessageBubble";

const NO_ANSWERS: Answers = {
  description: "",
  category: "",
  location: "",
  urgency: "",
};

const FIRST_MESSAGE: Message = { id: 1, sender: "bot", text: QUESTIONS[0].text };

export default function ChatWindow() {
  const navigate = useNavigate();
  const { state: categories } = useLoad(fetchCategories);
  const [messages, setMessages] = useState<Message[]>([FIRST_MESSAGE]);
  const [answers, setAnswers] = useState<Answers>(NO_ANSWERS);
  const [step, setStep] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const scrollArea = useRef<HTMLDivElement>(null);

  // There is no question after the last answer. The summary shows then.
  const question = QUESTIONS.at(step);

  // Keep the newest message in view.
  useEffect(() => {
    const area = scrollArea.current;
    if (area) area.scrollTop = area.scrollHeight;
  }, [messages, categories]);

  function addMessage(sender: Message["sender"], text: string) {
    setMessages((prev) => [...prev, { id: prev.length + 1, sender, text }]);
  }

  function handleAnswer(text: string) {
    if (!question) return;
    addMessage("user", text);

    const problem = findProblem(question, text);
    if (problem) {
      addMessage("bot", problem);
      return;
    }

    setAnswers((prev) => ({ ...prev, [question.field]: text }));
    setStep(step + 1);
    addMessage(
      "bot",
      QUESTIONS.at(step + 1)?.text ??
        "Thank you! Please check the details before you submit.",
    );
  }

  async function handleSubmit() {
    setIsSaving(true);
    try {
      const issue = await createIssue(buildComplaint(answers));
      setSavedId(issue.id);
      addMessage("bot", `Your complaint is registered. The ID is ${issue.id}.`);
    } catch (error) {
      console.error(error);
      addMessage(
        "bot",
        "I could not save your complaint. Your answers are still here, so please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  function handleRestart() {
    setMessages([FIRST_MESSAGE]);
    setAnswers(NO_ANSWERS);
    setStep(0);
    setSavedId(null);
  }

  let choices: readonly string[] = [];
  if (question?.field === "urgency") choices = URGENCIES;
  if (question?.field === "category" && categories.status === "ready") {
    choices = categories.data;
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl flex flex-col h-[650px]">
      <div className="p-5 border-b border-gray-100 flex items-center gap-3">
        <div className="bg-blue-100 p-2 rounded-lg">
          <Bot className="text-blue-600" />
        </div>

        <div>
          <h2 className="font-semibold text-gray-900">
            Community Assistant
          </h2>
          <p className="text-xs text-green-600">Online</p>
        </div>
      </div>

      <div
        ref={scrollArea}
        role="log"
        className="flex-1 overflow-y-auto p-6 space-y-5"
      >
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {choices.length > 0 && (
          <ChoiceButtons choices={choices} onSelect={handleAnswer} />
        )}

        {!question && !savedId && (
          <ComplaintSummary
            complaint={buildComplaint(answers)}
            isSaving={isSaving}
            onSubmit={handleSubmit}
            onRestart={handleRestart}
          />
        )}

        {savedId && (
          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/issues/${savedId}`)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg"
            >
              View complaint
            </button>
            <button
              onClick={handleRestart}
              className="border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-lg"
            >
              Raise another complaint
            </button>
          </div>
        )}
      </div>

      {question && (
        <div className="p-4 border-t border-gray-100">
          <ChatInput
            onSend={handleAnswer}
            placeholder={
              question.field === "description"
                ? "Describe your issue..."
                : "Type your answer..."
            }
          />
        </div>
      )}
    </div>
  );
}
