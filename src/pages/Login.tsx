import { Link } from "react-router-dom";
import { login } from "../api/auth.api";
import AuthForm from "../components/auth/AuthForm";
import AuthLayout from "../components/auth/AuthLayout";
import TextField from "../components/auth/TextField";

export default function Login() {
  return (
    <AuthLayout title="Log in">
      <AuthForm
        submitLabel="Log in"
        onSubmit={(values) =>
          login({
            email: String(values.get("email")),
            password: String(values.get("password")),
          })
        }
      >
        {() => (
          <>
            <TextField
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
            />
            <TextField
              label="Password"
              name="password"
              type="password"
              autoComplete="current-password"
            />
          </>
        )}
      </AuthForm>

      <p className="text-sm text-gray-500 mt-5 text-center">
        New resident?{" "}
        <Link to="/signup" className="font-semibold text-blue-600">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
