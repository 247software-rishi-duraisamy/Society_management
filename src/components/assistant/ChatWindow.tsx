import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bot } from "lucide-react";
import { askAssistant } from "../../api/assistant.api";
import { createIssue, fetchCategories } from "../../api/issues.api";
import { useLoad } from "../../hooks/useLoad";
import type { Message } from "../../types/chat";
import type { NewComplaint } from "../../types/complaint";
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

const FIRST_MESSAGE: Message = {
  id: 1,
  sender: "bot",
  text: "Hello! I'm your community assistant. What issue would you like to report? Tell me what is wrong, where it is, and how urgent it is.",
};

export default function ChatWindow() {
  const navigate = useNavigate();
  const { state: categories } = useLoad(fetchCategories);
  const [messages, setMessages] = useState<Message[]>([FIRST_MESSAGE]);
  // The chat asks fixed questions only if the AI is not available.
  const [isGuided, setIsGuided] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [aiComplaint, setAiComplaint] = useState<NewComplaint | null>(null);
  const [answers, setAnswers] = useState<Answers>(NO_ANSWERS);
  const [step, setStep] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const scrollArea = useRef<HTMLDivElement>(null);

  // There is no fixed question after the last answer.
  const question = isGuided ? QUESTIONS.at(step) : undefined;
  const guidedComplaint =
    isGuided && !question ? buildComplaint(answers) : null;
  const complaint = isGuided ? guidedComplaint : aiComplaint;
  const canType = !savedId && !isSaving && (!isGuided || Boolean(question));

  // Keep the newest message in view.
  useEffect(() => {
    const area = scrollArea.current;
    if (area) area.scrollTop = area.scrollHeight;
  }, [messages, categories, isThinking]);

  function addMessage(sender: Message["sender"], text: string) {
    setMessages((prev) => [...prev, { id: prev.length + 1, sender, text }]);
  }

  async function askAi(text: string) {
    const userMessage: Message = { id: messages.length + 1, sender: "user", text };
    addMessage("user", text);
    setIsThinking(true);
    try {
      const answer = await askAssistant([...messages, userMessage]);
      addMessage("bot", answer.reply);
      setAiComplaint(answer.complaint);
    } catch (error) {
      console.error(error);
      setIsGuided(true);
      addMessage(
        "bot",
        "I cannot understand free text at the moment, so I will ask you four short questions.",
      );
      addMessage("bot", QUESTIONS[0].text);
    } finally {
      setIsThinking(false);
    }
  }

  function answerQuestion(text: string) {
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
    if (!complaint) return;
    setIsSaving(true);
    try {
      const issue = await createIssue(complaint);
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
    setIsGuided(false);
    setAiComplaint(null);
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
          <ChoiceButtons choices={choices} onSelect={answerQuestion} />
        )}

        {isThinking && (
          <p role="status" className="text-sm text-gray-500">
            The assistant is typing...
          </p>
        )}

        {complaint && !isThinking && !savedId && (
          <ComplaintSummary
            complaint={complaint}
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

      {canType && (
        <div className="p-4 border-t border-gray-100">
          <ChatInput
            onSend={isGuided ? answerQuestion : askAi}
            isWaiting={isThinking}
            placeholder={
              complaint ? "Tell me what to change..." : "Type your message..."
            }
          />
        </div>
      )}
    </div>
  );
}
