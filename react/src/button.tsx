import { buttonClasses, type ButtonSize, type ButtonVariant, type IconName } from "@orbe/tokens";
import type { ButtonHTMLAttributes, Ref } from "react";
import { Icon } from "./icon";

type ButtonProps = {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: IconName;
  iconPosition?: "start" | "end";
  ref?: Ref<HTMLButtonElement>;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">;

export function Button({
  label,
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  iconPosition = "start",
  className,
  disabled,
  type = "button",
  ref,
  ...rest
}: ButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const iconClass = size === "lg" ? "h-5 w-5 shrink-0" : "h-4 w-4 shrink-0";

  return (
    <button
      ref={ref}
      type={type}
      className={buttonClasses({ variant, size, className })}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <Icon name="spinner" className={iconClass} /> : null}
      {!loading && icon && iconPosition === "start" ? <Icon name={icon} className={iconClass} /> : null}
      {label}
      {!loading && icon && iconPosition === "end" ? <Icon name={icon} className={iconClass} /> : null}
    </button>
  );
}
