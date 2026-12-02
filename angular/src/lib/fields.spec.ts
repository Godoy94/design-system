import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { planChoices, themeChoices } from '@orbe/tokens';
import { Button } from './button';
import { CheckboxField, RadioGroupField, SelectField, SwitchField, TextField, TextareaField } from './fields';
import { labeled, root } from './spec-utils';

@Component({
  imports: [TextField],
  template: `<ob-input id="email" label="E-mail" [required]="true" error="Inclua um domínio." hint="Opcional" placeholder="ana@orbe.dev" name="email" type="email" />`,
})
class InputHost {}

@Component({
  imports: [TextField, Button],
  template: `
    <form novalidate (submit)="submit($event)">
      <ob-input label="Nome" [required]="true" [value]="name()" [error]="nameError()" (valueChange)="name.set($event)" />
      <ob-input label="E-mail" type="email" [required]="true" [value]="email()" [error]="emailError()" (valueChange)="email.set($event)" />
      <ob-button type="submit" label="Criar conta" />
      @if (sent()) {
        <p role="status">Conta criada</p>
      }
    </form>
  `,
})
class SignupForm {
  readonly name = signal('');
  readonly email = signal('');
  readonly nameError = signal('');
  readonly emailError = signal('');
  readonly sent = signal(false);

  submit(event: Event) {
    event.preventDefault();
    const nextName = this.name().trim() ? '' : 'Informe o nome.';
    const nextEmail = emailMessage(this.email());
    this.nameError.set(nextName);
    this.emailError.set(nextEmail);
    this.sent.set(!nextName && !nextEmail);
  }
}

describe('Text field', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [InputHost, TextField, TextareaField, SelectField, CheckboxField, RadioGroupField, SwitchField, SignupForm] }).compileComponents();
  });

  it('uses the id passed by the caller and links the error and the hint', async () => {
    const fixture = TestBed.createComponent(InputHost);
    await fixture.whenStable();
    const field = labeled(root(fixture), 'E-mail') as HTMLInputElement;
    expect(field.id).toBe('email');
    expect(root(fixture).querySelector('label')?.getAttribute('for')).toBe('email');
    expect(field.required).toBe(true);
    expect(field.type).toBe('email');
    expect(field.name).toBe('email');
    expect(field.placeholder).toBe('ana@orbe.dev');
    expect(field.getAttribute('aria-invalid')).toBe('true');
    expect(field.getAttribute('aria-describedby')).toBe('email-error email-hint');
    expect(root(fixture).querySelector('[aria-hidden="true"]')?.textContent).toContain('*');
    expect(root(fixture).querySelector('[role="alert"]')?.textContent).toContain('Inclua um domínio.');
    expect(document.getElementById('email-hint')?.textContent).toContain('Opcional');
  });

  it('reports native email validity and updates the model', async () => {
    const fixture = TestBed.createComponent(TextField);
    fixture.componentRef.setInput('label', 'E-mail');
    fixture.componentRef.setInput('type', 'email');
    fixture.componentRef.setInput('required', true);
    await fixture.whenStable();
    const field = labeled(root(fixture), 'E-mail') as HTMLInputElement;
    expect(field.validity.valueMissing).toBe(true);
    expect(field.checkValidity()).toBe(false);
    field.value = 'ana';
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(field.validity.typeMismatch).toBe(true);
    field.value = 'ana@orbe.dev';
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('ana@orbe.dev');
    expect(field.checkValidity()).toBe(true);
  });

  it('cannot be focused while disabled', async () => {
    const fixture = TestBed.createComponent(TextField);
    fixture.componentRef.setInput('label', 'E-mail');
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    const field = labeled(root(fixture), 'E-mail');
    expect((field as HTMLInputElement).disabled).toBe(true);
    field.focus();
    expect(document.activeElement).not.toBe(field);
  });
});

describe('Textarea', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TextareaField] }).compileComponents();
  });

  it('exposes rows, a required state and the error', async () => {
    const fixture = TestBed.createComponent(TextareaField);
    fixture.componentRef.setInput('label', 'Resumo');
    fixture.componentRef.setInput('rows', 6);
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput('error', 'Escreva um resumo.');
    await fixture.whenStable();
    const field = labeled(root(fixture), 'Resumo') as HTMLTextAreaElement;
    expect(field.rows).toBe(6);
    expect(field.required).toBe(true);
    expect(field.validity.valueMissing).toBe(true);
    expect(field.getAttribute('aria-invalid')).toBe('true');
    expect(root(fixture).querySelector('[role="alert"]')?.textContent).toContain('Escreva um resumo.');
    field.value = 'Notas';
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('Notas');
    expect(field.checkValidity()).toBe(true);
  });

  it('is not focusable while disabled', async () => {
    const fixture = TestBed.createComponent(TextareaField);
    fixture.componentRef.setInput('label', 'Resumo');
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    const field = labeled(root(fixture), 'Resumo');
    expect((field as HTMLTextAreaElement).disabled).toBe(true);
    field.focus();
    expect(document.activeElement).not.toBe(field);
  });
});

