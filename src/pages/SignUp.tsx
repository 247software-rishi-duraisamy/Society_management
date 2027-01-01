import { Link } from "react-router-dom";
import { signUp } from "../api/auth.api";
import AuthForm from "../components/auth/AuthForm";
import AuthLayout from "../components/auth/AuthLayout";
import TextField from "../components/auth/TextField";

export default function SignUp() {
  return (
    <AuthLayout title="Create an account">
      <AuthForm
        submitLabel="Create account"
        onSubmit={(values) =>
          signUp({
            name: String(values.get("name")),
            email: String(values.get("email")),
            password: String(values.get("password")),
            block: String(values.get("block")),
            flat: String(values.get("flat")),
          })
        }
      >
        {(errors) => (
          <>
            <TextField
              label="Full name"
              name="name"
              autoComplete="name"
              error={errors.name}
            />
            <div className="grid grid-cols-2 gap-4">
              <TextField
                label="Block"
                name="block"
                placeholder="A"
                error={errors.block}
              />
              <TextField
                label="Flat number"
                name="flat"
                placeholder="302"
                error={errors.flat}
              />
            </div>
            <TextField
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              error={errors.email}
            />
            <TextField
              label="Password (8 characters or more)"
              name="password"
              type="password"
              autoComplete="new-password"
              error={errors.password}
            />
          </>
        )}
      </AuthForm>

      <p className="text-sm text-gray-500 mt-5 text-center">
        Do you have an account?{" "}
        <Link to="/login" className="font-semibold text-blue-600">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
