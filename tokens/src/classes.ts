import type { AvatarSize, BadgeVariant, ButtonSize, ButtonVariant, FeedbackVariant, Placement, SkeletonVariant } from "./types";

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

export const button = {
  base: `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`,
  variant: {
    primary: "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover",
    secondary: "bg-surface-sunken text-foreground hover:bg-border",
    outline: "border border-border bg-surface-raised text-foreground shadow-sm hover:bg-surface-sunken",
    ghost: "bg-transparent text-foreground hover:bg-surface-sunken",
    danger: "bg-danger text-danger-foreground shadow-sm hover:bg-danger-hover",
  },
  size: {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-4 text-sm",
    lg: "h-12 px-5 text-base",
  },
} as const;

export function buttonClasses(options: { variant?: ButtonVariant; size?: ButtonSize; className?: string }): string {
  return cx(button.base, button.variant[options.variant ?? "primary"], button.size[options.size ?? "md"], options.className);
}

export const field = {
  wrapper: "flex w-full flex-col",
  label: "mb-1.5 text-sm font-medium text-foreground",
  required: "text-danger",
  hint: "mt-1.5 text-xs text-muted",
  error: "mt-1.5 text-xs font-medium text-danger",
  control: `h-10 w-full rounded-md border border-border bg-surface-raised px-3 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`,
  controlError: "border-danger focus-visible:ring-danger",
  textarea: "min-h-28 resize-y py-2",
  selectWrap: "relative",
  select: "appearance-none pr-10",
  selectIcon: "pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted",
  fieldset: "m-0 min-w-0 border-0 p-0",
  stack: "flex flex-col gap-2",
  choice: "inline-flex items-start gap-2.5 text-sm text-foreground",
  choiceLabel: "flex flex-col gap-0.5 font-medium leading-5",
  choiceDescription: "text-xs font-normal text-muted",
  srInput: "peer sr-only",
  checkboxBox:
    "mt-0.5 h-4 w-4 rounded border border-border bg-surface-raised peer-checked:border-primary peer-checked:bg-primary peer-indeterminate:border-primary peer-indeterminate:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface peer-disabled:opacity-50",
  checkboxMark:
    "pointer-events-none absolute top-0.5 left-0 h-4 w-4 text-primary-foreground opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0",
  checkboxDash: "pointer-events-none absolute top-0.5 left-0 h-4 w-4 text-primary-foreground opacity-0 peer-indeterminate:opacity-100",
  radioBox:
    "mt-0.5 h-4 w-4 rounded-full border border-border bg-surface-raised peer-checked:border-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface peer-disabled:opacity-50",
  radioDot: "pointer-events-none absolute top-1.5 left-1 h-2 w-2 rounded-full bg-primary opacity-0 peer-checked:opacity-100",
  switchRow: "group flex items-start gap-3",
  switchTrack:
    "relative h-6 w-11 shrink-0 rounded-full bg-border transition-colors group-has-[:checked]:bg-primary group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-ring group-has-[:focus-visible]:ring-offset-2 group-has-[:focus-visible]:ring-offset-surface group-has-[:disabled]:opacity-50",
  switchThumb:
    "pointer-events-none absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-surface-raised shadow-sm transition-transform group-has-[:checked]:translate-x-5",
} as const;

export const badge = {
  base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide",
  variant: {
    neutral: "bg-surface-sunken text-foreground",
    primary: "bg-primary/15 text-primary",
    success: "bg-success/15 text-success",
    warning: "bg-warning/15 text-warning",
    danger: "bg-danger/15 text-danger",
  },
} as const;

export function badgeClasses(variant: BadgeVariant = "neutral"): string {
  return cx(badge.base, badge.variant[variant]);
}

export const card = {
  root: "rounded-xl border border-border bg-surface-raised text-foreground shadow-sm",
  header: "flex flex-col gap-1 px-6 pt-6",
  title: "font-serif text-xl font-semibold tracking-tight",
  description: "text-sm text-muted",
  body: "px-6 py-4 text-sm",
  footer: "flex flex-wrap items-center gap-2 px-6 pb-6",
} as const;

