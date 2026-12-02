import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/vue";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
  document.documentElement.classList.remove("dark");
  document.body.style.overflow = "";
});
