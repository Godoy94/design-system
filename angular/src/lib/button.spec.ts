import { ComponentFixture, TestBed } from '@angular/core/testing';
import { button, type ButtonSize, type ButtonVariant } from '@orbe/tokens';
import { Button } from './button';
import { hasClasses, root } from './spec-utils';

const variants: ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost', 'danger'];
const sizes: ButtonSize[] = ['sm', 'md', 'lg'];

describe('Button', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Button] }).compileComponents();
  });

  it.each(variants)('applies the %s variant classes', async (variant) => {
    const fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Salvar');
    fixture.componentRef.setInput('variant', variant);
    await fixture.whenStable();
    expect(hasClasses(buttonOf(fixture), button.variant[variant])).toBe(true);
  });

  it.each(sizes)('applies the %s size', async (size) => {
    const fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Salvar');
    fixture.componentRef.setInput('size', size);
    await fixture.whenStable();
    expect(hasClasses(buttonOf(fixture), button.size[size])).toBe(true);
  });

  it('defaults to a primary button that does not submit the form', async () => {
    const fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Salvar');
    await fixture.whenStable();
    const control = buttonOf(fixture);
    expect(control.type).toBe('button');
    expect(hasClasses(control, button.variant.primary)).toBe(true);
    expect(hasClasses(control, button.size.md)).toBe(true);
    expect(control.disabled).toBe(false);
    expect(control.hasAttribute('aria-busy')).toBe(false);
  });

  it('can submit a form', async () => {
    const fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Enviar');
    fixture.componentRef.setInput('type', 'submit');
    await fixture.whenStable();
    expect(buttonOf(fixture).type).toBe('submit');
  });

  it('places the icon before or after the label', async () => {
    const fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Seguir');
    fixture.componentRef.setInput('icon', 'arrow-right');
    await fixture.whenStable();
    expect(nodes(buttonOf(fixture))).toEqual(['ob-icon', 'Seguir']);
    expect(buttonOf(fixture).querySelector('ob-icon svg')).toBeTruthy();
    fixture.componentRef.setInput('iconPosition', 'end');
    await fixture.whenStable();
    expect(nodes(buttonOf(fixture))).toEqual(['Seguir', 'ob-icon']);
  });

  it('does not take focus or emit a click while disabled', async () => {
    const fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Salvar');
    fixture.componentRef.setInput('disabled', true);
    let clicks = 0;
    fixture.componentInstance.clicked.subscribe(() => {
      clicks += 1;
    });
    await fixture.whenStable();
    const control = buttonOf(fixture);
    expect(control.disabled).toBe(true);
    control.focus();
    expect(document.activeElement).not.toBe(control);
    control.click();
    expect(clicks).toBe(0);
  });

  it('replaces the icon with a spinner and ignores clicks while loading', async () => {
    const fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Salvar');
    fixture.componentRef.setInput('icon', 'check');
    fixture.componentRef.setInput('loading', true);
    let clicks = 0;
    fixture.componentInstance.clicked.subscribe(() => {
      clicks += 1;
    });
    await fixture.whenStable();
    const control = buttonOf(fixture);
    expect(control.disabled).toBe(true);
    expect(control.getAttribute('aria-busy')).toBe('true');
    expect(control.querySelectorAll('svg')).toHaveLength(1);
    expect(control.querySelector('svg')?.classList.contains('animate-spin')).toBe(true);
    control.click();
    expect(clicks).toBe(0);
  });
});

function buttonOf(fixture: ComponentFixture<Button>) {
  return root(fixture).querySelector('button') as HTMLButtonElement;
}

function nodes(element: HTMLElement) {
  return Array.from(element.childNodes)
    .map((node) => (node.nodeType === Node.TEXT_NODE ? node.textContent?.trim() : node.nodeName.toLowerCase()))
    .filter((node) => node && node !== '#comment');
}
