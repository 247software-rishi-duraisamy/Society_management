import { useNavigate } from "react-router-dom";
import { Plus, ClipboardList } from "lucide-react";
import Header from "../components/layout/Header";
import IssueCard from "../components/issues/IssueCard";
import { mockIssues } from "../data/MockIssues";

export default function MyIssues() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-6xl mx-auto px-8 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              My Issues
            </h2>
            <p className="text-gray-500 mt-2">
              Track and manage your community complaints.
            </p>
          </div>

          <div className="flex items-center gap-2 text-gray-500">
            <ClipboardList size={20} />
            <span className="text-sm">
              {mockIssues.length} complaints
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mockIssues.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              onViewDetails={(id) => navigate(`/issues/${id}`)}
            />
          ))}
        </div>

        <div className="mt-10 bg-white border border-gray-200 rounded-xl p-8 text-center">
          <h3 className="text-xl font-semibold text-gray-900">
            Facing a new issue?
          </h3>

          <p className="text-gray-500 mt-2 mb-6">
            Let our AI assistant help you raise a complaint.
          </p>

          <button
            onClick={() => navigate("/assistant")}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-semibold transition-colors"
          >
            <Plus size={20} />
            Raise a New Complaint
          </button>
        </div>
      </main>
    </div>
  );
}