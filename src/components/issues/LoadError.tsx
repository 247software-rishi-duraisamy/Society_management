interface Props {
  message: string;
  onRetry: () => void;
}

export default function LoadError({ message, onRetry }: Props) {
  return (
    <div
      role="alert"
      className="bg-white border border-gray-200 rounded-xl p-8 text-center"
    >
      <p className="text-gray-700">{message}</p>
      <button
        onClick={onRetry}
        className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800"
      >
        Try again
      </button>
    </div>
  );
}
