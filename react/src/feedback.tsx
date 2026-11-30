import { alert, alertClasses, toast, uniqueId, type FeedbackVariant, type IconName } from "@orbe/tokens";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { Icon } from "./icon";

const alertIcon: Record<FeedbackVariant, IconName> = {
  info: "info",
  success: "success",
  warning: "alert",
  danger: "alert",
};

export function Alert({
  title,
  children,
  variant = "info",
  dismissible = false,
  onDismiss,
}: {
  title: string;
  children?: ReactNode;
  variant?: FeedbackVariant;
  dismissible?: boolean;
  onDismiss?: () => void;
}) {
  const role = variant === "danger" || variant === "warning" ? "alert" : "status";
  return (
    <div role={role} className={alertClasses(variant)}>
      <Icon name={alertIcon[variant]} className={alert.icon[variant]} />
      <div className="min-w-0 flex-1">
        <p className={alert.title}>{title}</p>
        {children ? <div className={alert.body}>{children}</div> : null}
      </div>
      {dismissible ? (
        <button type="button" className={alert.dismiss} aria-label="Fechar alerta" onClick={onDismiss}>
          <Icon name="close" />
        </button>
      ) : null}
    </div>
  );
}

export interface ToastInput {
  title: string;
  description?: string;
  variant?: FeedbackVariant;
}

interface ToastRecord extends ToastInput {
  id: string;
}

const ToastContext = createContext<{ push: (toast: ToastInput) => void } | null>(null);

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast precisa estar dentro de ToastProvider");
  return context;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const api = useMemo(
    () => ({
      push(input: ToastInput) {
        const id = uniqueId("toast");
        setToasts((current) => [...current, { ...input, id }]);
      },
    }),
    [],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className={toast.viewport} aria-label="Notificações">
        {toasts.map((item) => (
          <div key={item.id} className={toast.item}>
            <Alert
              title={item.title}
              variant={item.variant ?? "info"}
              dismissible
              onDismiss={() => setToasts((current) => current.filter((entry) => entry.id !== item.id))}
            >
              {item.description}
            </Alert>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
