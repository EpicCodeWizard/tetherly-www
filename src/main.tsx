import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.tsx";

import "./index.css";

const root = document.getElementById("root")!;
const tree = (
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>
);

// Only "/" is prerendered. Other routes (legal pages, via the SPA fallback) receive
// the homepage markup, so hydrating it would mismatch; render those from scratch.
if (root.hasChildNodes() && window.location.pathname === import.meta.env.BASE_URL) {
  hydrateRoot(root, tree);
} else {
  root.textContent = "";
  createRoot(root).render(tree);
}