export const alert = {
  root: "flex gap-3 rounded-lg border px-4 py-3 text-sm",
  variant: {
    info: "border-info/30 bg-info/10 text-foreground",
    success: "border-success/30 bg-success/10 text-foreground",
    warning: "border-warning/30 bg-warning/10 text-foreground",
    danger: "border-danger/30 bg-danger/10 text-foreground",
  },
  icon: {
    info: "mt-0.5 h-4 w-4 shrink-0 text-info",
    success: "mt-0.5 h-4 w-4 shrink-0 text-success",
    warning: "mt-0.5 h-4 w-4 shrink-0 text-warning",
    danger: "mt-0.5 h-4 w-4 shrink-0 text-danger",
  },
  title: "font-semibold",
  body: "mt-0.5 text-muted",
  dismiss: `inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted hover:bg-surface-raised hover:text-foreground ${focusRing}`,
} as const;

export function alertClasses(variant: FeedbackVariant = "info"): string {
  return cx(alert.root, alert.variant[variant]);
}

export const modal = {
  root: "fixed inset-0 z-50",
  backdrop: "absolute inset-0 bg-foreground/40 backdrop-blur-[2px]",
  panel:
    "absolute top-1/2 left-1/2 z-10 w-[min(100%-2rem,32rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-surface-raised p-6 text-foreground shadow-lg outline-none",
  close: `absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-surface-sunken hover:text-foreground ${focusRing}`,
  title: "pr-8 font-serif text-xl font-semibold tracking-tight",
  description: "mt-1 text-sm text-muted",
  body: "mt-4 text-sm leading-6 text-foreground",
  footer: "mt-6 flex flex-wrap justify-end gap-2",
} as const;

export const tabs = {
  list: "inline-flex flex-wrap gap-1 rounded-lg bg-surface-sunken p-1",
  tab: `rounded-md px-3 py-1.5 text-sm font-medium text-muted hover:text-foreground disabled:opacity-50 ${focusRing}`,
  tabActive: "bg-surface-raised text-foreground shadow-sm",
  panel: "mt-4 rounded-lg text-sm leading-6 text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
} as const;

export const tooltip = {
  root: "relative inline-flex",
  content: "pointer-events-none absolute z-50 w-max max-w-60 rounded-md bg-inverse px-2.5 py-1.5 text-xs font-medium text-inverse-foreground shadow-md",
  placement: {
    top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
    bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
    left: "right-full top-1/2 mr-2 -translate-y-1/2",
    right: "left-full top-1/2 ml-2 -translate-y-1/2",
  },
} as const;

export function tooltipClasses(placement: Placement = "top"): string {
  return cx(tooltip.content, tooltip.placement[placement]);
}

export const dropdown = {
  root: "relative inline-flex",
  menu: "absolute top-full left-0 z-40 mt-1 min-w-48 rounded-lg border border-border bg-surface-raised p-1 text-foreground shadow-lg",
  item: `flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-surface-sunken focus-visible:bg-surface-sunken disabled:pointer-events-none disabled:opacity-50 ${focusRing}`,
  itemDanger: "text-danger",
} as const;

export const table = {
  wrap: "overflow-hidden rounded-xl border border-border bg-surface-raised text-foreground",
  table: "w-full border-collapse text-left text-sm",
  caption: "sr-only",
  head: "bg-surface-sunken",
  th: "px-4 py-3 text-xs font-semibold tracking-wide text-muted uppercase",
  thRight: "text-right",
  sortButton: `inline-flex items-center gap-1 rounded uppercase tracking-wide ${focusRing}`,
  td: "border-t border-border px-4 py-3",
  tdRight: "text-right tabular-nums",
  empty: "px-4 py-8 text-center text-sm text-muted",
  footer: "flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm text-muted",
  pageButton: `inline-flex h-8 items-center rounded-md border border-border bg-surface-raised px-3 text-sm font-medium text-foreground disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`,
} as const;

export const avatar = {
  root: "relative inline-flex items-center justify-center overflow-hidden rounded-full bg-primary/15 font-semibold text-primary",
  size: {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-base",
  },
  image: "h-full w-full object-cover",
} as const;

export function avatarClasses(size: AvatarSize = "md"): string {
  return cx(avatar.root, avatar.size[size]);
}

export const spinner = {
  wrap: "inline-flex items-center justify-center text-primary",
  size: {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  },
} as const;

export const skeleton = {
  base: "block animate-pulse bg-surface-sunken",
  variant: {
    text: "h-4 w-full rounded",
    circular: "rounded-full",
    rectangular: "h-24 w-full rounded-lg",
  },
} as const;

export function skeletonClasses(variant: SkeletonVariant = "text", className?: string): string {
  return cx(skeleton.base, skeleton.variant[variant], className);
}

export const toast = {
  viewport: "pointer-events-none fixed right-4 bottom-4 z-50 flex w-[min(100%-2rem,24rem)] flex-col gap-2",
  item: "pointer-events-auto",
} as const;
