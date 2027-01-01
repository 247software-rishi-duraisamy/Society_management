import { useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  MapPin,
  CalendarDays,
  CheckCircle2,
  Circle,
  UserCircle,
} from "lucide-react";
import Header from "../components/layout/Header";
import LoadError from "../components/issues/LoadError";
import StatusSelect from "../components/issues/StatusSelect";
import { fetchIssue } from "../api/issues.api";
import { useAuth } from "../context/auth.context";
import { useLoad } from "../hooks/useLoad";
import { formatDate, formatDateTime } from "../utils/date.util";
import { formatResident } from "../utils/resident.util";

export default function IssueDetails() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const load = useCallback(
    (signal: AbortSignal) => fetchIssue(id, signal),
    [id],
  );
  const { state, retry, setData } = useLoad(load);

  if (state.status === "loading") {
    return (
      <div role="status" className="p-10">
        Loading the complaint...
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="p-10">
        <LoadError message="We could not load this complaint." onRetry={retry} />
      </div>
    );
  }

  const issue = state.data;

  if (!issue) {
    return <div className="p-10">Complaint not found.</div>;
  }

  // The API stores only the time of the last change.
  let progressDate = "Pending";
  if (issue.status === "In Progress") {
    progressDate = formatDateTime(issue.updatedAt);
  } else if (issue.status === "Resolved") {
    progressDate = "Completed";
  }

  const steps = [
    {
      title: "Complaint Submitted",
      date: formatDate(issue.createdAt),
      description: "Your complaint has been successfully registered.",
      completed: true,
    },
    {
      title: "Under Review",
      date: issue.status === "Pending" ? "Awaiting update" : "Completed",
      description: "Management is reviewing your complaint.",
      completed: issue.status !== "Pending",
    },
    {
      title: "Work in Progress",
      date: progressDate,
      description: "The concerned team is working on your complaint.",
      completed: issue.status === "In Progress" || issue.status === "Resolved",
    },
    {
      title: "Resolved",
      date: issue.status === "Resolved" ? formatDateTime(issue.updatedAt) : "Pending",
      description: "Your complaint has been resolved.",
      completed: issue.status === "Resolved",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-5xl mx-auto px-8 py-10">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8"
        >
          <ArrowLeft size={18} />
          {isAdmin ? "Back to All Complaints" : "Back to My Issues"}
        </button>

        <div className="bg-white border border-gray-200 rounded-xl p-7">
          <div className="flex justify-between items-start gap-4">
            <div>
              <p className="text-sm text-gray-400">{issue.id}</p>
              <h1 className="text-2xl font-bold text-gray-900 mt-2">
                {issue.title}
              </h1>
            </div>

            {isAdmin ? (
              <StatusSelect issue={issue} onUpdated={setData} />
            ) : (
              <span className="px-4 py-2 rounded-full text-sm font-semibold bg-blue-50 text-blue-700">
                {issue.status}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-6 mt-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <MapPin size={17} />
              {issue.location}
            </span>
            <span className="flex items-center gap-2">
              <CalendarDays size={17} />
              Submitted {formatDate(issue.createdAt)}
            </span>
            {isAdmin && (
              <span className="flex items-center gap-2">
                <UserCircle size={17} />
                {formatResident(issue.resident)}
              </span>
            )}
          </div>

          <div className="border-t border-gray-100 mt-7 pt-6">
            <h2 className="font-semibold text-gray-900 mb-2">
              Complaint Description
            </h2>
            <p className="text-gray-600 leading-7">
              {issue.description}
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-7 mt-6">
          <h2 className="text-xl font-bold text-gray-900 mb-7">
            Complaint Progress
          </h2>

          <div className="space-y-7">
            {steps.map((step, index) => (
              <div key={step.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  {step.completed ? (
                    <CheckCircle2 className="text-green-600" size={24} />
                  ) : (
                    <Circle className="text-gray-300" size={24} />
                  )}

                  {index !== steps.length - 1 && (
                    <div className="w-0.5 h-12 bg-gray-200 mt-2" />
                  )}
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {step.description}
                  </p>
                  <p className="text-xs text-gray-400 mt-2">
                    {step.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
