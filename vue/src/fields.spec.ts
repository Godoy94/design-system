import { planChoices, themeChoices } from "@orbe/tokens";
import { fireEvent, render, screen } from "@testing-library/vue";
import { defineComponent, ref } from "vue";
import { describe, expect, it } from "vitest";
import ObButton from "./components/ObButton.vue";
import ObCheckbox from "./components/ObCheckbox.vue";
import ObInput from "./components/ObInput.vue";
import ObRadioGroup from "./components/ObRadioGroup.vue";
import ObSelect from "./components/ObSelect.vue";
import ObSwitch from "./components/ObSwitch.vue";
import ObTextarea from "./components/ObTextarea.vue";

describe("Input", () => {
  it("links the label, the required mark, the error and the hint", () => {
    render(ObInput, {
      props: {
        id: "email",
        label: "E-mail",
        required: true,
        error: "Inclua um domínio.",
        hint: "Opcional",
        placeholder: "ana@orbe.dev",
        name: "email",
        type: "email",
      },
    });
    const field = screen.getByLabelText(/E-mail/);
    expect(field).toHaveAttribute("id", "email");
    expect(field).toBeRequired();
    expect(field).toHaveAttribute("type", "email");
    expect(field).toHaveAttribute("name", "email");
    expect(field).toHaveAttribute("placeholder", "ana@orbe.dev");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("Inclua um domínio. Opcional");
    expect(field.parentElement?.querySelector("[aria-hidden='true']")).toHaveTextContent("*");
    expect(screen.getByRole("alert")).toHaveTextContent("Inclua um domínio.");
  });

  it("reports native email validity and emits the typed value", async () => {
    const view = render(ObInput, { props: { label: "E-mail", type: "email", required: true, modelValue: "" } });
    const field = () => screen.getByLabelText(/E-mail/) as HTMLInputElement;
    expect(field().validity.valueMissing).toBe(true);
    expect(field().checkValidity()).toBe(false);
    await view.rerender({ modelValue: "ana" });
    expect(field().validity.typeMismatch).toBe(true);
    await fireEvent.update(field(), "ana@orbe.dev");
    expect(payload(view.emitted(), "update:modelValue")).toEqual(["ana@orbe.dev"]);
    await view.rerender({ modelValue: "ana@orbe.dev" });
    expect(field().checkValidity()).toBe(true);
    expect(field()).not.toHaveAttribute("aria-invalid");
  });

  it("shows the value the parent passes back", async () => {
    const view = render(ObInput, { props: { label: "E-mail", modelValue: "ana@" } });
    await fireEvent.update(screen.getByLabelText("E-mail"), "ana@orbe.dev");
    expect(payload(view.emitted(), "update:modelValue")).toEqual(["ana@orbe.dev"]);
    await view.rerender({ modelValue: "ana@estudio.dev" });
    expect(screen.getByLabelText("E-mail")).toHaveValue("ana@estudio.dev");
  });

  it("cannot be focused while disabled", () => {
    render(ObInput, { props: { label: "E-mail", disabled: true } });
    const field = screen.getByLabelText("E-mail");
    expect(field).toBeDisabled();
    field.focus();
    expect(field).not.toHaveFocus();
  });
});

describe("Textarea", () => {
  it("exposes rows, a required state and the error", async () => {
    const view = render(ObTextarea, { props: { label: "Resumo", rows: 6, required: true, error: "Escreva um resumo.", modelValue: "" } });
    const field = screen.getByLabelText(/Resumo/) as HTMLTextAreaElement;
    expect(field).toHaveAttribute("rows", "6");
    expect(field).toBeRequired();
    expect(field.validity.valueMissing).toBe(true);
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Escreva um resumo.");
    await fireEvent.update(field, "Notas");
    expect(payload(view.emitted(), "update:modelValue")).toEqual(["Notas"]);
  });

  it("is not focusable while disabled", () => {
    render(ObTextarea, { props: { label: "Resumo", disabled: true } });
    const field = screen.getByLabelText("Resumo");
    expect(field).toBeDisabled();
    field.focus();
    expect(field).not.toHaveFocus();
  });
});

