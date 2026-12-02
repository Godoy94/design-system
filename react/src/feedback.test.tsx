import { alert as alertStyles } from "@orbe/tokens";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Alert, ToastProvider, useToast } from "./feedback";

const alertRoles = [
  ["info", "status", alertStyles.variant.info],
  ["success", "status", alertStyles.variant.success],
  ["warning", "alert", alertStyles.variant.warning],
  ["danger", "alert", alertStyles.variant.danger],
] as const;

describe("Alert", () => {
  it.each(alertRoles)("renders %s with role %s", (variant, role, className) => {
    render(
      <Alert title="Aviso" variant={variant}>
        Corpo
      </Alert>,
    );
    const node = screen.getByRole(role);
    expect(node).toHaveTextContent("Aviso");
    expect(node).toHaveTextContent("Corpo");
    expect(node.className).toContain(className);
    expect(screen.queryByRole("button", { name: "Fechar alerta" })).not.toBeInTheDocument();
  });

  it("calls onDismiss from the close button", () => {
    const onDismiss = vi.fn();
    render(
      <Alert title="Falhou" variant="danger" dismissible onDismiss={onDismiss}>
        Tente de novo.
      </Alert>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Fechar alerta" }));
    expect(onDismiss).toHaveBeenCalledOnce();
  });
});

describe("Toast", () => {
  it("throws when useToast is outside the provider", () => {
    function Orphan() {
      useToast();
      return null;
    }
    expect(() => render(<Orphan />)).toThrow(/ToastProvider/);
  });

  it("pushes a toast and removes only the one that was dismissed", () => {
    render(
      <ToastProvider>
        <Pusher />
      </ToastProvider>,
    );
    expect(document.querySelector('[aria-label="Notificações"]')).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Avisar" }));
    fireEvent.click(screen.getByRole("button", { name: "Alertar" }));
    expect(screen.getByRole("status")).toHaveTextContent("Enviado");
    expect(screen.getByRole("status")).toHaveTextContent("Ok");
    const danger = screen.getByRole("alert");
    expect(danger).toHaveTextContent("Falhou");
    fireEvent.click(within(danger).getByRole("button", { name: "Fechar alerta" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Enviado");
  });
});

function Pusher() {
  const { push } = useToast();
  return (
    <>
      <button type="button" onClick={() => push({ title: "Enviado", description: "Ok", variant: "success" })}>
        Avisar
      </button>
      <button type="button" onClick={() => push({ title: "Falhou", variant: "danger" })}>
        Alertar
      </button>
    </>
  );
}
