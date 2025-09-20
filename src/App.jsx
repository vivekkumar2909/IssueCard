import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import IssuesPage from "./pages/Issues";

export default function App() {
  return (
    <div className="app-root" style={{ fontFamily: "system-ui, sans-serif", padding: 20 }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/repo/:owner/:repoName" element={<IssuesPage />} />
      </Routes>
    </div>
  );
}