describe("Select", () => {
  it("blocks the empty choice when required and disables an option", async () => {
    const view = render(ObSelect, { props: { label: "Plano", options: planChoices, required: true, hint: "O Sul esgotou.", modelValue: "" } });
    const field = screen.getByLabelText(/Plano/) as HTMLSelectElement;
    expect(field).toBeRequired();
    expect(field.validity.valueMissing).toBe(true);
    expect(screen.getByRole("option", { name: "Selecione" })).toBeDisabled();
    expect(screen.getByRole("option", { name: /Sul/ })).toBeDisabled();
    expect(field).toHaveAccessibleDescription("O Sul esgotou.");
    await fireEvent.update(field, "norte");
    expect(payload(view.emitted(), "update:modelValue")).toEqual(["norte"]);
  });

  it("allows the placeholder when the field is optional", () => {
    render(ObSelect, { props: { label: "Plano", options: planChoices, placeholder: "Escolha" } });
    expect(screen.getByRole("option", { name: "Escolha" })).toBeEnabled();
  });

  it("is not focusable while disabled", () => {
    render(ObSelect, { props: { label: "Plano", options: planChoices, disabled: true, error: "Indisponível." } });
    const field = screen.getByLabelText("Plano");
    expect(field).toBeDisabled();
    expect(field).toHaveAttribute("aria-invalid", "true");
    field.focus();
    expect(field).not.toHaveFocus();
  });
});

describe("Checkbox", () => {
  it("toggles from the label and describes the choice", () => {
    const view = render(ObCheckbox, { props: { label: "Aceito", description: "Os termos do arquivo", modelValue: false } });
    const box = screen.getByRole("checkbox", { name: /Aceito/ });
    expect(box).not.toBeChecked();
    expect(document.getElementById(box.getAttribute("aria-describedby") ?? "")).toHaveTextContent("Os termos do arquivo");
    screen.getByText("Aceito").closest("label")?.click();
    expect(payload(view.emitted(), "update:modelValue")).toEqual([true]);
  });

  it("exposes the mixed state until the box is checked", async () => {
    const view = render(ObCheckbox, { props: { label: "Todos", indeterminate: true, modelValue: false } });
    const box = screen.getByRole("checkbox", { name: "Todos" }) as HTMLInputElement;
    expect(box).toHaveAttribute("aria-checked", "mixed");
    expect(box.indeterminate).toBe(true);
    await view.rerender({ modelValue: true, indeterminate: true });
    expect(box).toHaveAttribute("aria-checked", "true");
    expect(box.indeterminate).toBe(false);
  });

  it("is not focusable while disabled", () => {
    const { emitted } = render(ObCheckbox, { props: { label: "Aceito", disabled: true } });
    const box = screen.getByRole("checkbox", { name: "Aceito" });
    expect(box).toBeDisabled();
    box.focus();
    expect(box).not.toHaveFocus();
    box.click();
    expect(emitted()["update:modelValue"]).toBeUndefined();
  });
});

describe("RadioGroup", () => {
  it("names the group from the legend and ignores a disabled option", () => {
    const view = render(ObRadioGroup, {
      props: {
        label: "Tema",
        name: "tema",
        modelValue: "",
        options: [
          { value: "light", label: "Claro" },
          { value: "dark", label: "Escuro", disabled: true },
        ],
      },
    });
    expect(screen.getByRole("group", { name: "Tema" })).toBeEnabled();
    expect(screen.getByRole("radio", { name: "Claro" })).toHaveAttribute("name", "tema");
    screen.getByRole("radio", { name: "Escuro" }).click();
    expect(view.emitted()["update:modelValue"]).toBeUndefined();
    screen.getByRole("radio", { name: "Claro" }).click();
    expect(payload(view.emitted(), "update:modelValue")).toEqual(["light"]);
  });

  it("disables every option when the group is disabled and shows an error", () => {
    render(ObRadioGroup, { props: { label: "Tema", options: themeChoices, disabled: true, error: "Escolha um tema." } });
    expect(screen.getByRole("group", { name: "Tema" })).toBeDisabled();
    expect(screen.getByRole("radio", { name: "Claro" })).toBeDisabled();
    expect(screen.getByRole("alert")).toHaveTextContent("Escolha um tema.");
  });
});

