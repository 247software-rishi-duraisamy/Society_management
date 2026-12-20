import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyIssues from "./pages/MyIssues";
import IssueDetails from "./pages/IssueDetails";
import Assistant from "./pages/Assistant";

function ComingSoon({ title }: { title: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold text-gray-800">
        {title} - Coming Soon
      </h1>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MyIssues />} />
        <Route path="/issues/:id" element={<IssueDetails />} />
        <Route path="/assistant" element={<Assistant />} />
      </Routes>
    </BrowserRouter>
  );
}