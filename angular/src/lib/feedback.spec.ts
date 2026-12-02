import { TestBed } from '@angular/core/testing';
import { alert as alertStyles, type FeedbackVariant } from '@orbe/tokens';
import { Alert, ToastService, Toaster } from './feedback';
import { hasClasses, named, root } from './spec-utils';

const alertRoles: Array<[FeedbackVariant, string, string]> = [
  ['info', 'status', alertStyles.variant.info],
  ['success', 'status', alertStyles.variant.success],
  ['warning', 'alert', alertStyles.variant.warning],
  ['danger', 'alert', alertStyles.variant.danger],
];

describe('Alert', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Alert] }).compileComponents();
  });

  it.each(alertRoles)('renders %s with role %s', async (variant, role, className) => {
    const fixture = TestBed.createComponent(Alert);
    fixture.componentRef.setInput('title', 'Aviso');
    fixture.componentRef.setInput('variant', variant);
    await fixture.whenStable();
    const node = root(fixture).querySelector(`[role="${role}"]`);
    expect(node?.textContent).toContain('Aviso');
    expect(node && hasClasses(node, className)).toBe(true);
    expect(root(fixture).querySelector('[aria-label="Fechar alerta"]')).toBeNull();
  });

  it('emits dismissed from the close button', async () => {
    const fixture = TestBed.createComponent(Alert);
    fixture.componentRef.setInput('title', 'Falhou');
    fixture.componentRef.setInput('variant', 'danger');
    fixture.componentRef.setInput('dismissible', true);
    let dismissed = false;
    fixture.componentInstance.dismissed.subscribe(() => {
      dismissed = true;
    });
    await fixture.whenStable();
    (root(fixture).querySelector('[aria-label="Fechar alerta"]') as HTMLButtonElement).click();
    expect(dismissed).toBe(true);
  });
});

describe('Toast', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Toaster] }).compileComponents();
    TestBed.inject(ToastService).toasts.set([]);
  });

  it('pushes a toast and removes only the one that was dismissed', async () => {
    const service = TestBed.inject(ToastService);
    service.push({ title: 'Enviado', description: 'Ok', variant: 'success' });
    service.push({ title: 'Falhou', variant: 'danger' });
    const fixture = TestBed.createComponent(Toaster);
    await fixture.whenStable();
    expect(root(fixture).querySelector('[aria-label="Notificações"]')).toBeTruthy();
    expect(root(fixture).querySelector('[role="status"]')?.textContent).toContain('Enviado');
    expect(root(fixture).querySelector('[role="status"]')?.textContent).toContain('Ok');
    const danger = root(fixture).querySelector('[role="alert"]') as HTMLElement;
    expect(danger.textContent).toContain('Falhou');
    named(danger, 'button', 'Fechar alerta').click();
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="alert"]')).toBeNull();
    expect(root(fixture).querySelector('[role="status"]')?.textContent).toContain('Enviado');
  });
});