describe("Switch", () => {
  it("is a focusable switch and toggles from the label", async () => {
    const view = render(ObSwitch, { props: { label: "Notificações", description: "E-mail e painel", modelValue: false } });
    const toggle = screen.getByRole("switch", { name: /Notificações/ });
    expect(toggle).toHaveAttribute("aria-checked", "false");
    expect(document.getElementById(toggle.getAttribute("aria-describedby") ?? "")).toHaveTextContent("E-mail e painel");
    toggle.focus();
    expect(toggle).toHaveFocus();
    screen.getByText("Notificações").closest("label")?.click();
    expect(payload(view.emitted(), "update:modelValue")).toEqual([true]);
    await view.rerender({ modelValue: true });
    expect(screen.getByRole("switch", { name: /Notificações/ })).toBeChecked();
  });

  it("is not focusable while disabled", () => {
    render(ObSwitch, { props: { label: "Notificações", disabled: true, modelValue: true } });
    const toggle = screen.getByRole("switch", { name: "Notificações" });
    expect(toggle).toBeDisabled();
    expect(toggle).toBeChecked();
    toggle.focus();
    expect(toggle).not.toHaveFocus();
  });
});

describe("form validation", () => {
  it("blocks an empty form, rejects a broken email and accepts a valid one", async () => {
    render(SignupForm);
    await fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    expect(screen.getByLabelText(/Nome/)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText(/E-mail/)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Informe o nome.")).toBeInTheDocument();
    expect(screen.getByText("Informe o e-mail.")).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    await fireEvent.update(screen.getByLabelText(/Nome/), "   ");
    await fireEvent.update(screen.getByLabelText(/E-mail/), "ana");
    await fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    expect(screen.getByText("Informe o nome.")).toBeInTheDocument();
    expect(screen.getByText("Inclua um domínio válido.")).toBeInTheDocument();

    await fireEvent.update(screen.getByLabelText(/Nome/), "Ana");
    await fireEvent.update(screen.getByLabelText(/E-mail/), "ana@orbe.dev");
    await fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByLabelText(/E-mail/)).not.toHaveAttribute("aria-invalid");
    expect(screen.getByRole("status")).toHaveTextContent("Conta criada");
    expect(screen.getByRole("button", { name: "Criar conta" })).toHaveAttribute("type", "submit");
  });
});

function payload(events: Record<string, unknown[]>, name: string) {
  const calls = events[name] as unknown[][] | undefined;
  return calls?.[0];
}

function emailError(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "Informe o e-mail.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "Inclua um domínio válido.";
  return "";
}

const SignupForm = defineComponent({
  components: { ObInput, ObButton },
  setup() {
    const name = ref("");
    const email = ref("");
    const nameError = ref("");
    const emailErrorMessage = ref("");
    const sent = ref(false);
    function submit(event: Event) {
      event.preventDefault();
      const nextName = name.value.trim() ? "" : "Informe o nome.";
      const nextEmail = emailError(email.value);
      nameError.value = nextName;
      emailErrorMessage.value = nextEmail;
      sent.value = !nextName && !nextEmail;
    }
    return { name, email, nameError, emailErrorMessage, sent, submit };
  },
  template: `
    <form novalidate @submit="submit">
      <ObInput v-model="name" label="Nome" required :error="nameError" />
      <ObInput v-model="email" label="E-mail" type="email" required :error="emailErrorMessage" />
      <ObButton type="submit" label="Criar conta" />
      <p v-if="sent" role="status">Conta criada</p>
    </form>
  `,
});
