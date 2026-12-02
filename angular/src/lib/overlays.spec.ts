import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { actionItems, dropdown as menuStyles, tooltip as tooltipStyles, type MenuItem, type TabItem } from '@orbe/tokens';
import { DropdownMenu, Modal, Tabs, Tooltip } from './overlays';
import { hasClasses, named, root } from './spec-utils';

const tabItems: TabItem[] = [
  { id: 'conta', label: 'Conta', content: 'Painel da conta' },
  { id: 'equipe', label: 'Equipe', content: 'Painel da equipe', disabled: true },
  { id: 'plano', label: 'Plano', content: 'Painel do plano' },
];

@Component({
  imports: [Modal],
  template: `
    <button type="button" (click)="open.set(true)">Abrir</button>
    <ob-modal [(open)]="open" title="Excluir" [description]="description">
      <button type="button">Cancelar</button>
      <div obModalFooter><button type="button">Confirmar</button></div>
    </ob-modal>
  `,
})
class DialogHost {
  readonly open = signal(false);
  description = 'Não dá para desfazer.';
}

@Component({
  imports: [Modal],
  template: `
    <ob-modal [open]="true" title="Excluir">
      <button type="button">Cancelar</button>
    </ob-modal>
  `,
})
class PlainDialog {}

@Component({
  imports: [Modal, DropdownMenu],
  template: `
    <ob-modal [open]="open()" (openChange)="open.set($event)" title="Excluir" description="Não dá para desfazer.">
      <ob-dropdown-menu label="Ações" [items]="items" />
    </ob-modal>
  `,
})
class MenuInDialog {
  readonly open = signal(true);
  readonly items = actionItems;
}

@Component({
  imports: [Tooltip],
  template: `<ob-tooltip content="Copiado" placement="bottom"><span>Ajuda</span></ob-tooltip>`,
})
class TooltipHost {}

describe('Modal', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [DialogHost, PlainDialog, MenuInDialog] }).compileComponents();
  });

  afterEach(() => {
    document.body.style.overflow = '';
  });

  it('stays closed until the trigger opens it, then names and describes the dialog', async () => {
    const fixture = TestBed.createComponent(DialogHost);
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="dialog"]')).toBeNull();
    const opener = named(root(fixture), 'button', 'Abrir') as HTMLButtonElement;
    opener.focus();
    opener.click();
    await fixture.whenStable();
    const dialog = root(fixture).querySelector('[role="dialog"]') as HTMLElement;
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.getAttribute('aria-labelledby')).toBeTruthy();
    expect(document.getElementById(dialog.getAttribute('aria-describedby') ?? '')?.textContent).toContain('Não dá para desfazer.');
    expect(root(fixture).querySelector('h2')?.textContent).toContain('Excluir');
    expect(document.activeElement).toBe(dialog);
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('cycles focus with Tab and Shift+Tab', async () => {
    const fixture = TestBed.createComponent(DialogHost);
    await fixture.whenStable();
    (named(root(fixture), 'button', 'Abrir') as HTMLButtonElement).click();
    await fixture.whenStable();
    const dialog = root(fixture).querySelector('[role="dialog"]') as HTMLElement;
    expect(document.activeElement).toBe(dialog);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true }));
    expect(document.activeElement).toBe(named(root(fixture), 'button', 'Fechar'));
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }));
    expect(document.activeElement).toBe(named(root(fixture), 'button', 'Cancelar'));
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true }));
    expect(document.activeElement).toBe(named(root(fixture), 'button', 'Fechar'));
  });

  it('closes from Escape, the close button and the backdrop, and restores focus', async () => {
    const fixture = TestBed.createComponent(DialogHost);
    await fixture.whenStable();
    const opener = named(root(fixture), 'button', 'Abrir') as HTMLButtonElement;
    opener.focus();
    opener.click();
    await fixture.whenStable();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="dialog"]')).toBeNull();
    expect(document.activeElement).toBe(opener);
    expect(document.body.style.overflow).toBe('');

    opener.click();
    await fixture.whenStable();
    (named(root(fixture), 'button', 'Fechar') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="dialog"]')).toBeNull();
    expect(document.activeElement).toBe(opener);

    opener.click();
    await fixture.whenStable();
    const dialog = root(fixture).querySelector('[role="dialog"]') as HTMLElement;
    (dialog.parentElement?.firstElementChild as HTMLElement).click();
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="dialog"]')).toBeNull();
    expect(document.activeElement).toBe(opener);
  });

  it('omits the description when the dialog has none', async () => {
    const fixture = TestBed.createComponent(PlainDialog);
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="dialog"]')?.hasAttribute('aria-describedby')).toBe(false);
  });

  it('lets Escape close the menu before the dialog', async () => {
    const fixture = TestBed.createComponent(MenuInDialog);
    await fixture.whenStable();
    (named(root(fixture), 'button', 'Ações') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="menu"]')).toBeTruthy();
    root(fixture).querySelector('[role="menu"]')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="menu"]')).toBeNull();
    expect(root(fixture).querySelector('[role="dialog"]')).toBeTruthy();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="dialog"]')).toBeNull();
  });
});

