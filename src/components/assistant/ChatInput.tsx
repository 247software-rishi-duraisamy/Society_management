import { useState } from "react";
import { Send } from "lucide-react";

interface Props {
  onSend: (message: string) => void;
  placeholder: string;
  isWaiting: boolean;
}

export default function ChatInput({ onSend, placeholder, isWaiting }: Props) {
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (isWaiting || !message.trim()) return;

    onSend(message.trim());
    setMessage("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 border border-gray-200 rounded-xl p-3"
    >
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={placeholder}
        aria-label="Your answer"
        className="flex-1 outline-none text-sm px-2"
      />

      <button
        type="submit"
        aria-label="Send"
        disabled={isWaiting}
        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white p-3 rounded-lg"
      >
        <Send size={18} />
      </button>
    </form>
  );
}