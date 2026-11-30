import { Component } from '@angular/core';
import { Button } from './button';
import { TestBed } from '@angular/core/testing';
import { planChoices, projectColumns, themeChoices, actionItems } from '@orbe/tokens';
import { DataTable } from './data-table';
import { Avatar, Badge, Card, CardContent, CardTitle, Skeleton, Spinner } from './display';
import { Alert, ToastService, Toaster } from './feedback';
import { CheckboxField, RadioGroupField, SelectField, SwitchField, TextField, TextareaField } from './fields';
import { DropdownMenu, Modal, Tabs, Tooltip } from './overlays';

@Component({
  imports: [Modal],
  template: `
    <ob-modal [open]="true" title="Excluir" description="Não dá para desfazer.">
      <button type="button">Cancelar</button>
      <div obModalFooter><button type="button">Confirmar</button></div>
    </ob-modal>
  `,
})
class ModalHost {}

describe('Angular components', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        Button,
        TextField,
        TextareaField,
        SelectField,
        CheckboxField,
        RadioGroupField,
        SwitchField,
        Card,
        CardTitle,
        CardContent,
        Badge,
        Avatar,
        Spinner,
        Skeleton,
        Alert,
        Toaster,
        ModalHost,
        Tabs,
        Tooltip,
        DropdownMenu,
        DataTable,
      ],
    }).compileComponents();
  });

  it('disables the button and exposes a busy state while loading', async () => {
    const fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Salvar');
    fixture.componentRef.setInput('loading', true);
    fixture.componentRef.setInput('icon', 'check');
    await fixture.whenStable();
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.className).toContain('bg-primary');
  });

  it('links the input error and updates the model', async () => {
    const fixture = TestBed.createComponent(TextField);
    fixture.componentRef.setInput('label', 'E-mail');
    fixture.componentRef.setInput('error', 'Inclua um domínio.');
    fixture.componentRef.setInput('hint', 'Opcional');
    await fixture.whenStable();
    const field = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(field.getAttribute('aria-invalid')).toBe('true');
    expect(field.getAttribute('aria-describedby')).toBeTruthy();
    field.value = 'ana@orbe.dev';
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('ana@orbe.dev');
  });

  it('updates textarea and select', async () => {
    const text = TestBed.createComponent(TextareaField);
    text.componentRef.setInput('label', 'Resumo');
    await text.whenStable();
    const area = text.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    area.value = 'Notas';
    area.dispatchEvent(new Event('input'));
    await text.whenStable();
    expect(text.componentInstance.value()).toBe('Notas');

    const select = TestBed.createComponent(SelectField);
    select.componentRef.setInput('label', 'Plano');
    select.componentRef.setInput('options', planChoices);
    await select.whenStable();
    const element = select.nativeElement.querySelector('select') as HTMLSelectElement;
    element.value = 'norte';
    element.dispatchEvent(new Event('change'));
    await select.whenStable();
    expect(select.componentInstance.value()).toBe('norte');
  });

  it('toggles checkbox, radio and switch', async () => {
    const checkbox = TestBed.createComponent(CheckboxField);
    checkbox.componentRef.setInput('label', 'Aceito');
    await checkbox.whenStable();
    const box = checkbox.nativeElement.querySelector('input') as HTMLInputElement;
    box.checked = true;
    box.dispatchEvent(new Event('change'));
    await checkbox.whenStable();
    expect(checkbox.componentInstance.checked()).toBe(true);

    const radio = TestBed.createComponent(RadioGroupField);
    radio.componentRef.setInput('label', 'Tema');
    radio.componentRef.setInput('options', themeChoices);
    await radio.whenStable();
    const dark = radio.nativeElement.querySelector('input[value="dark"]') as HTMLInputElement;
    dark.dispatchEvent(new Event('change'));
    await radio.whenStable();
    expect(radio.componentInstance.value()).toBe('dark');

    const toggle = TestBed.createComponent(SwitchField);
    toggle.componentRef.setInput('label', 'Notificações');
    await toggle.whenStable();
    const input = toggle.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('role')).toBe('switch');
    input.checked = true;
    input.dispatchEvent(new Event('change'));
    await toggle.whenStable();
    expect(toggle.componentInstance.checked()).toBe(true);
  });

  it('renders badge, card, avatar, spinner and skeleton', async () => {
    const card = TestBed.createComponent(Card);
    await card.whenStable();
    expect(card.nativeElement.querySelector('section')).toBeTruthy();

    const title = TestBed.createComponent(CardTitle);
    await title.whenStable();
    expect(title.nativeElement.querySelector('h3')).toBeTruthy();

    const badge = TestBed.createComponent(Badge);
    badge.componentRef.setInput('label', 'Ativo');
    badge.componentRef.setInput('variant', 'success');
    await badge.whenStable();
    expect(badge.nativeElement.textContent).toContain('Ativo');
    expect(badge.nativeElement.querySelector('span')?.className).toContain('text-success');

    const avatar = TestBed.createComponent(Avatar);
    avatar.componentRef.setInput('alt', 'Orbe Design');
    await avatar.whenStable();
    expect(avatar.nativeElement.textContent).toContain('OD');

    const spinner = TestBed.createComponent(Spinner);
    spinner.componentRef.setInput('label', 'Sincronizando');
    await spinner.whenStable();
    expect(spinner.nativeElement.querySelector('[role="status"]')?.textContent).toContain('Sincronizando');

    const skeleton = TestBed.createComponent(Skeleton);
    await skeleton.whenStable();
    expect(skeleton.nativeElement.querySelector('[aria-hidden="true"]')).toBeTruthy();
    expect(CardContent).toBeTruthy();
  });

  it('dismisses an alert and pushes a toast', async () => {
    const alert = TestBed.createComponent(Alert);
    alert.componentRef.setInput('title', 'Falhou');
    alert.componentRef.setInput('variant', 'danger');
    alert.componentRef.setInput('dismissible', true);
    let dismissed = false;
    alert.componentInstance.dismissed.subscribe(() => (dismissed = true));
    await alert.whenStable();
    expect(alert.nativeElement.querySelector('[role="alert"]')).toBeTruthy();
    (alert.nativeElement.querySelector('[aria-label="Fechar alerta"]') as HTMLButtonElement).click();
    await alert.whenStable();
    expect(dismissed).toBe(true);

    const service = TestBed.inject(ToastService);
    service.toasts.set([]);
    service.push({ title: 'Enviado', description: 'Ok', variant: 'success' });
    const toaster = TestBed.createComponent(Toaster);
    await toaster.whenStable();
    expect(toaster.nativeElement.textContent).toContain('Enviado');
    service.toasts.set([]);
  });

  it('traps focus in the dialog and closes with Escape', async () => {
    const fixture = TestBed.createComponent(ModalHost);
    await fixture.whenStable();
    const dialog = fixture.nativeElement.querySelector('[role="dialog"]') as HTMLElement;
    expect(document.activeElement).toBe(dialog);
    (fixture.nativeElement.querySelector('[aria-label="Fechar"]') as HTMLButtonElement).focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }));
    expect(document.activeElement?.textContent).toContain('Cancelar');
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('[role="dialog"]')).toBeNull();
  });

  it('moves tabs with the arrow keys', async () => {
    const fixture = TestBed.createComponent(Tabs);
    fixture.componentRef.setInput('items', [
      { id: 'a', label: 'Conta', content: 'Painel A' },
      { id: 'b', label: 'Equipe', content: 'Painel B' },
    ]);
    await fixture.whenStable();
    const list = fixture.nativeElement.querySelector('[role="tablist"]') as HTMLElement;
    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await fixture.whenStable();
    const selected = fixture.nativeElement.querySelector('[aria-selected="true"]') as HTMLElement;
    expect(selected.textContent).toContain('Equipe');
    expect(fixture.nativeElement.textContent).toContain('Painel B');
  });

  it('shows a tooltip and chooses a menu item', async () => {
    const tip = TestBed.createComponent(Tooltip);
    tip.componentRef.setInput('content', 'Copiado');
    await tip.whenStable();
    const trigger = tip.nativeElement.querySelector('[tabindex="0"]') as HTMLElement;
    trigger.dispatchEvent(new FocusEvent('focus'));
    await tip.whenStable();
    expect(tip.nativeElement.querySelector('[role="tooltip"]')?.textContent).toContain('Copiado');

    const menu = TestBed.createComponent(DropdownMenu);
    menu.componentRef.setInput('label', 'Ações');
    menu.componentRef.setInput('items', actionItems);
    let selected = '';
    menu.componentInstance.selected.subscribe((item) => (selected = item.id));
    await menu.whenStable();
    (menu.nativeElement.querySelector('button') as HTMLButtonElement).click();
    await menu.whenStable();
    const items = menu.nativeElement.querySelectorAll('[role="menuitem"]');
    (items[items.length - 1] as HTMLButtonElement).click();
    await menu.whenStable();
    expect(selected).toBe('delete');
  });

  it('sorts and paginates the table', async () => {
    const fixture = TestBed.createComponent(DataTable);
    fixture.componentRef.setInput('columns', projectColumns);
    fixture.componentRef.setInput('rows', [
      { name: 'Gale', area: 'Editorial', status: 'Ativo', progress: 33 },
      { name: 'Atlas', area: 'Pesquisa', status: 'Ativo', progress: 82 },
    ]);
    fixture.componentRef.setInput('caption', 'Projetos');
    fixture.componentRef.setInput('pageSize', 1);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Gale');
    (fixture.nativeElement.querySelector('thead button') as HTMLButtonElement).click();
    await fixture.whenStable();
    const first = fixture.nativeElement.querySelector('tbody td') as HTMLElement;
    expect(first.textContent?.trim()).toBe('Atlas');
    (fixture.nativeElement.querySelector('[aria-label="Próxima página"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect((fixture.nativeElement.querySelector('tbody td') as HTMLElement).textContent?.trim()).toBe('Gale');
  });
});
