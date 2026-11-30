import {
  bindFocusTrap,
  dropdown,
  modal,
  nextEnabledIndex,
  tabKeyDelta,
  tabs,
  tooltip,
  tooltipClasses,
  type MenuItem,
  type Placement,
  type TabItem,
} from "@orbe/tokens";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Button } from "./button";
import { Icon } from "./icon";

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
}) {
  const titleId = useId();
  const descriptionId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onOpenChange);
  onCloseRef.current = onOpenChange;

  useEffect(() => {
    if (!open || !panelRef.current) return;
    return bindFocusTrap(panelRef.current, () => onCloseRef.current(false));
  }, [open]);

  if (!open) return null;

  return (
    <div className={modal.root}>
      <div className={modal.backdrop} onClick={() => onOpenChange(false)} />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={modal.panel}
      >
        <h2 id={titleId} className={modal.title}>
          {title}
        </h2>
        {description ? (
          <p id={descriptionId} className={modal.description}>
            {description}
          </p>
        ) : null}
        <div className={modal.body}>{children}</div>
        {footer ? <div className={modal.footer}>{footer}</div> : null}
        <button type="button" className={modal.close} aria-label="Fechar" onClick={() => onOpenChange(false)}>
          <Icon name="close" />
        </button>
      </div>
    </div>
  );
}

export function Tabs({
  items,
  value,
  defaultValue,
  onChange,
}: {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  const baseId = useId();
  const first = items.find((item) => !item.disabled)?.id ?? items[0]?.id ?? "";
  const [uncontrolled, setUncontrolled] = useState(defaultValue ?? first);
  const current = value ?? uncontrolled;
  const enabled = items.filter((item) => !item.disabled);

  function select(id: string) {
    if (value === undefined) setUncontrolled(id);
    onChange?.(id);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const delta = tabKeyDelta(event.key);
    if (delta === null || enabled.length === 0) return;
    const index = Math.max(0, enabled.findIndex((item) => item.id === current));
    const next = delta === "start" ? 0 : delta === "end" ? enabled.length - 1 : (index + delta + enabled.length) % enabled.length;
    const item = enabled[next];
    if (!item) return;
    event.preventDefault();
    select(item.id);
    document.getElementById(`${baseId}-tab-${item.id}`)?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-orientation="horizontal" className={tabs.list} onKeyDown={onKeyDown}>
        {items.map((item) => {
          const selected = item.id === current;
          return (
            <button
              key={item.id}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              className={`${tabs.tab} ${selected ? tabs.tabActive : ""}`}
              onClick={() => select(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) =>
        item.id === current ? (
          <div
            key={item.id}
            role="tabpanel"
            id={`${baseId}-panel-${item.id}`}
            aria-labelledby={`${baseId}-tab-${item.id}`}
            tabIndex={0}
            className={tabs.panel}
          >
            {item.content}
          </div>
        ) : null,
      )}
    </div>
  );
}

export function Tooltip({ content, children, placement = "top" }: { content: string; children: ReactNode; placement?: Placement }) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <span className={tooltip.root} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <span
        className="inline-flex"
        tabIndex={0}
        aria-describedby={open ? id : undefined}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
      >
        {children}
      </span>
      {open ? (
        <span role="tooltip" id={id} className={tooltipClasses(placement)}>
          {content}
        </span>
      ) : null}
    </span>
  );
}

export function DropdownMenu({ label, items, onSelect }: { label: string; items: MenuItem[]; onSelect?: (item: MenuItem) => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (!open) return;
    const first = items.findIndex((item) => !item.disabled);
    setActive(first < 0 ? 0 : first);
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open, items]);

  useEffect(() => {
    if (open) itemRefs.current[active]?.focus();
  }, [open, active]);

  function onMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }
    const next = nextEnabledIndex(items, active, event.key);
    if (next === null) return;
    event.preventDefault();
    setActive(next);
  }

  return (
    <div ref={rootRef} className={dropdown.root}>
      <Button
        ref={triggerRef}
        label={label}
        variant="outline"
        icon="chevron-down"
        iconPosition="end"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      />
      {open ? (
        <div role="menu" aria-label={label} className={dropdown.menu} onKeyDown={onMenuKeyDown}>
          {items.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                itemRefs.current[index] = node;
              }}
              type="button"
              role="menuitem"
              disabled={item.disabled}
              className={`${dropdown.item} ${item.danger ? dropdown.itemDanger : ""}`}
              onClick={() => {
                if (item.disabled) return;
                onSelect?.(item);
                setOpen(false);
                triggerRef.current?.focus();
              }}
            >
              {item.icon ? <Icon name={item.icon} /> : null}
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
