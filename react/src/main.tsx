import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Showcase } from "./showcase";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("Elemento #root não encontrado");

createRoot(root).render(
  <StrictMode>
    <main className="px-6 py-10">
      <Showcase />
    </main>
  </StrictMode>,
);
