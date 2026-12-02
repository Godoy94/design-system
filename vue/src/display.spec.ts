import { avatar, badge, skeleton, spinner } from "@orbe/tokens";
import { fireEvent, render, screen } from "@testing-library/vue";
import { describe, expect, it } from "vitest";
import ObAvatar from "./components/ObAvatar.vue";
import ObBadge from "./components/ObBadge.vue";
import ObCard from "./components/ObCard.vue";
import ObSkeleton from "./components/ObSkeleton.vue";
import ObSpinner from "./components/ObSpinner.vue";

describe("Badge", () => {
  it.each(["neutral", "primary", "success", "warning", "danger"] as const)("renders the %s variant", (variant) => {
    render(ObBadge, { props: { label: "Ativo", variant } });
    expect(screen.getByText("Ativo").className).toContain(badge.variant[variant]);
  });
});

describe("Card", () => {
  it("renders title, description, body and footer", () => {
    render(ObCard, {
      slots: {
        title: "Plano",
        description: "Estúdio",
        default: "Três ambientes.",
        footer: "Rodapé",
      },
    });
    expect(screen.getByRole("heading", { name: "Plano" })).toBeInTheDocument();
    expect(screen.getByText("Estúdio")).toBeInTheDocument();
    expect(screen.getByText("Três ambientes.")).toBeInTheDocument();
    expect(screen.getByText("Rodapé")).toBeInTheDocument();
  });
});

describe("Avatar", () => {
  it("builds initials and lets the caller override them", async () => {
    const view = render(ObAvatar, { props: { alt: "Orbe Design" } });
    expect(screen.getByRole("img", { name: "Orbe Design" })).toHaveTextContent("OD");
    await view.rerender({ initials: "GG", size: "lg" });
    const figure = screen.getByRole("img", { name: "Orbe Design" });
    expect(figure).toHaveTextContent("GG");
    expect(figure.className).toContain(avatar.size.lg);
  });

  it("falls back to initials when the image fails, and uses a question mark for a blank name", async () => {
    const view = render(ObAvatar, { props: { alt: "Orbe Design", src: "https://example.invalid/avatar.png", size: "sm" } });
    const figure = screen.getByRole("img", { name: "Orbe Design" });
    expect(figure.className).toContain(avatar.size.sm);
    const image = figure.querySelector("img");
    expect(image).toHaveAttribute("alt", "");
    await fireEvent.error(image!);
    expect(figure.querySelector("img")).toBeNull();
    expect(figure).toHaveTextContent("OD");
    await view.rerender({ alt: "   ", src: undefined });
    expect(screen.getByRole("img")).toHaveTextContent("?");
  });
});

describe("Spinner", () => {
  it("exposes the label to assistive tech and sizes the graphic", async () => {
    const view = render(ObSpinner);
    expect(screen.getByRole("status")).toHaveTextContent("Carregando");
    await view.rerender({ size: "lg", label: "Sincronizando" });
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Sincronizando");
    expect(status.querySelector("svg")).toHaveClass("animate-spin");
    expect(status.querySelector("svg")?.getAttribute("class")).toContain(spinner.size.lg);
    expect(status.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("Skeleton", () => {
  it.each(["text", "circular", "rectangular"] as const)("renders the %s shape without a name", (variant) => {
    const { container } = render(ObSkeleton, { props: { variant, width: 48, height: variant === "text" ? 16 : 48 } });
    const bone = container.querySelector("[aria-hidden='true']") as HTMLElement;
    expect(bone.className).toContain(skeleton.variant[variant]);
    expect(bone.style.width).toBe("48px");
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