describe('Tabs', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Tabs] }).compileComponents();
  });

  it('connects the selected tab to its panel and skips a disabled tab', async () => {
    const fixture = TestBed.createComponent(Tabs);
    fixture.componentRef.setInput('items', tabItems);
    await fixture.whenStable();
    const current = named(root(fixture), '[role="tab"]', 'Conta');
    const panel = root(fixture).querySelector('[role="tabpanel"]') as HTMLElement;
    expect(current.getAttribute('aria-selected')).toBe('true');
    expect(current.getAttribute('tabindex')).toBe('0');
    expect(panel.getAttribute('aria-labelledby')).toBe(current.id);
    expect(current.getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.textContent).toContain('Painel da conta');
    expect((named(root(fixture), '[role="tab"]', 'Equipe') as HTMLButtonElement).disabled).toBe(true);

    (named(root(fixture), '[role="tab"]', 'Equipe') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBeNull();
    (named(root(fixture), '[role="tab"]', 'Plano') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('plano');
    expect(root(fixture).querySelector('[role="tabpanel"]')?.textContent).toContain('Painel do plano');
  });

  it('moves with the arrows, Home and End, wrapping past the disabled tab', async () => {
    const fixture = TestBed.createComponent(Tabs);
    fixture.componentRef.setInput('items', tabItems);
    await fixture.whenStable();
    const list = root(fixture).querySelector('[role="tablist"]') as HTMLElement;
    expect(list.getAttribute('aria-orientation')).toBe('horizontal');
    await press(fixture, list, 'ArrowRight');
    expect(selected(fixture).textContent).toContain('Plano');
    expect(document.activeElement).toBe(selected(fixture));
    expect(root(fixture).textContent).toContain('Painel do plano');
    await press(fixture, list, 'ArrowLeft');
    expect(selected(fixture).textContent).toContain('Conta');
    await press(fixture, list, 'End');
    expect(selected(fixture).textContent).toContain('Plano');
    await press(fixture, list, 'Home');
    expect(selected(fixture).textContent).toContain('Conta');
    await press(fixture, list, 'ArrowLeft');
    expect(selected(fixture).textContent).toContain('Plano');
    await press(fixture, list, 'ArrowDown');
    expect(selected(fixture).textContent).toContain('Conta');
  });

  it('honours a controlled value', async () => {
    const fixture = TestBed.createComponent(Tabs);
    fixture.componentRef.setInput('items', tabItems);
    fixture.componentRef.setInput('value', 'plano');
    await fixture.whenStable();
    expect(selected(fixture).textContent).toContain('Plano');
    expect(root(fixture).querySelector('[role="tabpanel"]')?.textContent).toContain('Painel do plano');
  });
});

