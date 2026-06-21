import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./App.tsx";
import { Sources } from "./sections/Sources.tsx";
import { CaseStudy } from "./sections/CaseStudy.tsx";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/sources" element={<Sources />} />
      <Route path="/case-study" element={<CaseStudy />} />
    </Routes>
  </BrowserRouter>
);