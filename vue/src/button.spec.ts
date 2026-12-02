import { button, type ButtonSize, type ButtonVariant } from "@orbe/tokens";
import { render, screen } from "@testing-library/vue";
import { describe, expect, it } from "vitest";
import ObButton from "./components/ObButton.vue";

const variants: ButtonVariant[] = ["primary", "secondary", "outline", "ghost", "danger"];
const sizes: ButtonSize[] = ["sm", "md", "lg"];

describe("Button", () => {
  it.each(variants)("applies the %s variant classes", (variant) => {
    render(ObButton, { props: { label: "Salvar", variant } });
    expect(screen.getByRole("button", { name: "Salvar" }).className).toContain(button.variant[variant]);
  });

  it.each(sizes)("applies the %s size", (size) => {
    render(ObButton, { props: { label: "Salvar", size } });
    expect(screen.getByRole("button", { name: "Salvar" }).className).toContain(button.size[size]);
  });

  it("defaults to a primary button that does not submit the form", () => {
    render(ObButton, { props: { label: "Salvar" } });
    const control = screen.getByRole("button", { name: "Salvar" });
    expect(control).toHaveAttribute("type", "button");
    expect(control.className).toContain(button.variant.primary);
    expect(control.className).toContain(button.size.md);
    expect(control).toBeEnabled();
    expect(control).not.toHaveAttribute("aria-busy");
  });

  it("can submit a form", () => {
    render(ObButton, { props: { label: "Enviar", type: "submit" } });
    expect(screen.getByRole("button", { name: "Enviar" })).toHaveAttribute("type", "submit");
  });

  it("places the icon before or after the label", async () => {
    const view = render(ObButton, { props: { label: "Seguir", icon: "arrow-right" } });
    expect(nodes(screen.getByRole("button", { name: "Seguir" }))).toEqual(["svg", "Seguir"]);
    await view.rerender({ iconPosition: "end" });
    expect(nodes(screen.getByRole("button", { name: "Seguir" }))).toEqual(["Seguir", "svg"]);
  });

  it("does not take focus or emit a click while disabled", () => {
    const { emitted } = render(ObButton, { props: { label: "Salvar", disabled: true } });
    const control = screen.getByRole("button", { name: "Salvar" });
    expect(control).toBeDisabled();
    control.focus();
    expect(control).not.toHaveFocus();
    control.click();
    expect(emitted().click).toBeUndefined();
  });

  it("replaces the icon with a spinner and ignores clicks while loading", () => {
    const { emitted } = render(ObButton, { props: { label: "Salvar", icon: "check", loading: true } });
    const control = screen.getByRole("button", { name: "Salvar" });
    expect(control).toBeDisabled();
    expect(control).toHaveAttribute("aria-busy", "true");
    expect(control.querySelectorAll("svg")).toHaveLength(1);
    expect(control.querySelector("svg")).toHaveClass("animate-spin");
    control.click();
    expect(emitted().click).toBeUndefined();
  });
});

function nodes(element: HTMLElement) {
  return Array.from(element.childNodes)
    .map((node) => (node.nodeType === Node.TEXT_NODE ? node.textContent?.trim() : node.nodeName.toLowerCase()))
    .filter((node) => node && node !== "#comment");
}
