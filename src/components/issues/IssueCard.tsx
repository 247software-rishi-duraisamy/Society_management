import { ArrowUpRight, MapPin, CalendarDays } from "lucide-react";
import type { Issue } from "../../types/issues.ts";
import { formatDate, formatDateTime } from "../../utils/date.util";

interface Props {
  issue: Issue;
  onViewDetails: (id: string) => void;
}

export default function IssueCard({ issue, onViewDetails }: Props) {
  const statusStyles = {
    Pending: "bg-amber-50 text-amber-700",
    "In Progress": "bg-blue-50 text-blue-700",
    Resolved: "bg-green-50 text-green-700",
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs text-gray-400 font-medium">
            {issue.id}
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mt-2">
            {issue.title}
          </h3>
        </div>

        <span
          className={`text-xs font-semibold px-3 py-1.5 rounded-full ${statusStyles[issue.status]}`}
        >
          {issue.status}
        </span>
      </div>

      <div className="flex flex-wrap gap-5 mt-5 text-sm text-gray-500">
        <span className="flex items-center gap-2">
          <MapPin size={16} />
          {issue.location}
        </span>

        <span className="flex items-center gap-2">
          <CalendarDays size={16} />
          {formatDate(issue.createdAt)}
        </span>
      </div>

      <div className="border-t border-gray-100 mt-5 pt-4 flex items-center justify-between">
        <p className="text-xs text-gray-400">
          Updated {formatDateTime(issue.updatedAt)}
        </p>

        <button
          onClick={() => onViewDetails(issue.id)}
          className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          View Details
          <ArrowUpRight size={16} />
        </button>
      </div>
    </div>
  );
}