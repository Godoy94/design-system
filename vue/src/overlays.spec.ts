import { actionItems, dropdown as menuStyles, tooltip as tooltipStyles, type MenuItem } from "@orbe/tokens";
import { flushPromises } from "@vue/test-utils";
import { fireEvent, render, screen } from "@testing-library/vue";
import { defineComponent, ref } from "vue";
import { describe, expect, it } from "vitest";
import ObDropdownMenu from "./components/ObDropdownMenu.vue";
import ObModal from "./components/ObModal.vue";
import ObTabs from "./components/ObTabs.vue";
import ObTooltip from "./components/ObTooltip.vue";

const tabItems = [
  { id: "conta", label: "Conta", content: "Painel da conta" },
  { id: "equipe", label: "Equipe", content: "Painel da equipe", disabled: true },
  { id: "plano", label: "Plano", content: "Painel do plano" },
];

describe("Modal", () => {
  it("stays closed until the trigger opens it, then names and describes the dialog", async () => {
    render(DialogHarness, { props: { description: "Não dá para desfazer." } });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    const opener = screen.getByRole("button", { name: "Abrir" });
    opener.focus();
    await fireEvent.click(opener);
    await flushPromises();
    const dialog = screen.getByRole("dialog", { name: "Excluir" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAccessibleDescription("Não dá para desfazer.");
    expect(screen.getByRole("heading", { name: "Excluir" })).toBeInTheDocument();
    expect(dialog).toHaveFocus();
    expect(document.body.style.overflow).toBe("hidden");
  });

  it("cycles focus with Tab and Shift+Tab", async () => {
    render(DialogHarness, { props: { description: "Não dá para desfazer." } });
    await fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    await flushPromises();
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveFocus();
    await fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(screen.getByRole("button", { name: "Fechar" })).toHaveFocus();
    await fireEvent.keyDown(document, { key: "Tab" });
    expect(screen.getByRole("button", { name: "Cancelar" })).toHaveFocus();
    await fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(screen.getByRole("button", { name: "Fechar" })).toHaveFocus();
  });

  it("closes from Escape, the close button and the backdrop, and restores focus", async () => {
    render(DialogHarness, { props: { description: "Não dá para desfazer." } });
    const opener = screen.getByRole("button", { name: "Abrir" });
    opener.focus();
    await fireEvent.click(opener);
    await flushPromises();
    await fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
    expect(document.body.style.overflow).toBe("");

    await fireEvent.click(opener);
    await flushPromises();
    await fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();

    await fireEvent.click(opener);
    await flushPromises();
    const dialog = screen.getByRole("dialog");
    await fireEvent.click(dialog.parentElement!.firstElementChild!);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it("omits the description when the dialog has none", async () => {
    render(DialogHarness);
    await fireEvent.click(screen.getByRole("button", { name: "Abrir" }));
    await flushPromises();
    expect(screen.getByRole("dialog")).not.toHaveAttribute("aria-describedby");
  });

  it("lets Escape close the menu before the dialog", async () => {
    render(MenuInDialog);
    await flushPromises();
    await fireEvent.click(screen.getByRole("button", { name: "Ações" }));
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await fireEvent.keyDown(screen.getByRole("menu"), { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Excluir" })).toBeInTheDocument();
    await fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("Tabs", () => {
  it("connects the selected tab to its panel and skips a disabled tab", async () => {
    const view = render(ObTabs, { props: { items: tabItems } });
    const current = screen.getByRole("tab", { name: "Conta" });
    const panel = screen.getByRole("tabpanel");
    expect(current).toHaveAttribute("aria-selected", "true");
    expect(current).toHaveAttribute("tabindex", "0");
    expect(panel).toHaveAttribute("aria-labelledby", current.id);
    expect(current).toHaveAttribute("aria-controls", panel.id);
    expect(panel).toHaveTextContent("Painel da conta");
    expect(screen.getByRole("tab", { name: "Equipe" })).toBeDisabled();
    expect(screen.getByRole("tab", { name: "Plano" })).toHaveAttribute("tabindex", "-1");

    screen.getByRole("tab", { name: "Equipe" }).click();
    expect(view.emitted()["update:modelValue"]).toBeUndefined();
    await fireEvent.click(screen.getByRole("tab", { name: "Plano" }));
    expect(payload(view.emitted(), "update:modelValue")).toEqual(["plano"]);
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel do plano");
  });

  it("moves with the arrows, Home and End, wrapping past the disabled tab", async () => {
    render(ObTabs, { props: { items: tabItems } });
    const list = screen.getByRole("tablist");
    expect(list).toHaveAttribute("aria-orientation", "horizontal");
    await fireEvent.keyDown(list, { key: "ArrowRight" });
    expect(selectedTab()).toHaveAccessibleName("Plano");
    expect(selectedTab()).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel do plano");
    await fireEvent.keyDown(list, { key: "ArrowLeft" });
    expect(selectedTab()).toHaveAccessibleName("Conta");
    await fireEvent.keyDown(list, { key: "End" });
    expect(selectedTab()).toHaveAccessibleName("Plano");
    await fireEvent.keyDown(list, { key: "Home" });
    expect(selectedTab()).toHaveAccessibleName("Conta");
    await fireEvent.keyDown(list, { key: "ArrowLeft" });
    expect(selectedTab()).toHaveAccessibleName("Plano");
    await fireEvent.keyDown(list, { key: "ArrowDown" });
    expect(selectedTab()).toHaveAccessibleName("Conta");
  });

  it("honours a controlled value", () => {
    render(ObTabs, { props: { items: tabItems, modelValue: "plano" } });
    expect(screen.getByRole("tab", { name: "Plano" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel do plano");
  });
});

describe("Tooltip", () => {
  it("shows on focus or hover, hides on blur or Escape, and places the bubble", async () => {
    render(ObTooltip, { props: { content: "Copiado", placement: "bottom" }, slots: { default: "<span>Ajuda</span>" } });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    const trigger = screen.getByText("Ajuda").parentElement as HTMLElement;
    await fireEvent.focus(trigger);
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("Copiado");
    expect(tip.className).toContain(tooltipStyles.placement.bottom);
    expect(trigger).toHaveAttribute("aria-describedby", tip.id);
    await fireEvent.keyDown(trigger, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    await fireEvent.focus(trigger);
    await fireEvent.blur(trigger);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    await fireEvent.mouseEnter(trigger.parentElement as HTMLElement);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    await fireEvent.mouseLeave(trigger.parentElement as HTMLElement);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});

describe("DropdownMenu", () => {
  it("skips disabled items with the arrows and returns focus on Escape", async () => {
    render(ObDropdownMenu, { props: { label: "Ações", items: actionItems } });
    const trigger = screen.getByRole("button", { name: "Ações" });
    expect(trigger).toHaveAttribute("aria-haspopup", "menu");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await fireEvent.click(trigger);
    await flushPromises();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const menu = screen.getByRole("menu", { name: "Ações" });
    expect(screen.getByRole("menuitem", { name: "Editar" })).toHaveFocus();
    expect(screen.getByRole("menuitem", { name: "Arquivar" })).toBeDisabled();
    expect(screen.getByRole("menuitem", { name: "Excluir" }).className).toContain(menuStyles.itemDanger);
    await fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Duplicar" })).toHaveFocus();
    await fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(screen.getByRole("menuitem", { name: "Excluir" })).toHaveFocus();
    await fireEvent.keyDown(menu, { key: "ArrowUp" });
    expect(screen.getByRole("menuitem", { name: "Duplicar" })).toHaveFocus();
    await fireEvent.keyDown(menu, { key: "End" });
    expect(screen.getByRole("menuitem", { name: "Excluir" })).toHaveFocus();
    await fireEvent.keyDown(menu, { key: "Home" });
    expect(screen.getByRole("menuitem", { name: "Editar" })).toHaveFocus();
    await fireEvent.keyDown(menu, { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("selects an enabled item, ignores a disabled one and closes on an outside click", async () => {
    const view = render(ObDropdownMenu, { props: { label: "Ações", items: actionItems } });
    const trigger = screen.getByRole("button", { name: "Ações" });
    await fireEvent.click(trigger);
    screen.getByRole("menuitem", { name: "Arquivar" }).click();
    expect(view.emitted().select).toBeUndefined();
    expect(screen.getByRole("menu")).toBeInTheDocument();
    await fireEvent.click(screen.getByRole("menuitem", { name: "Excluir" }));
    const selected = (view.emitted().select as MenuItem[][])[0]?.[0];
    expect(selected).toMatchObject({ id: "delete", danger: true });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    await fireEvent.click(trigger);
    await fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});

function selectedTab() {
  return screen.getByRole("tab", { selected: true });
}

function payload(events: Record<string, unknown[]>, name: string) {
  const calls = events[name] as unknown[][] | undefined;
  return calls?.[0];
}

const DialogHarness = defineComponent({
  components: { ObModal },
  props: { description: { type: String, default: "" } },
  setup() {
    const open = ref(false);
    return { open };
  },
  template: `
    <div>
      <button type="button" @click="open = true">Abrir</button>
      <ObModal v-model:open="open" title="Excluir" :description="description || undefined">
        <button type="button">Cancelar</button>
        <template #footer><button type="button">Confirmar</button></template>
      </ObModal>
    </div>
  `,
});

const MenuInDialog = defineComponent({
  components: { ObModal, ObDropdownMenu },
  setup() {
    const open = ref(true);
    return { open, actionItems };
  },
  template: `
    <ObModal v-model:open="open" title="Excluir" description="Não dá para desfazer.">
      <ObDropdownMenu label="Ações" :items="actionItems" />
    </ObModal>
  `,
});
