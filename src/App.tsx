import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { RequireUser, RequireVisitor } from "./components/auth/RouteGuards";
import { useAuth } from "./context/auth.context";
import AuthProvider from "./context/AuthProvider";
import AllComplaints from "./pages/AllComplaints";
import Assistant from "./pages/Assistant";
import IssueDetails from "./pages/IssueDetails";
import Login from "./pages/Login";
import MyIssues from "./pages/MyIssues";
import SignUp from "./pages/SignUp";

function Home() {
  const { user } = useAuth();
  return user?.role === "admin" ? <AllComplaints /> : <MyIssues />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RequireVisitor />}>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
          </Route>

          <Route element={<RequireUser />}>
            <Route path="/" element={<Home />} />
            <Route path="/issues/:id" element={<IssueDetails />} />
          </Route>

          <Route element={<RequireUser role="resident" />}>
            <Route path="/assistant" element={<Assistant />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
