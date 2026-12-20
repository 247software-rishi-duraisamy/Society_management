import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "../components/layout/Header";
import ChatWindow from "../components/assistant/ChatWindow";

export default function Assistant() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-4xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to My Issues
        </button>

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Raise a Complaint
          </h1>

          <p className="text-gray-500 mt-2">
            Tell us what's happening. Our assistant will help you register your issue.
          </p>
        </div>

        <ChatWindow />
      </main>
    </div>
  );
}