describe('Select', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SelectField] }).compileComponents();
  });

  it('blocks the empty choice when required and disables an option', async () => {
    const fixture = TestBed.createComponent(SelectField);
    fixture.componentRef.setInput('label', 'Plano');
    fixture.componentRef.setInput('options', planChoices);
    fixture.componentRef.setInput('required', true);
    fixture.componentRef.setInput('hint', 'O Sul esgotou.');
    await fixture.whenStable();
    const field = labeled(root(fixture), 'Plano') as HTMLSelectElement;
    expect(field.required).toBe(true);
    expect(field.validity.valueMissing).toBe(true);
    expect(option(field, 'Selecione').disabled).toBe(true);
    expect(option(field, 'Sul').disabled).toBe(true);
    expect(field.getAttribute('aria-describedby')).toBeTruthy();
    field.value = 'norte';
    field.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('norte');
    expect(field.checkValidity()).toBe(true);
  });

  it('allows the placeholder when the field is optional', async () => {
    const fixture = TestBed.createComponent(SelectField);
    fixture.componentRef.setInput('label', 'Plano');
    fixture.componentRef.setInput('options', planChoices);
    fixture.componentRef.setInput('placeholder', 'Escolha');
    await fixture.whenStable();
    const field = labeled(root(fixture), 'Plano') as HTMLSelectElement;
    expect(option(field, 'Escolha').disabled).toBe(false);
  });

  it('is not focusable while disabled', async () => {
    const fixture = TestBed.createComponent(SelectField);
    fixture.componentRef.setInput('label', 'Plano');
    fixture.componentRef.setInput('options', planChoices);
    fixture.componentRef.setInput('disabled', true);
    fixture.componentRef.setInput('error', 'Indisponível.');
    await fixture.whenStable();
    const field = labeled(root(fixture), 'Plano') as HTMLSelectElement;
    expect(field.disabled).toBe(true);
    expect(field.getAttribute('aria-invalid')).toBe('true');
    field.focus();
    expect(document.activeElement).not.toBe(field);
  });
});

describe('Checkbox', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CheckboxField] }).compileComponents();
  });

  it('toggles from the label and describes the choice', async () => {
    const fixture = TestBed.createComponent(CheckboxField);
    fixture.componentRef.setInput('label', 'Aceito');
    fixture.componentRef.setInput('description', 'Os termos do arquivo');
    await fixture.whenStable();
    const box = labeled(root(fixture), 'Aceito') as HTMLInputElement;
    expect(box.checked).toBe(false);
    expect(document.getElementById(box.getAttribute('aria-describedby') ?? '')?.textContent).toContain('Os termos do arquivo');
    root(fixture).querySelector('label')?.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.checked()).toBe(true);
  });

  it('exposes the mixed state until the box is checked', async () => {
    const fixture = TestBed.createComponent(CheckboxField);
    fixture.componentRef.setInput('label', 'Todos');
    fixture.componentRef.setInput('indeterminate', true);
    await fixture.whenStable();
    const box = labeled(root(fixture), 'Todos') as HTMLInputElement;
    expect(box.getAttribute('aria-checked')).toBe('mixed');
    expect(box.indeterminate).toBe(true);
    fixture.componentRef.setInput('checked', true);
    await fixture.whenStable();
    expect(box.getAttribute('aria-checked')).toBe('true');
    expect(box.indeterminate).toBe(false);
  });

  it('is not focusable while disabled', async () => {
    const fixture = TestBed.createComponent(CheckboxField);
    fixture.componentRef.setInput('label', 'Aceito');
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    const box = labeled(root(fixture), 'Aceito') as HTMLInputElement;
    expect(box.disabled).toBe(true);
    box.focus();
    expect(document.activeElement).not.toBe(box);
    box.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.checked()).toBe(false);
  });
});

