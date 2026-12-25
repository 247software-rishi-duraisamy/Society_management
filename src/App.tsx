import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyIssues from "./pages/MyIssues";
import IssueDetails from "./pages/IssueDetails";
import Assistant from "./pages/Assistant";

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