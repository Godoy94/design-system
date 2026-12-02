import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  computed,
  effect,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { bindFocusTrap, dropdown, modal, nextEnabledIndex, tabKeyDelta, tabs, tooltipClasses, type MenuItem, type Placement, type TabItem } from '@orbe/tokens';
import { Button } from './button';
import { Icon } from './icon';

@Component({
  selector: 'ob-modal',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (open()) {
      <div [class]="styles.root">
        <div [class]="styles.backdrop" (click)="open.set(false)"></div>
        <div
          #panel
          role="dialog"
          aria-modal="true"
          [attr.aria-labelledby]="titleId"
          [attr.aria-describedby]="description() ? descriptionId : null"
          tabindex="-1"
          [class]="styles.panel"
        >
          <h2 [id]="titleId" [class]="styles.title">{{ title() }}</h2>
          @if (description()) {
            <p [id]="descriptionId" [class]="styles.description">{{ description() }}</p>
          }
          <div [class]="styles.body"><ng-content /></div>
          <div [class]="styles.footer"><ng-content select="[obModalFooter]" /></div>
          <button type="button" [class]="styles.close" aria-label="Fechar" (click)="open.set(false)">
            <ob-icon name="close" />
          </button>
        </div>
      </div>
    }
  `,
})
export class Modal {
  readonly open = model(false);
  readonly title = input('');
  readonly description = input('');
  protected readonly styles = modal;
  protected readonly titleId = `modal-title-${Math.random().toString(36).slice(2, 8)}`;
  protected readonly descriptionId = `modal-desc-${Math.random().toString(36).slice(2, 8)}`;
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  constructor() {
    afterRenderEffect((onCleanup) => {
      if (!this.open()) return;
      const element = this.panel()?.nativeElement;
      if (!element) return;
      const stop = bindFocusTrap(element, () => this.open.set(false));
      onCleanup(stop);
    });
  }
}

@Component({
  selector: 'ob-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div>
      <div role="tablist" aria-orientation="horizontal" [class]="styles.list" (keydown)="onKeyDown($event)">
        @for (item of items(); track item.id) {
          <button
            type="button"
            role="tab"
            [id]="tabId(item.id)"
            [attr.aria-selected]="item.id === current()"
            [attr.aria-controls]="panelId(item.id)"
            [attr.tabindex]="item.id === current() ? 0 : -1"
            [disabled]="item.disabled"
            [class]="styles.tab + (item.id === current() ? ' ' + styles.tabActive : '')"
            (click)="select(item.id)"
          >
            {{ item.label }}
          </button>
        }
      </div>
      @for (item of items(); track item.id) {
        @if (item.id === current()) {
          <div role="tabpanel" [id]="panelId(item.id)" [attr.aria-labelledby]="tabId(item.id)" tabindex="0" [class]="styles.panel">
            {{ item.content }}
          </div>
        }
      }
    </div>
  `,
})
export class Tabs {
  readonly items = input<TabItem[]>([]);
  readonly value = model<string | null>(null);
  protected readonly styles = tabs;
  private readonly base = `tabs-${Math.random().toString(36).slice(2, 8)}`;
  protected readonly current = computed(() => this.value() ?? this.items().find((item) => !item.disabled)?.id ?? '');
  protected tabId(id: string) {
    return `${this.base}-tab-${id}`;
  }
  protected panelId(id: string) {
    return `${this.base}-panel-${id}`;
  }
  protected select(id: string) {
    this.value.set(id);
    queueMicrotask(() => document.getElementById(this.tabId(id))?.focus());
  }
  protected onKeyDown(event: KeyboardEvent) {
    const delta = tabKeyDelta(event.key);
    const enabled = this.items().filter((item) => !item.disabled);
    if (delta === null || enabled.length === 0) return;
    const index = Math.max(0, enabled.findIndex((item) => item.id === this.current()));
    const next = delta === 'start' ? 0 : delta === 'end' ? enabled.length - 1 : (index + delta + enabled.length) % enabled.length;
    const item = enabled[next];
    if (!item) return;
    event.preventDefault();
    this.select(item.id);
  }
}

@Component({
  selector: 'ob-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="relative inline-flex" (mouseenter)="open.set(true)" (mouseleave)="open.set(false)">
      <span
        class="inline-flex"
        tabindex="0"
        [attr.aria-describedby]="open() ? tipId : null"
        (focus)="open.set(true)"
        (blur)="open.set(false)"
        (keydown.escape)="open.set(false)"
      >
        <ng-content />
      </span>
      @if (open()) {
        <span [id]="tipId" role="tooltip" [class]="classes()">{{ content() }}</span>
      }
    </span>
  `,
})
export class Tooltip {
  readonly content = input('');
  readonly placement = input<Placement>('top');
  protected readonly open = signal(false);
  protected readonly tipId = `tip-${Math.random().toString(36).slice(2, 8)}`;
  protected readonly classes = computed(() => tooltipClasses(this.placement()));
}

@Component({
  selector: 'ob-dropdown-menu',
  imports: [Button, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div #root [class]="styles.root">
      <ob-button
        [label]="label()"
        variant="outline"
        icon="chevron-down"
        iconPosition="end"
        popup="menu"
        [expanded]="open()"
        (clicked)="open.set(!open())"
      />
      @if (open()) {
        <div role="menu" [attr.aria-label]="label()" [class]="styles.menu" (keydown)="onKeyDown($event)">
          @for (item of items(); track item.id; let index = $index) {
            <button
              type="button"
              role="menuitem"
              [disabled]="item.disabled"
              [class]="styles.item + (item.danger ? ' ' + styles.itemDanger : '')"
              (click)="choose(item)"
            >
              @if (item.icon) {
                <ob-icon [name]="item.icon" />
              }
              {{ item.label }}
            </button>
          }
        </div>
      }
    </div>
  `,
})
export class DropdownMenu {
  readonly label = input('Ações');
  readonly items = input<MenuItem[]>([]);
  readonly selected = output<MenuItem>();
  protected readonly styles = dropdown;
  protected readonly open = signal(false);
  protected readonly active = signal(0);
  private readonly root = viewChild<ElementRef<HTMLElement>>('root');

  constructor() {
    effect((onCleanup) => {
      if (!this.open()) return;
      const onPointer = (event: MouseEvent) => {
        if (!this.root()?.nativeElement.contains(event.target as Node)) this.open.set(false);
      };
      document.addEventListener('mousedown', onPointer);
      const first = this.items().findIndex((item) => !item.disabled);
      this.active.set(first < 0 ? 0 : first);
      onCleanup(() => document.removeEventListener('mousedown', onPointer));
    });

    afterRenderEffect(() => {
      if (!this.open()) return;
      const buttons = this.root()?.nativeElement.querySelectorAll<HTMLButtonElement>('[role="menuitem"]');
      buttons?.item(this.active())?.focus();
    });
  }

  protected onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.open.set(false);
      this.focusTrigger();
      return;
    }
    const next = nextEnabledIndex(this.items(), this.active(), event.key);
    if (next === null) return;
    event.preventDefault();
    this.active.set(next);
  }

  protected choose(item: MenuItem) {
    if (item.disabled) return;
    this.selected.emit(item);
    this.open.set(false);
    this.focusTrigger();
  }

  private focusTrigger() {
    this.root()?.nativeElement.querySelector('button')?.focus();
  }
}
