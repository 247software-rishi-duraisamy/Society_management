import { useState } from "react";
import { Bot } from "lucide-react";
import type { Message } from "../../types/chat";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "bot",
      text: "Hello! I'm your community assistant. What issue would you like to report today?",
    },
  ]);

  function handleSend(text: string) {
    const userMessage: Message = {
      id: Date.now(),
      sender: "user",
      text,
    };

    setMessages((prev) => [...prev, userMessage]);

    // Temporary response until we connect the AI backend.
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        sender: "bot",
        text: "Thanks for sharing! Could you provide a little more detail about this issue?",
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 700);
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

      <div className="flex-1 overflow-y-auto p-6 space-y-5">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
      </div>

      <div className="p-4 border-t border-gray-100">
        <ChatInput onSend={handleSend} />
      </div>
    </div>
  );
}