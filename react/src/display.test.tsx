import { avatar, badge, skeleton, spinner } from "@orbe/tokens";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Avatar, Badge, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Skeleton, Spinner } from "./display";

describe("Badge", () => {
  it.each(["neutral", "primary", "success", "warning", "danger"] as const)("renders the %s variant", (variant) => {
    render(<Badge label="Ativo" variant={variant} />);
    const chip = screen.getByText("Ativo");
    expect(chip.className).toContain(badge.variant[variant]);
  });
});

describe("Card", () => {
  it("renders title, description, body and footer", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Plano</CardTitle>
          <CardDescription>Estúdio</CardDescription>
        </CardHeader>
        <CardContent>Três ambientes.</CardContent>
        <CardFooter>Rodapé</CardFooter>
      </Card>,
    );
    expect(screen.getByRole("heading", { name: "Plano" })).toBeInTheDocument();
    expect(screen.getByText("Estúdio")).toBeInTheDocument();
    expect(screen.getByText("Três ambientes.")).toBeInTheDocument();
    expect(screen.getByText("Rodapé")).toBeInTheDocument();
  });
});

describe("Avatar", () => {
  it("builds initials and lets the caller override them", () => {
    const { rerender } = render(<Avatar alt="Orbe Design" />);
    expect(screen.getByRole("img", { name: "Orbe Design" })).toHaveTextContent("OD");
    rerender(<Avatar alt="Orbe Design" initials="GG" size="lg" />);
    const figure = screen.getByRole("img", { name: "Orbe Design" });
    expect(figure).toHaveTextContent("GG");
    expect(figure.className).toContain(avatar.size.lg);
  });

  it("falls back to initials when the image fails, and uses a question mark for a blank name", () => {
    const { rerender } = render(<Avatar alt="Orbe Design" src="https://example.invalid/avatar.png" size="sm" />);
    const figure = screen.getByRole("img", { name: "Orbe Design" });
    expect(figure.className).toContain(avatar.size.sm);
    const image = figure.querySelector("img");
    expect(image).toHaveAttribute("alt", "");
    fireEvent.error(image!);
    expect(figure.querySelector("img")).toBeNull();
    expect(figure).toHaveTextContent("OD");

    rerender(<Avatar alt="   " />);
    expect(screen.getByRole("img")).toHaveTextContent("?");
  });
});

describe("Spinner", () => {
  it("exposes the label to assistive tech and sizes the graphic", () => {
    const { rerender } = render(<Spinner />);
    expect(screen.getByRole("status")).toHaveTextContent("Carregando");
    rerender(<Spinner size="lg" label="Sincronizando" />);
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Sincronizando");
    expect(status.querySelector("svg")).toHaveClass("animate-spin");
    expect(status.querySelector("svg")?.getAttribute("class")).toContain(spinner.size.lg);
    expect(status.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("Skeleton", () => {
  it.each(["text", "circular", "rectangular"] as const)("renders the %s shape without a name", (variant) => {
    const { container } = render(<Skeleton variant={variant} width={48} height={variant === "text" ? 16 : 48} />);
    const bone = container.querySelector("[aria-hidden='true']") as HTMLElement;
    expect(bone.className).toContain(skeleton.variant[variant]);
    expect(bone.style.width).toBe("48px");
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