describe('Tooltip', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TooltipHost] }).compileComponents();
  });

  it('shows on focus or hover, hides on blur or Escape, and places the bubble', async () => {
    const fixture = TestBed.createComponent(TooltipHost);
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="tooltip"]')).toBeNull();
    const trigger = root(fixture).querySelector('span > span') as HTMLElement;
    trigger.dispatchEvent(new FocusEvent('focus'));
    await fixture.whenStable();
    const tip = root(fixture).querySelector('[role="tooltip"]') as HTMLElement;
    expect(tip.textContent).toContain('Copiado');
    expect(hasClasses(tip, tooltipStyles.placement.bottom)).toBe(true);
    expect(trigger.getAttribute('aria-describedby')).toBe(tip.id);
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="tooltip"]')).toBeNull();
    trigger.dispatchEvent(new FocusEvent('focus'));
    await fixture.whenStable();
    trigger.dispatchEvent(new FocusEvent('blur'));
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="tooltip"]')).toBeNull();
    trigger.parentElement?.dispatchEvent(new MouseEvent('mouseenter'));
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="tooltip"]')).toBeTruthy();
    trigger.parentElement?.dispatchEvent(new MouseEvent('mouseleave'));
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="tooltip"]')).toBeNull();
  });
});

describe('Dropdown menu', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [DropdownMenu] }).compileComponents();
  });

  it('skips disabled items with the arrows and returns focus on Escape', async () => {
    const fixture = TestBed.createComponent(DropdownMenu);
    fixture.componentRef.setInput('label', 'Ações');
    fixture.componentRef.setInput('items', actionItems);
    await fixture.whenStable();
    const trigger = named(root(fixture), 'button', 'Ações') as HTMLButtonElement;
    expect(trigger.getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    trigger.click();
    await fixture.whenStable();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const menu = root(fixture).querySelector('[role="menu"]') as HTMLElement;
    expect(document.activeElement).toBe(named(root(fixture), '[role="menuitem"]', 'Editar'));
    expect((named(root(fixture), '[role="menuitem"]', 'Arquivar') as HTMLButtonElement).disabled).toBe(true);
    expect(hasClasses(named(root(fixture), '[role="menuitem"]', 'Excluir'), menuStyles.itemDanger)).toBe(true);
    await menuKey(fixture, menu, 'ArrowDown');
    expect(document.activeElement).toBe(named(root(fixture), '[role="menuitem"]', 'Duplicar'));
    await menuKey(fixture, menu, 'ArrowDown');
    expect(document.activeElement).toBe(named(root(fixture), '[role="menuitem"]', 'Excluir'));
    await menuKey(fixture, menu, 'ArrowUp');
    expect(document.activeElement).toBe(named(root(fixture), '[role="menuitem"]', 'Duplicar'));
    await menuKey(fixture, menu, 'End');
    expect(document.activeElement).toBe(named(root(fixture), '[role="menuitem"]', 'Excluir'));
    await menuKey(fixture, menu, 'Home');
    expect(document.activeElement).toBe(named(root(fixture), '[role="menuitem"]', 'Editar'));
    menu.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="menu"]')).toBeNull();
    expect(document.activeElement).toBe(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('selects an enabled item, ignores a disabled one and closes on an outside click', async () => {
    const fixture = TestBed.createComponent(DropdownMenu);
    fixture.componentRef.setInput('label', 'Ações');
    fixture.componentRef.setInput('items', actionItems);
    let selected: MenuItem | undefined;
    fixture.componentInstance.selected.subscribe((item) => {
      selected = item;
    });
    await fixture.whenStable();
    const trigger = named(root(fixture), 'button', 'Ações') as HTMLButtonElement;
    trigger.click();
    await fixture.whenStable();
    (named(root(fixture), '[role="menuitem"]', 'Arquivar') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(selected).toBeUndefined();
    expect(root(fixture).querySelector('[role="menu"]')).toBeTruthy();
    (named(root(fixture), '[role="menuitem"]', 'Excluir') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(selected).toMatchObject({ id: 'delete', danger: true });
    expect(root(fixture).querySelector('[role="menu"]')).toBeNull();
    expect(document.activeElement).toBe(trigger);

    trigger.click();
    await fixture.whenStable();
    document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="menu"]')).toBeNull();
  });
});

function selected(fixture: { nativeElement: unknown }) {
  return root(fixture as never).querySelector('[aria-selected="true"]') as HTMLElement;
}

async function press(fixture: { whenStable: () => Promise<unknown>; nativeElement: unknown }, list: HTMLElement, key: string) {
  list.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  await fixture.whenStable();
  await new Promise((resolve) => queueMicrotask(() => resolve(undefined)));
}

async function menuKey(fixture: { whenStable: () => Promise<unknown> }, menu: HTMLElement, key: string) {
  menu.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  await fixture.whenStable();
}
