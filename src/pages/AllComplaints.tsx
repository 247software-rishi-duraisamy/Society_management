import { useState } from "react";
import { Link } from "react-router-dom";
import { fetchIssues } from "../api/issues.api";
import LoadError from "../components/issues/LoadError";
import StatusSelect from "../components/issues/StatusSelect";
import Header from "../components/layout/Header";
import { useLoad } from "../hooks/useLoad";
import { ISSUE_STATUSES, type Issue, type IssueStatus } from "../types/issues";
import { formatDate } from "../utils/date.util";
import { formatResident } from "../utils/resident.util";

const FILTERS = ["All", ...ISSUE_STATUSES] as const;

/** The home page of an admin. */
export default function AllComplaints() {
  const { state, retry, setData } = useLoad(fetchIssues);
  const [filter, setFilter] = useState<"All" | IssueStatus>("All");

  const issues = state.status === "ready" ? state.data : [];
  const withStatus = (status: (typeof FILTERS)[number]) =>
    status === "All"
      ? issues
      : issues.filter((issue) => issue.status === status);
  const shown = withStatus(filter);

  function handleUpdated(updated: Issue) {
    // Use the newest list, because two changes can be in progress.
    setData((current) =>
      current.map((issue) => (issue.id === updated.id ? updated : issue)),
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-6xl mx-auto px-8 py-10">
        <h2 className="text-3xl font-bold text-gray-900">All Complaints</h2>
        <p className="text-gray-500 mt-2 mb-8">
          Review the complaints of all residents and update their status.
        </p>

        {state.status === "loading" && (
          <p role="status" className="text-gray-500">
            Loading the complaints...
          </p>
        )}

        {state.status === "error" && (
          <LoadError
            message="We could not load the complaints."
            onRetry={retry}
          />
        )}

        {state.status === "ready" && (
          <>
            <div className="flex flex-wrap gap-2 mb-5">
              {FILTERS.map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  aria-pressed={filter === item}
                  className={`text-sm px-4 py-2 rounded-full border ${
                    filter === item
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {item} ({withStatus(item).length})
                </button>
              ))}
            </div>

            {shown.length === 0 ? (
              <p className="text-gray-500">There are no complaints here.</p>
            ) : (
              <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-gray-500 border-b border-gray-200">
                    <tr>
                      <th className="px-5 py-3 font-medium">Complaint</th>
                      <th className="px-5 py-3 font-medium">Raised by</th>
                      <th className="px-5 py-3 font-medium">Location</th>
                      <th className="px-5 py-3 font-medium">Urgency</th>
                      <th className="px-5 py-3 font-medium">Submitted</th>
                      <th className="px-5 py-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-gray-700">
                    {shown.map((issue) => (
                      <tr key={issue.id}>
                        <td className="px-5 py-4">
                          <Link
                            to={`/issues/${issue.id}`}
                            className="font-semibold text-blue-600 hover:text-blue-800"
                          >
                            {issue.title}
                          </Link>
                          <p className="text-xs text-gray-500 mt-1">
                            {issue.id} · {issue.category}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          {formatResident(issue.resident)}
                        </td>
                        <td className="px-5 py-4">{issue.location}</td>
                        <td
                          className={`px-5 py-4 ${
                            issue.urgency === "High"
                              ? "font-semibold text-red-600"
                              : ""
                          }`}
                        >
                          {issue.urgency}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap">
                          {formatDate(issue.createdAt)}
                        </td>
                        <td className="px-5 py-4">
                          <StatusSelect
                            issue={issue}
                            onUpdated={handleUpdated}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
