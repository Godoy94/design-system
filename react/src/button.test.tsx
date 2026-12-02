import { button, type ButtonSize, type ButtonVariant } from "@orbe/tokens";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

const variants: ButtonVariant[] = ["primary", "secondary", "outline", "ghost", "danger"];
const sizes: ButtonSize[] = ["sm", "md", "lg"];

describe("Button", () => {
  it.each(variants)("applies the %s variant classes", (variant) => {
    render(<Button label="Salvar" variant={variant} />);
    expect(screen.getByRole("button", { name: "Salvar" }).className).toContain(button.variant[variant]);
  });

  it.each(sizes)("applies the %s size", (size) => {
    render(<Button label="Salvar" size={size} />);
    expect(screen.getByRole("button", { name: "Salvar" }).className).toContain(button.size[size]);
  });

  it("defaults to a primary button that does not submit the form", () => {
    render(<Button label="Salvar" />);
    const control = screen.getByRole("button", { name: "Salvar" });
    expect(control).toHaveAttribute("type", "button");
    expect(control.className).toContain(button.variant.primary);
    expect(control.className).toContain(button.size.md);
    expect(control).toBeEnabled();
    expect(control).not.toHaveAttribute("aria-busy");
  });

  it("keeps an extra class and can submit a form", () => {
    render(<Button label="Enviar" type="submit" className="min-w-40" />);
    const control = screen.getByRole("button", { name: "Enviar" });
    expect(control).toHaveAttribute("type", "submit");
    expect(control.className).toContain("min-w-40");
  });

  it("places the icon before or after the label", () => {
    const { rerender } = render(<Button label="Seguir" icon="arrow-right" />);
    const control = screen.getByRole("button", { name: "Seguir" });
    expect(nodes(control)).toEqual(["svg", "Seguir"]);

    rerender(<Button label="Seguir" icon="arrow-right" iconPosition="end" />);
    expect(nodes(screen.getByRole("button", { name: "Seguir" }))).toEqual(["Seguir", "svg"]);
  });

  it("does not take focus or a click while disabled", () => {
    const onClick = vi.fn();
    render(<Button label="Salvar" disabled onClick={onClick} />);
    const control = screen.getByRole("button", { name: "Salvar" });
    expect(control).toBeDisabled();
    control.focus();
    expect(control).not.toHaveFocus();
    control.click();
    expect(onClick).not.toHaveBeenCalled();
  });

  it("replaces the icon with a spinner and ignores clicks while loading", () => {
    const onClick = vi.fn();
    render(<Button label="Salvar" icon="check" loading onClick={onClick} />);
    const control = screen.getByRole("button", { name: "Salvar" });
    expect(control).toBeDisabled();
    expect(control).toHaveAttribute("aria-busy", "true");
    expect(control.querySelectorAll("svg")).toHaveLength(1);
    expect(control.querySelector("svg")).toHaveClass("animate-spin");
    control.click();
    expect(onClick).not.toHaveBeenCalled();
  });
});

function nodes(element: HTMLElement) {
  return Array.from(element.childNodes)
    .map((node) => (node.nodeType === Node.TEXT_NODE ? node.textContent?.trim() : node.nodeName.toLowerCase()))
    .filter(Boolean);
}
