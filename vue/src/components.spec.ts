import { actionItems, planChoices, projectColumns, themeChoices } from "@orbe/tokens";
import { enableAutoUnmount, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";

enableAutoUnmount(afterEach);
import ObAlert from "./components/ObAlert.vue";
import ObAvatar from "./components/ObAvatar.vue";
import ObBadge from "./components/ObBadge.vue";
import ObButton from "./components/ObButton.vue";
import ObCard from "./components/ObCard.vue";
import ObCheckbox from "./components/ObCheckbox.vue";
import ObDataTable from "./components/ObDataTable.vue";
import ObDropdownMenu from "./components/ObDropdownMenu.vue";
import ObInput from "./components/ObInput.vue";
import ObModal from "./components/ObModal.vue";
import ObRadioGroup from "./components/ObRadioGroup.vue";
import ObSelect from "./components/ObSelect.vue";
import ObSkeleton from "./components/ObSkeleton.vue";
import ObSpinner from "./components/ObSpinner.vue";
import ObSwitch from "./components/ObSwitch.vue";
import ObTabs from "./components/ObTabs.vue";
import ObTextarea from "./components/ObTextarea.vue";
import ObToaster from "./components/ObToaster.vue";
import ObTooltip from "./components/ObTooltip.vue";
import { toasts, useToast } from "./components/toast";

describe("Vue components", () => {
  it("disables the button and exposes a busy state while loading", async () => {
    const wrapper = mount(ObButton, { props: { label: "Salvar", loading: true, icon: "check" } });
    const button = wrapper.get("button");
    expect(button.attributes("disabled")).toBeDefined();
    expect(button.attributes("aria-busy")).toBe("true");
    expect(button.classes()).toContain("bg-primary");
    await button.trigger("click");
    expect(wrapper.emitted("click")).toBeUndefined();
  });

  it("links the input error and emits the value", async () => {
    const wrapper = mount(ObInput, { props: { label: "E-mail", error: "Inclua um domínio.", hint: "Opcional" } });
    const field = wrapper.get("input");
    expect(field.attributes("aria-invalid")).toBe("true");
    expect(field.attributes("aria-describedby")).toBeTruthy();
    expect(wrapper.text()).toContain("Inclua um domínio.");
    await field.setValue("ana@orbe.dev");
    expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["ana@orbe.dev"]);
  });

  it("updates textarea and select", async () => {
    const text = mount(ObTextarea, { props: { label: "Resumo" } });
    await text.get("textarea").setValue("Notas");
    expect(text.emitted("update:modelValue")?.[0]).toEqual(["Notas"]);
    const select = mount(ObSelect, { props: { label: "Plano", options: planChoices } });
    await select.get("select").setValue("norte");
    expect(select.emitted("update:modelValue")?.[0]).toEqual(["norte"]);
  });

  it("toggles checkbox, radio and switch", async () => {
    const checkbox = mount(ObCheckbox, { props: { label: "Aceito" } });
    await checkbox.get("input").setValue(true);
    expect(checkbox.emitted("update:modelValue")?.[0]).toEqual([true]);
    const radio = mount(ObRadioGroup, { props: { label: "Tema", name: "tema", options: themeChoices } });
    await radio.get('input[value="dark"]').setValue(true);
    expect(radio.emitted("update:modelValue")?.[0]).toEqual(["dark"]);
    const toggle = mount(ObSwitch, { props: { label: "Notificações" } });
    expect(toggle.get("input").attributes("role")).toBe("switch");
    await toggle.get("input").setValue(true);
    expect(toggle.emitted("update:modelValue")?.[0]).toEqual([true]);
  });

  it("renders badge, card, avatar, spinner and skeleton", () => {
    const wrapper = mount(ObCard, {
      slots: {
        title: "Plano",
        default: '<span id="body"></span>',
      },
      global: { stubs: {} },
    });
    expect(wrapper.text()).toContain("Plano");
    const badge = mount(ObBadge, { props: { label: "Ativo", variant: "success" } });
    expect(badge.classes().join(" ")).toContain("text-success");
    const avatar = mount(ObAvatar, { props: { alt: "Orbe Design" } });
    expect(avatar.attributes("aria-label")).toBe("Orbe Design");
    expect(avatar.text()).toContain("OD");
    const spinner = mount(ObSpinner, { props: { label: "Sincronizando" } });
    expect(spinner.attributes("role")).toBe("status");
    expect(spinner.text()).toContain("Sincronizando");
    const skeleton = mount(ObSkeleton);
    expect(skeleton.attributes("aria-hidden")).toBe("true");
  });

  it("dismisses an alert and pushes a toast", async () => {
    toasts.value = [];
    const alert = mount(ObAlert, { props: { title: "Falhou", variant: "danger", dismissible: true }, slots: { default: "Tente de novo." } });
    expect(alert.attributes("role")).toBe("alert");
    await alert.get('[aria-label="Fechar alerta"]').trigger("click");
    expect(alert.emitted("dismiss")).toHaveLength(1);
    const { push } = useToast();
    push({ title: "Enviado", description: "Ok", variant: "success" });
    const toaster = mount(ObToaster);
    expect(toaster.text()).toContain("Enviado");
    toasts.value = [];
  });

  it("traps focus in the dialog and closes with Escape", async () => {
    const wrapper = mount(ObModal, {
      props: { open: true, title: "Excluir", description: "Não dá para desfazer." },
      slots: { default: '<button type="button">Cancelar</button>', footer: '<button type="button">Confirmar</button>' },
      attachTo: document.body,
    });
    await wrapper.vm.$nextTick();
    const dialog = wrapper.get('[role="dialog"]').element as HTMLElement;
    expect(document.activeElement).toBe(dialog);
    wrapper.get('[aria-label="Fechar"]').element.focus();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Tab" }));
    expect(document.activeElement?.textContent).toContain("Cancelar");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(wrapper.emitted("update:open")?.[0]).toEqual([false]);
    wrapper.unmount();
  });

  it("moves tabs with the arrow keys", async () => {
    const wrapper = mount(ObTabs, {
      props: {
        items: [
          { id: "a", label: "Conta", content: "Painel A" },
          { id: "b", label: "Equipe", content: "Painel B" },
        ],
      },
    });
    await wrapper.get('[role="tablist"]').trigger("keydown", { key: "ArrowRight" });
    const tab = wrapper.get('[role="tab"][aria-selected="true"]');
    expect(tab.text()).toContain("Equipe");
    expect(wrapper.text()).toContain("Painel B");
  });

  it("shows a tooltip and chooses a menu item", async () => {
    const tip = mount(ObTooltip, { props: { content: "Copiado" }, slots: { default: "<span>Ajuda</span>" } });
    await tip.get("[tabindex='0']").trigger("focus");
    expect(tip.get('[role="tooltip"]').text()).toBe("Copiado");
    const menu = mount(ObDropdownMenu, { props: { label: "Ações", items: actionItems }, attachTo: document.body });
    await menu.get("button").trigger("click");
    expect(menu.find('[role="menu"]').exists()).toBe(true);
    await menu.get('[role="menuitem"]:last-child').trigger("click");
    expect(menu.emitted("select")?.[0]?.[0]).toMatchObject({ id: "delete" });
    menu.unmount();
  });

  it("sorts and paginates the table", async () => {
    const wrapper = mount(ObDataTable, {
      props: {
        columns: projectColumns,
        rows: [
          { name: "Gale", area: "Editorial", status: "Ativo", progress: 33 },
          { name: "Atlas", area: "Pesquisa", status: "Ativo", progress: 82 },
        ],
        caption: "Projetos",
        pageSize: 1,
      },
    });
    expect(wrapper.text()).toContain("Gale");
    await wrapper.get("thead button").trigger("click");
    const cells = wrapper.findAll("tbody td");
    expect(cells[0]?.text()).toBe("Atlas");
    await wrapper.get('[aria-label="Próxima página"]').trigger("click");
    expect(wrapper.findAll("tbody td")[0]?.text()).toBe("Gale");
  });
});
