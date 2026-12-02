import { alert as alertStyles } from "@orbe/tokens";
import { fireEvent, render, screen, within } from "@testing-library/vue";
import { nextTick } from "vue";
import { beforeEach, describe, expect, it } from "vitest";
import ObAlert from "./components/ObAlert.vue";
import ObToaster from "./components/ObToaster.vue";
import { toasts, useToast } from "./components/toast";

const alertRoles = [
  ["info", "status", alertStyles.variant.info],
  ["success", "status", alertStyles.variant.success],
  ["warning", "alert", alertStyles.variant.warning],
  ["danger", "alert", alertStyles.variant.danger],
] as const;

describe("Alert", () => {
  it.each(alertRoles)("renders %s with role %s", (variant, role, className) => {
    render(ObAlert, { props: { title: "Aviso", variant }, slots: { default: "Corpo" } });
    const node = screen.getByRole(role);
    expect(node).toHaveTextContent("Aviso");
    expect(node).toHaveTextContent("Corpo");
    expect(node.className).toContain(className);
    expect(screen.queryByRole("button", { name: "Fechar alerta" })).not.toBeInTheDocument();
  });

  it("emits dismiss from the close button", async () => {
    const { emitted } = render(ObAlert, { props: { title: "Falhou", variant: "danger", dismissible: true }, slots: { default: "Tente de novo." } });
    await fireEvent.click(screen.getByRole("button", { name: "Fechar alerta" }));
    expect(emitted().dismiss).toHaveLength(1);
  });
});

describe("Toast", () => {
  beforeEach(() => {
    toasts.value = [];
  });

  it("pushes a toast and removes only the one that was dismissed", async () => {
    render(ObToaster);
    const { push } = useToast();
    push({ title: "Enviado", description: "Ok", variant: "success" });
    push({ title: "Falhou", variant: "danger" });
    await nextTick();
    expect(document.querySelector('[aria-label="Notificações"]')).toBeTruthy();
    expect(screen.getByRole("status")).toHaveTextContent("Enviado");
    expect(screen.getByRole("status")).toHaveTextContent("Ok");
    const danger = screen.getByRole("alert");
    expect(danger).toHaveTextContent("Falhou");
    await fireEvent.click(within(danger).getByRole("button", { name: "Fechar alerta" }));
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Enviado");
  });
});