describe('Radio group', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [RadioGroupField] }).compileComponents();
  });

  it('names the group from the legend and ignores a disabled option', async () => {
    const fixture = TestBed.createComponent(RadioGroupField);
    fixture.componentRef.setInput('label', 'Tema');
    fixture.componentRef.setInput('name', 'tema');
    fixture.componentRef.setInput('options', [
      { value: 'light', label: 'Claro' },
      { value: 'dark', label: 'Escuro', disabled: true },
    ]);
    await fixture.whenStable();
    const group = root(fixture).querySelector('fieldset') as HTMLFieldSetElement;
    expect(group.disabled).toBe(false);
    expect(group.querySelector('legend')?.textContent).toContain('Tema');
    const dark = labeled(root(fixture), 'Escuro') as HTMLInputElement;
    const light = labeled(root(fixture), 'Claro') as HTMLInputElement;
    expect(light.name).toBe('tema');
    expect(dark.disabled).toBe(true);
    dark.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('');
    light.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('light');
    expect(light.checked).toBe(true);
  });

  it('disables every option when the group is disabled and shows an error', async () => {
    const fixture = TestBed.createComponent(RadioGroupField);
    fixture.componentRef.setInput('label', 'Tema');
    fixture.componentRef.setInput('options', themeChoices);
    fixture.componentRef.setInput('disabled', true);
    fixture.componentRef.setInput('error', 'Escolha um tema.');
    await fixture.whenStable();
    const group = root(fixture).querySelector('fieldset') as HTMLFieldSetElement;
    expect(group.disabled).toBe(true);
    expect(group.hasAttribute('disabled')).toBe(true);
    expect(labeled(root(fixture), 'Claro').closest('fieldset')).toBe(group);
    expect(root(fixture).querySelector('[role="alert"]')?.textContent).toContain('Escolha um tema.');
  });
});

describe('Switch', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SwitchField] }).compileComponents();
  });

  it('is a focusable switch and toggles from the label', async () => {
    const fixture = TestBed.createComponent(SwitchField);
    fixture.componentRef.setInput('label', 'Notificações');
    fixture.componentRef.setInput('description', 'E-mail e painel');
    await fixture.whenStable();
    const toggle = labeled(root(fixture), 'Notificações') as HTMLInputElement;
    expect(toggle.getAttribute('role')).toBe('switch');
    expect(toggle.getAttribute('aria-checked')).toBe('false');
    expect(document.getElementById(toggle.getAttribute('aria-describedby') ?? '')?.textContent).toContain('E-mail e painel');
    toggle.focus();
    expect(document.activeElement).toBe(toggle);
    root(fixture).querySelector('label')?.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.checked()).toBe(true);
    expect(toggle.getAttribute('aria-checked')).toBe('true');
  });

  it('is not focusable while disabled', async () => {
    const fixture = TestBed.createComponent(SwitchField);
    fixture.componentRef.setInput('label', 'Notificações');
    fixture.componentRef.setInput('disabled', true);
    fixture.componentRef.setInput('checked', true);
    await fixture.whenStable();
    const toggle = labeled(root(fixture), 'Notificações') as HTMLInputElement;
    expect(toggle.disabled).toBe(true);
    expect(toggle.checked).toBe(true);
    toggle.focus();
    expect(document.activeElement).not.toBe(toggle);
  });
});

describe('form validation', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SignupForm] }).compileComponents();
  });

  it('blocks an empty form, rejects a broken email and accepts a valid one', async () => {
    const fixture = TestBed.createComponent(SignupForm);
    await fixture.whenStable();
    submit(fixture);
    await fixture.whenStable();
    expect(labeled(root(fixture), 'Nome').getAttribute('aria-invalid')).toBe('true');
    expect(labeled(root(fixture), 'E-mail').getAttribute('aria-invalid')).toBe('true');
    expect(root(fixture).textContent).toContain('Informe o nome.');
    expect(root(fixture).textContent).toContain('Informe o e-mail.');
    expect(root(fixture).querySelector('[role="status"]')).toBeNull();

    await type(fixture, 'Nome', '   ');
    await type(fixture, 'E-mail', 'ana');
    submit(fixture);
    await fixture.whenStable();
    expect(root(fixture).textContent).toContain('Informe o nome.');
    expect(root(fixture).textContent).toContain('Inclua um domínio válido.');

    await type(fixture, 'Nome', 'Ana');
    await type(fixture, 'E-mail', 'ana@orbe.dev');
    submit(fixture);
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="alert"]')).toBeNull();
    expect(labeled(root(fixture), 'E-mail').hasAttribute('aria-invalid')).toBe(false);
    expect(root(fixture).querySelector('[role="status"]')?.textContent).toContain('Conta criada');
    expect((root(fixture).querySelector('button') as HTMLButtonElement).type).toBe('submit');
  });
});

function option(field: HTMLSelectElement, text: string) {
  const found = Array.from(field.options).find((item) => item.textContent?.includes(text));
  if (!found) throw new Error(text);
  return found;
}

function emailMessage(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return 'Informe o e-mail.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return 'Inclua um domínio válido.';
  return '';
}

function submit(fixture: ComponentFixture<SignupForm>) {
  root(fixture).querySelector('form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
}

async function type(fixture: ComponentFixture<SignupForm>, label: string, value: string) {
  const field = labeled(root(fixture), label) as HTMLInputElement;
  field.value = value;
  field.dispatchEvent(new Event('input'));
  await fixture.whenStable();
}
