import { planChoices, themeChoices } from "@orbe/tokens";
import { fireEvent, render, screen } from "@testing-library/react";
import { useState, type FormEvent } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";
import { Checkbox, Input, RadioGroup, Select, Switch, Textarea } from "./fields";

describe("Input", () => {
  it("links the label, the required mark, the error and the hint", () => {
    render(<Input id="email" label="E-mail" required error="Inclua um domínio." hint="Opcional" placeholder="ana@orbe.dev" name="email" autoComplete="email" type="email" />);
    const field = screen.getByLabelText(/E-mail/);
    expect(field).toHaveAttribute("id", "email");
    expect(field).toBeRequired();
    expect(field).toHaveAttribute("type", "email");
    expect(field).toHaveAttribute("name", "email");
    expect(field).toHaveAttribute("placeholder", "ana@orbe.dev");
    expect(field).toHaveAttribute("autocomplete", "email");
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("Inclua um domínio. Opcional");
    expect(field.parentElement?.querySelector("[aria-hidden='true']")).toHaveTextContent("*");
    const describedBy = field.getAttribute("aria-describedby")?.split(" ") ?? [];
    expect(describedBy).toHaveLength(2);
    for (const id of describedBy) expect(document.getElementById(id)).toBeTruthy();
    expect(screen.getByRole("alert")).toHaveTextContent("Inclua um domínio.");
  });

  it("reports native email validity as the value changes", () => {
    render(<Input label="E-mail" type="email" required />);
    const field = screen.getByLabelText(/E-mail/) as HTMLInputElement;
    expect(field.validity.valueMissing).toBe(true);
    expect(field.checkValidity()).toBe(false);
    fireEvent.change(field, { target: { value: "ana" } });
    expect(field.validity.typeMismatch).toBe(true);
    fireEvent.change(field, { target: { value: "ana@orbe.dev" } });
    expect(field.checkValidity()).toBe(true);
    expect(field).not.toHaveAttribute("aria-invalid");
  });

  it("keeps a controlled value until the parent updates it", () => {
    const onChange = vi.fn();
    render(<Input label="E-mail" value="ana@" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText(/E-mail/), { target: { value: "ana@orbe.dev" } });
    expect(onChange).toHaveBeenCalledWith("ana@orbe.dev");
    expect(screen.getByLabelText(/E-mail/)).toHaveValue("ana@");
  });

  it("cannot be focused or edited while disabled", () => {
    const onChange = vi.fn();
    render(<Input label="E-mail" disabled onChange={onChange} />);
    const field = screen.getByLabelText(/E-mail/);
    expect(field).toBeDisabled();
    field.focus();
    expect(field).not.toHaveFocus();
    field.dispatchEvent(new Event("input", { bubbles: true }));
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("Textarea", () => {
  it("exposes rows, a required state and the error", () => {
    const onChange = vi.fn();
    render(<Textarea label="Resumo" rows={6} required error="Escreva um resumo." onChange={onChange} />);
    const field = screen.getByLabelText(/Resumo/) as HTMLTextAreaElement;
    expect(field).toHaveAttribute("rows", "6");
    expect(field).toBeRequired();
    expect(field.validity.valueMissing).toBe(true);
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Escreva um resumo.");
    fireEvent.change(field, { target: { value: "Notas" } });
    expect(onChange).toHaveBeenCalledWith("Notas");
    expect(field.checkValidity()).toBe(true);
  });

  it("is not focusable while disabled", () => {
    render(<Textarea label="Resumo" disabled />);
    const field = screen.getByLabelText(/Resumo/);
    expect(field).toBeDisabled();
    field.focus();
    expect(field).not.toHaveFocus();
  });
});

describe("Select", () => {
  it("blocks the empty choice when required and disables an option", () => {
    const onChange = vi.fn();
    render(<Select label="Plano" options={planChoices} required hint="O Sul esgotou." onChange={onChange} />);
    const field = screen.getByLabelText(/Plano/) as HTMLSelectElement;
    expect(field).toBeRequired();
    expect(field.validity.valueMissing).toBe(true);
    expect(screen.getByRole("option", { name: "Selecione" })).toBeDisabled();
    expect(screen.getByRole("option", { name: /Sul/ })).toBeDisabled();
    expect(field).toHaveAccessibleDescription("O Sul esgotou.");
    fireEvent.change(field, { target: { value: "norte" } });
    expect(onChange).toHaveBeenCalledWith("norte");
    expect(field.checkValidity()).toBe(true);
  });

  it("allows the placeholder when the field is optional", () => {
    render(<Select label="Plano" options={planChoices} placeholder="Escolha" />);
    expect(screen.getByRole("option", { name: "Escolha" })).toBeEnabled();
  });

  it("is not focusable while disabled", () => {
    render(<Select label="Plano" options={planChoices} disabled error="Indisponível." />);
    const field = screen.getByLabelText(/Plano/);
    expect(field).toBeDisabled();
    expect(field).toHaveAttribute("aria-invalid", "true");
    field.focus();
    expect(field).not.toHaveFocus();
  });
});

describe("Checkbox", () => {
  it("toggles from the label and describes the choice", () => {
    const onChange = vi.fn();
    render(<Checkbox label="Aceito" description="Os termos do arquivo" onChange={onChange} />);
    const box = screen.getByRole("checkbox", { name: /Aceito/ });
    expect(box).not.toBeChecked();
    expect(document.getElementById(box.getAttribute("aria-describedby") ?? "")).toHaveTextContent("Os termos do arquivo");
    fireEvent.click(screen.getByText("Aceito"));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(box).toBeChecked();
  });

  it("exposes the mixed state until the box is checked", () => {
    const { rerender } = render(<Checkbox label="Todos" indeterminate />);
    const box = screen.getByRole("checkbox", { name: "Todos" }) as HTMLInputElement;
    expect(box).toHaveAttribute("aria-checked", "mixed");
    expect(box.indeterminate).toBe(true);
    rerender(<Checkbox label="Todos" indeterminate checked />);
    expect(box).toHaveAttribute("aria-checked", "true");
    expect(box.indeterminate).toBe(false);
  });

  it("is not focusable while disabled", () => {
    const onChange = vi.fn();
    render(<Checkbox label="Aceito" disabled onChange={onChange} />);
    const box = screen.getByRole("checkbox", { name: "Aceito" });
    expect(box).toBeDisabled();
    box.focus();
    expect(box).not.toHaveFocus();
    box.click();
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("RadioGroup", () => {
  it("names the group from the legend and ignores a disabled option", () => {
    const onChange = vi.fn();
    render(
      <RadioGroup
        label="Tema"
        name="tema"
        options={[
          { value: "light", label: "Claro" },
          { value: "dark", label: "Escuro", disabled: true },
        ]}
        onChange={onChange}
      />,
    );
    expect(screen.getByRole("group", { name: "Tema" })).toBeEnabled();
    expect(screen.getByRole("radio", { name: "Claro" })).toHaveAttribute("name", "tema");
    screen.getByRole("radio", { name: "Escuro" }).click();
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("radio", { name: "Claro" }));
    expect(onChange).toHaveBeenCalledWith("light");
    expect(screen.getByRole("radio", { name: "Claro" })).toBeChecked();
  });

  it("disables every option when the group is disabled and shows an error", () => {
    render(<RadioGroup label="Tema" options={themeChoices} disabled error="Escolha um tema." />);
    expect(screen.getByRole("group", { name: "Tema" })).toBeDisabled();
    expect(screen.getByRole("radio", { name: "Claro" })).toBeDisabled();
    expect(screen.getByRole("radio", { name: "Escuro" })).toBeDisabled();
    expect(screen.getByRole("alert")).toHaveTextContent("Escolha um tema.");
  });
});

describe("Switch", () => {
  it("is a focusable switch and toggles from the label", () => {
    const onChange = vi.fn();
    render(<Switch label="Notificações" description="E-mail e painel" onChange={onChange} />);
    const toggle = screen.getByRole("switch", { name: /Notificações/ });
    expect(toggle).toHaveAttribute("aria-checked", "false");
    expect(document.getElementById(toggle.getAttribute("aria-describedby") ?? "")).toHaveTextContent("E-mail e painel");
    toggle.focus();
    expect(toggle).toHaveFocus();
    fireEvent.click(screen.getByText("Notificações"));
    expect(onChange).toHaveBeenCalledWith(true);
    expect(toggle).toBeChecked();
    expect(toggle).toHaveAttribute("aria-checked", "true");
  });

  it("is not focusable while disabled", () => {
    render(<Switch label="Notificações" disabled defaultChecked />);
    const toggle = screen.getByRole("switch", { name: "Notificações" });
    expect(toggle).toBeDisabled();
    expect(toggle).toBeChecked();
    toggle.focus();
    expect(toggle).not.toHaveFocus();
  });
});

describe("form validation", () => {
  it("blocks an empty form, rejects a broken email and accepts a valid one", () => {
    render(<SignupForm />);
    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    expect(screen.getByLabelText(/Nome/)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText(/E-mail/)).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByText("Informe o nome.")).toBeInTheDocument();
    expect(screen.getByText("Informe o e-mail.")).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Nome/), { target: { value: "  " } });
    fireEvent.change(screen.getByLabelText(/E-mail/), { target: { value: "ana" } });
    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    expect(screen.getByText("Informe o nome.")).toBeInTheDocument();
    expect(screen.getByText("Inclua um domínio válido.")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Nome/), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText(/E-mail/), { target: { value: "ana@orbe.dev" } });
    fireEvent.click(screen.getByRole("button", { name: "Criar conta" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByLabelText(/E-mail/)).not.toHaveAttribute("aria-invalid");
    expect(screen.getByRole("status")).toHaveTextContent("Conta criada");
    expect(screen.getByRole("button", { name: "Criar conta" })).toHaveAttribute("type", "submit");
  });
});

function emailError(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return "Informe o e-mail.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "Inclua um domínio válido.";
  return "";
}

function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [nameError, setNameError] = useState("");
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    const nextNameError = name.trim() ? "" : "Informe o nome.";
    const nextEmailError = emailError(email);
    setNameError(nextNameError);
    setEmailErrorMessage(nextEmailError);
    setSent(!nextNameError && !nextEmailError);
  }

  return (
    <form noValidate onSubmit={submit}>
      <Input label="Nome" required value={name} onChange={setName} error={nameError} />
      <Input label="E-mail" type="email" required value={email} onChange={setEmail} error={emailErrorMessage} />
      <Button type="submit" label="Criar conta" />
      {sent ? <p role="status">Conta criada</p> : null}
    </form>
  );
}
