import { type FormEvent, type ReactNode, useState } from "react";
import { ApiError } from "../../api/client";
import { useAuth } from "../../context/auth.context";
import type { User } from "../../types/user";

interface Props {
  submitLabel: string;
  /** Sends the values of the form and returns the logged-in user. */
  onSubmit: (values: FormData) => Promise<User>;
  /** Receives the problem of each field. */
  children: (fieldErrors: Record<string, string>) => ReactNode;
}

/** The form that login and sign-up share. */
export default function AuthForm({ submitLabel, onSubmit, children }: Props) {
  const { setUser } = useAuth();
  const [isSending, setIsSending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setIsSending(true);
    setMessage(null);
    setFieldErrors({});
    try {
      // The page changes after this, because a user is logged in.
      setUser(await onSubmit(values));
    } catch (error) {
      setIsSending(false);
      if (!(error instanceof ApiError) || error.status >= 500) {
        console.error(error);
        setMessage("Something went wrong. Please try again.");
        return;
      }
      setFieldErrors(error.fields);
      // A message under a field is enough.
      if (Object.keys(error.fields).length === 0) setMessage(error.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {children(fieldErrors)}

      {message && (
        <p role="alert" className="text-sm text-red-600">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={isSending}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold px-5 py-2.5 rounded-lg"
      >
        {isSending ? "Please wait..." : submitLabel}
      </button>
    </form>
  );
}
