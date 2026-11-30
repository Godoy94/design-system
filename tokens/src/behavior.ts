import type { SortState } from "./types";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function getFocusable(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (element) => !element.hasAttribute("disabled") && element.tabIndex !== -1,
  );
}

export function trapTabKey(event: KeyboardEvent, root: HTMLElement): void {
  if (event.key !== "Tab") return;
  const items = getFocusable(root);
  if (items.length === 0) {
    event.preventDefault();
    root.focus();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement as HTMLElement | null;
  if (event.shiftKey) {
    if (active === first || active === root || !active || !root.contains(active)) {
      event.preventDefault();
      last.focus();
    }
    return;
  }
  if (active === last) {
    event.preventDefault();
    first.focus();
  }
}

/** Moves focus inside a dialog, closes it on Escape, and restores the trigger focus. */
export function bindFocusTrap(root: HTMLElement, onEscape: () => void): () => void {
  const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  root.focus();
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      onEscape();
      return;
    }
    trapTabKey(event, root);
  };
  document.addEventListener("keydown", onKeyDown);
  const previousOverflow = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  return () => {
    document.removeEventListener("keydown", onKeyDown);
    document.body.style.overflow = previousOverflow;
    previouslyFocused?.focus();
  };
}

export function nextEnabledIndex(items: readonly { disabled?: boolean }[], current: number, key: string): number | null {
  const count = items.length;
  if (count === 0) return null;
  if (key === "Home") {
    const found = items.findIndex((item) => !item.disabled);
    return found === -1 ? null : found;
  }
  if (key === "End") {
    for (let index = count - 1; index >= 0; index -= 1) {
      if (!items[index]?.disabled) return index;
    }
    return null;
  }
  const direction = key === "ArrowDown" || key === "ArrowRight" ? 1 : key === "ArrowUp" || key === "ArrowLeft" ? -1 : 0;
  if (!direction) return null;
  for (let step = 1; step <= count; step += 1) {
    const index = (current + direction * step + count) % count;
    if (!items[index]?.disabled) return index;
  }
  return null;
}

export function tabKeyDelta(key: string): number | "start" | "end" | null {
  if (key === "ArrowRight" || key === "ArrowDown") return 1;
  if (key === "ArrowLeft" || key === "ArrowUp") return -1;
  if (key === "Home") return "start";
  if (key === "End") return "end";
  return null;
}

export function compareValues(left: unknown, right: unknown): number {
  if (typeof left === "number" && typeof right === "number") return left - right;
  return String(left ?? "").localeCompare(String(right ?? ""), "pt-BR", { numeric: true, sensitivity: "base" });
}

export function toggleSort(current: SortState | null, key: string): SortState {
  if (!current || current.key !== key || current.direction === "desc") return { key, direction: "asc" };
  return { key, direction: "desc" };
}

export function sortRows<T extends object>(rows: readonly T[], sort: SortState | null): T[] {
  if (!sort) return [...rows];
  const read = (row: T) => (row as Record<string, unknown>)[sort.key];
  return [...rows].sort((left, right) => {
    const result = compareValues(read(left), read(right));
    return sort.direction === "asc" ? result : -result;
  });
}

export function paginate<T>(rows: readonly T[], page: number, pageSize: number) {
  const size = Math.max(1, pageSize);
  const pageCount = Math.max(1, Math.ceil(rows.length / size));
  const current = Math.min(Math.max(1, page), pageCount);
  const start = (current - 1) * size;
  return {
    page: current,
    pageSize: size,
    total: rows.length,
    pageCount,
    from: rows.length === 0 ? 0 : start + 1,
    to: Math.min(start + size, rows.length),
    rows: rows.slice(start, start + size),
  };
}

export function initialsFrom(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0];
  if (!first) return "?";
  const last = parts.length > 1 ? parts[parts.length - 1] : undefined;
  if (!last) return first.slice(0, 2).toUpperCase();
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
}

let sequence = 0;

export function uniqueId(prefix = "ob"): string {
  sequence += 1;
  return `${prefix}-${sequence}`;
}

export function joinIds(...ids: Array<string | undefined>): string | undefined {
  const value = ids.filter(Boolean).join(" ");
  return value || undefined;
}
