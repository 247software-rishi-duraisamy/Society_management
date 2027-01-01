import { useState } from "react";
import { updateIssueStatus } from "../../api/issues.api";
import { ISSUE_STATUSES, type Issue, type IssueStatus } from "../../types/issues";

interface Props {
  issue: Issue;
  onUpdated: (issue: Issue) => void;
}

/** Lets an admin change the status. It saves immediately. */
export default function StatusSelect({ issue, onUpdated }: Props) {
  const [isSaving, setIsSaving] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  async function handleChange(status: IssueStatus) {
    setIsSaving(true);
    setHasFailed(false);
    try {
      onUpdated(await updateIssueStatus(issue.id, status));
    } catch (error) {
      console.error(error);
      setHasFailed(true);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <select
        aria-label={`Status of ${issue.id}`}
        value={issue.status}
        disabled={isSaving}
        onChange={(event) => handleChange(event.target.value as IssueStatus)}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white disabled:opacity-60"
      >
        {ISSUE_STATUSES.map((status) => (
          <option key={status}>{status}</option>
        ))}
      </select>
      {hasFailed && (
        <p role="alert" className="mt-1 text-xs text-red-600">
          Not saved. Please try again.
        </p>
      )}
    </div>
  );
}
