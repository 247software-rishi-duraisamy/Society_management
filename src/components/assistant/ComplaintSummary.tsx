import type { NewComplaint } from "../../types/complaint";

interface Props {
  complaint: NewComplaint;
  isSaving: boolean;
  onSubmit: () => void;
  onRestart: () => void;
}

export default function ComplaintSummary({
  complaint,
  isSaving,
  onSubmit,
  onRestart,
}: Props) {
  const rows = [
    ["Title", complaint.title],
    ["Description", complaint.description],
    ["Category", complaint.category],
    ["Location", complaint.location],
    ["Urgency", complaint.urgency],
  ];

  return (
    <div className="border border-gray-200 rounded-xl p-5">
      <dl className="space-y-3 text-sm">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-gray-500">{label}</dt>
            <dd className="text-gray-900 whitespace-pre-wrap break-words">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex gap-3 mt-5">
        <button
          onClick={onSubmit}
          disabled={isSaving}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2.5 rounded-lg"
        >
          {isSaving ? "Submitting..." : "Submit complaint"}
        </button>
        <button
          onClick={onRestart}
          disabled={isSaving}
          className="border border-gray-200 hover:bg-gray-50 disabled:opacity-60 text-gray-700 text-sm font-semibold px-5 py-2.5 rounded-lg"
        >
          Start again
        </button>
      </div>
    </div>
  );
}
