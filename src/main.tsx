import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

const prerenderedPaths = new Set([
  "/",
  "/index.html",
  "/book",
  "/book/",
  "/educators",
  "/educators/",
  "/author",
  "/author/",
  "/buy",
  "/buy/",
]);

if (root.hasChildNodes() && prerenderedPaths.has(window.location.pathname)) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  createRoot(root).render(app);
}
