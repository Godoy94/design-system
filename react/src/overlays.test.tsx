import { actionItems, dropdown as menuStyles, tooltip as tooltipStyles } from "@orbe/tokens";
import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { DropdownMenu, Modal, Tabs, Tooltip } from "./overlays";

const tabItems = [
  { id: "conta", label: "Conta", content: "Painel da conta" },
  { id: "equipe", label: "Equipe", content: "Painel da equipe", disabled: true },
  { id: "plano", label: "Plano", content: "Painel do plano" },
];

describe("Modal", () => {
  it("stays closed until the trigger opens it, then names and describes the dialog", () => {
    render(<DialogHarness description="Não dá para desfazer." />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    const opener = screen.getByRole("button", { name: "Abrir" });
    opener.focus();
    fireEvent.click(opener);
    const dialog = screen.getByRole("dialog", { name: "Excluir" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleDescription("Não dá para desfazer.");
    expect(screen.getByRole("heading", { name: "Excluir" })).toBeInTheDocument();
    expect(dialog).toHaveFocus();
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("cycles focus with Tab and Shift+Tab", () => {
    render(<DialogHarness description="Não dá para desfazer." />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveFocus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(screen.getByRole("button", { name: "Fechar" })).toHaveFocus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(screen.getByRole("button", { name: "Cancelar" })).toHaveFocus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(screen.getByRole("button", { name: "Fechar" })).toHaveFocus();
  });

  it("closes from Escape, the close button and the backdrop, and restores focus", () => {
    render(<DialogHarness description="Não dá para desfazer." />);
    const opener = screen.getByRole("button", { name: "Abrir" });
    opener.focus();
    fireEvent.click(opener);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
    expect(document.body.style.overflow).toBe("");

    fireEvent.click(opener);
    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();

    fireEvent.click(opener);
    const dialog = screen.getByRole("dialog");
    fireEvent.click(dialog.parentElement!.firstElementChild!);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it("omits the description when the dialog has none", () => {
    render(<DialogHarness />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    expect(screen.getByRole("dialog")).not.toHaveAttribute("aria-describedby");
  });

  it("lets Escape close the menu before the dialog", () => {
    render(<MenuInDialog />);
    fireEvent.click(screen.getByRole("button", { name: "Ações" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Excluir" })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Tabs", () => {
  it("connects the selected tab to its panel and skips a disabled tab", () => {
    const onChange = vi.fn();
    render(<Tabs items={tabItems} onChange={onChange} />);
    const current = screen.getByRole("tab", { name: "Conta" });
    const panel = screen.getByRole("tabpanel");
    expect(current).toHaveAttribute("aria-selected", "true");
    expect(current).toHaveAttribute("tabindex", "0");
    expect(panel).toHaveAttribute("aria-labelledby", current.id);
    expect(current).toHaveAttribute("aria-controls", panel.id);
    expect(panel).toHaveTextContent("Painel da conta");
    expect(screen.getByRole("tab", { name: "Equipe" })).toBeDisabled();
    expect(screen.getByRole("tab", { name: "Plano" })).toHaveAttribute("tabindex", "-1");

    fireEvent.click(screen.getByRole("tab", { name: "Equipe" }));
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("tab", { name: "Plano" }));
    expect(onChange).toHaveBeenCalledWith("plano");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel do plano");
  });

  it("moves with the arrows, Home and End, wrapping past the disabled tab", () => {
    render(<Tabs items={tabItems} />);
    const list = screen.getByRole("tablist");
    expect(list).toHaveAttribute("aria-orientation", "horizontal");
    fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(selectedTab()).toHaveAccessibleName("Plano");
    expect(selectedTab()).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel do plano");
    fireEvent.keyDown(list, { key: "ArrowLeft" });
    expect(selectedTab()).toHaveAccessibleName("Conta");
    fireEvent.keyDown(list, { key: "End" });
    expect(selectedTab()).toHaveAccessibleName("Plano");
    fireEvent.keyDown(list, { key: "Home" });
    expect(selectedTab()).toHaveAccessibleName("Conta");
    fireEvent.keyDown(list, { key: "ArrowLeft" });
    expect(selectedTab()).toHaveAccessibleName("Plano");
    fireEvent.keyDown(list, { key: "ArrowDown" });
    expect(selectedTab()).toHaveAccessibleName("Conta");
  });

  it("honours a controlled value", () => {
    render(<Tabs items={tabItems} value="plano" />);
    expect(screen.getByRole("tab", { name: "Plano" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel do plano");
  });
});

describe("Tooltip", () => {
  it("shows on focus or hover, hides on blur or Escape, and places the bubble", () => {
    render(
      <Tooltip content="Copiado" placement="bottom">
        <span>Ajuda</span>
      </Tooltip>,
    );
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    const trigger = screen.getByText("Ajuda").parentElement as HTMLElement;
    fireEvent.focus(trigger);
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("Copiado");
    expect(tip.className).toContain(tooltipStyles.placement.bottom);
    expect(trigger).toHaveAttribute("aria-describedby", tip.id);
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    fireEvent.focus(trigger);
    fireEvent.blur(trigger);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    fireEvent.mouseEnter(trigger.parentElement as HTMLElement);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    fireEvent.mouseLeave(trigger.parentElement as HTMLElement);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});

describe("DropdownMenu", () => {
  it("skips disabled items with the arrows and returns focus on Escape", () => {
    render(<DropdownMenu label="Ações" items={actionItems} />);
    const trigger = screen.getByRole("button", { name: "Ações" });
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const menu = screen.getByRole("menu", { name: "Ações" });
    expect(screen.getByRole("menuitem", { name: "Editar" })).toHaveFocus();
    expect(screen.getByRole("menuitem", { name: "Arquivar" })).toBeDisabled();
    expect(screen.getByRole("menuitem", { name: "Excluir" }).className).toContain(menuStyles.itemDanger);
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Duplicar" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Excluir" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "ArrowUp" });
    expect(screen.getByRole("menuitem", { name: "Duplicar" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "End" });
    expect(screen.getByRole("menuitem", { name: "Excluir" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "Home" });
    expect(screen.getByRole("menuitem", { name: "Editar" })).toHaveFocus();
    fireEvent.keyDown(menu, { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("selects an enabled item, ignores a disabled one and closes on an outside click", () => {
    const onSelect = vi.fn();
    render(<DropdownMenu label="Ações" items={actionItems} onSelect={onSelect} />);
    const trigger = screen.getByRole("button", { name: "Ações" });
    fireEvent.click(trigger);
    screen.getByRole("menuitem", { name: "Arquivar" }).click();
    expect(onSelect).not.toHaveBeenCalled();
    expect(screen.getByRole("menu")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("menuitem", { name: "Excluir" }));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "delete", danger: true }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    fireEvent.click(trigger);
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});

function selectedTab() {
  return screen.getByRole("tab", { selected: true });
}

function DialogHarness({ description }: { description?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Abrir
      </button>
      <Modal open={open} onOpenChange={setOpen} title="Excluir" description={description} footer={<button type="button">Confirmar</button>}>
        <button type="button">Cancelar</button>
      </Modal>
    </>
  );
}

function MenuInDialog() {
  const [open, setOpen] = useState(true);
  return (
    <Modal open={open} onOpenChange={setOpen} title="Excluir" description="Não dá para desfazer.">
      <DropdownMenu label="Ações" items={actionItems} />
    </Modal>
  );
}
