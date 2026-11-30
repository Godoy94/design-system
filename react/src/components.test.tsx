import { actionItems, planChoices, projectColumns, themeChoices } from "@orbe/tokens";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";
import { DataTable } from "./data-table";
import { Avatar, Badge, Card, CardContent, CardTitle, Skeleton, Spinner } from "./display";
import { Alert, ToastProvider, useToast } from "./feedback";
import { Checkbox, Input, RadioGroup, Select, Switch, Textarea } from "./fields";
import { DropdownMenu, Modal, Tabs, Tooltip } from "./overlays";

describe("React components", () => {
  it("disables the button and exposes a busy state while loading", () => {
    const onClick = vi.fn();
    render(<Button label="Salvar" loading icon="check" onClick={onClick} />);
    const button = screen.getByRole("button", { name: "Salvar" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button.className).toContain("bg-primary");
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("links the input error to the field", () => {
    const onChange = vi.fn();
    render(<Input label="E-mail" error="Inclua um domínio." hint="Opcional" onChange={onChange} />);
    const field = screen.getByLabelText(/E-mail/);
    expect(field).toHaveAttribute("aria-invalid", "true");
    expect(field).toHaveAccessibleDescription("Inclua um domínio. Opcional");
    fireEvent.change(field, { target: { value: "ana@orbe.dev" } });
    expect(onChange).toHaveBeenCalledWith("ana@orbe.dev");
  });

  it("updates the textarea and select values", () => {
    const onText = vi.fn();
    const onPlan = vi.fn();
    render(
      <div>
        <Textarea label="Resumo" onChange={onText} />
        <Select label="Plano" options={planChoices} onChange={onPlan} />
      </div>,
    );
    fireEvent.change(screen.getByLabelText("Resumo"), { target: { value: "Notas" } });
    expect(onText).toHaveBeenCalledWith("Notas");
    fireEvent.change(screen.getByLabelText("Plano"), { target: { value: "norte" } });
    expect(onPlan).toHaveBeenCalledWith("norte");
  });

  it("toggles checkbox, radio and switch", () => {
    const onCheck = vi.fn();
    const onTheme = vi.fn();
    const onSwitch = vi.fn();
    render(
      <div>
        <Checkbox label="Aceito" onChange={onCheck} />
        <RadioGroup label="Tema" name="tema" options={themeChoices} onChange={onTheme} />
        <Switch label="Notificações" onChange={onSwitch} />
      </div>,
    );
    fireEvent.click(screen.getByLabelText("Aceito"));
    expect(onCheck).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByLabelText("Escuro"));
    expect(onTheme).toHaveBeenCalledWith("dark");
    const toggle = screen.getByRole("switch", { name: "Notificações" });
    expect(toggle).not.toBeChecked();
    fireEvent.click(toggle);
    expect(onSwitch).toHaveBeenCalledWith(true);
  });

  it("renders badge, card, avatar initials, spinner and skeleton", () => {
    render(
      <Card>
        <CardTitle>Plano</CardTitle>
        <CardContent>
          <Badge label="Ativo" variant="success" />
          <Avatar alt="Orbe Design" />
          <Spinner label="Sincronizando" />
          <Skeleton />
        </CardContent>
      </Card>,
    );
    expect(screen.getByText("Plano")).toBeInTheDocument();
    expect(screen.getByText("Ativo").className).toContain("text-success");
    expect(screen.getByRole("img", { name: "Orbe Design" })).toHaveTextContent("OD");
    expect(screen.getByRole("status")).toHaveTextContent("Sincronizando");
    expect(document.querySelector("[aria-hidden='true'].animate-pulse")).toBeTruthy();
  });

  it("dismisses an alert and pushes a toast", () => {
    const onDismiss = vi.fn();
    function Pusher() {
      const { push } = useToast();
      return <button type="button" onClick={() => push({ title: "Enviado", description: "Ok", variant: "success" })}>Avisar</button>;
    }
    render(
      <ToastProvider>
        <Alert title="Falhou" variant="danger" dismissible onDismiss={onDismiss}>
          Tente de novo.
        </Alert>
        <Pusher />
      </ToastProvider>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Falhou");
    fireEvent.click(screen.getByRole("button", { name: "Fechar alerta" }));
    expect(onDismiss).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Avisar" }));
    expect(screen.getByRole("status")).toHaveTextContent("Enviado");
  });

  it("traps focus in the dialog and closes with Escape", () => {
    const onOpenChange = vi.fn();
    render(
      <Modal open title="Excluir" description="Não dá para desfazer." onOpenChange={onOpenChange} footer={<button type="button">Confirmar</button>}>
        <button type="button">Cancelar</button>
      </Modal>,
    );
    const dialog = screen.getByRole("dialog", { name: "Excluir" });
    expect(dialog).toHaveFocus();
    screen.getByRole("button", { name: "Fechar" }).focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(screen.getByRole("button", { name: "Cancelar" })).toHaveFocus();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("moves tabs with the arrow keys", () => {
    render(
      <Tabs
        items={[
          { id: "a", label: "Conta", content: "Painel A" },
          { id: "b", label: "Equipe", content: "Painel B" },
        ]}
      />,
    );
    fireEvent.keyDown(screen.getByRole("tablist"), { key: "ArrowRight" });
    const tab = screen.getByRole("tab", { name: "Equipe" });
    expect(tab).toHaveAttribute("aria-selected", "true");
    expect(tab).toHaveFocus();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Painel B");
  });

  it("shows a tooltip and operates the menu from the keyboard", () => {
    const onSelect = vi.fn();
    render(
      <div>
        <Tooltip content="Copiado">
          <span>Ajuda</span>
        </Tooltip>
        <DropdownMenu label="Ações" items={actionItems} onSelect={onSelect} />
      </div>,
    );
    fireEvent.focus(screen.getByText("Ajuda").parentElement as HTMLElement);
    expect(screen.getByRole("tooltip")).toHaveTextContent("Copiado");
    fireEvent.click(screen.getByRole("button", { name: "Ações" }));
    const menu = screen.getByRole("menu");
    expect(menu).toBeInTheDocument();
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    fireEvent.click(screen.getByRole("menuitem", { name: "Excluir" }));
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "delete" }));
  });

  it("sorts and paginates the table", () => {
    const rows = [
      { name: "Gale", area: "Editorial", status: "Ativo", progress: 33 },
      { name: "Atlas", area: "Pesquisa", status: "Ativo", progress: 82 },
    ];
    render(<DataTable columns={projectColumns} rows={rows} caption="Projetos" pageSize={1} />);
    expect(screen.getByRole("cell", { name: "Gale" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Projeto/ }));
    expect(screen.getByRole("cell", { name: "Atlas" })).toBeInTheDocument();
    expect(screen.queryByRole("cell", { name: "Gale" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Próxima página" }));
    expect(screen.getByRole("cell", { name: "Gale" })).toBeInTheDocument();
  });
});
