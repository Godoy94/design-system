import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { avatar, badge, skeleton, spinner, type BadgeVariant, type SkeletonVariant } from '@orbe/tokens';
import { Avatar, Badge, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Skeleton, Spinner } from './display';
import { hasClasses, root } from './spec-utils';

@Component({
  imports: [Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter],
  template: `
    <ob-card>
      <ob-card-header>
        <ob-card-title>Plano</ob-card-title>
        <ob-card-description>Estúdio</ob-card-description>
      </ob-card-header>
      <ob-card-content>Três ambientes.</ob-card-content>
      <ob-card-footer>Rodapé</ob-card-footer>
    </ob-card>
  `,
})
class CardHost {}

const badgeVariants: BadgeVariant[] = ['neutral', 'primary', 'success', 'warning', 'danger'];
const skeletonVariants: SkeletonVariant[] = ['text', 'circular', 'rectangular'];

describe('Badge', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Badge] }).compileComponents();
  });

  it.each(badgeVariants)('renders the %s variant', async (variant) => {
    const fixture = TestBed.createComponent(Badge);
    fixture.componentRef.setInput('label', 'Ativo');
    fixture.componentRef.setInput('variant', variant);
    await fixture.whenStable();
    const chip = root(fixture).querySelector('span');
    expect(chip?.textContent).toContain('Ativo');
    expect(chip && hasClasses(chip, badge.variant[variant])).toBe(true);
  });
});

describe('Card', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [CardHost] }).compileComponents();
  });

  it('renders title, description, body and footer', async () => {
    const fixture = TestBed.createComponent(CardHost);
    await fixture.whenStable();
    expect(root(fixture).querySelector('h3')?.textContent).toContain('Plano');
    expect(root(fixture).textContent).toContain('Estúdio');
    expect(root(fixture).textContent).toContain('Três ambientes.');
    expect(root(fixture).textContent).toContain('Rodapé');
  });
});

describe('Avatar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Avatar] }).compileComponents();
  });

  it('builds initials and lets the caller override them', async () => {
    const fixture = TestBed.createComponent(Avatar);
    fixture.componentRef.setInput('alt', 'Orbe Design');
    await fixture.whenStable();
    const figure = root(fixture).querySelector('[role="img"]') as HTMLElement;
    expect(figure.getAttribute('aria-label')).toBe('Orbe Design');
    expect(figure.textContent).toContain('OD');
    fixture.componentRef.setInput('initials', 'GG');
    fixture.componentRef.setInput('size', 'lg');
    await fixture.whenStable();
    expect(figure.textContent).toContain('GG');
    expect(hasClasses(figure, avatar.size.lg)).toBe(true);
  });

  it('falls back to initials when the image fails, and uses a question mark for a blank name', async () => {
    const fixture = TestBed.createComponent(Avatar);
    fixture.componentRef.setInput('alt', 'Orbe Design');
    fixture.componentRef.setInput('src', 'https://example.invalid/avatar.png');
    fixture.componentRef.setInput('size', 'sm');
    await fixture.whenStable();
    const figure = root(fixture).querySelector('[role="img"]') as HTMLElement;
    expect(hasClasses(figure, avatar.size.sm)).toBe(true);
    const image = figure.querySelector('img') as HTMLImageElement;
    expect(image.getAttribute('alt')).toBe('');
    image.dispatchEvent(new Event('error'));
    await fixture.whenStable();
    expect(figure.querySelector('img')).toBeNull();
    expect(figure.textContent).toContain('OD');
    fixture.componentRef.setInput('alt', '   ');
    fixture.componentRef.setInput('src', '');
    await fixture.whenStable();
    expect(root(fixture).textContent).toContain('?');
  });
});

describe('Spinner', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Spinner] }).compileComponents();
  });

  it('exposes the label to assistive tech and sizes the graphic', async () => {
    const fixture = TestBed.createComponent(Spinner);
    await fixture.whenStable();
    expect(root(fixture).querySelector('[role="status"]')?.textContent).toContain('Carregando');
    fixture.componentRef.setInput('size', 'lg');
    fixture.componentRef.setInput('label', 'Sincronizando');
    await fixture.whenStable();
    const status = root(fixture).querySelector('[role="status"]') as HTMLElement;
    expect(status.textContent).toContain('Sincronizando');
    const graphic = status.querySelector('svg');
    expect(graphic?.classList.contains('animate-spin')).toBe(true);
    expect(graphic?.getAttribute('class')).toContain(spinner.size.lg);
    expect(graphic?.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('Skeleton', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Skeleton] }).compileComponents();
  });

  it.each(skeletonVariants)('renders the %s shape without a name', async (variant) => {
    const fixture = TestBed.createComponent(Skeleton);
    fixture.componentRef.setInput('variant', variant);
    fixture.componentRef.setInput('width', 48);
    fixture.componentRef.setInput('height', variant === 'text' ? 16 : 48);
    await fixture.whenStable();
    const bone = root(fixture).querySelector('[aria-hidden="true"]') as HTMLElement;
    expect(hasClasses(bone, skeleton.variant[variant])).toBe(true);
    expect(bone.style.width).toBe('48px');
    expect(root(fixture).querySelector('[role="img"]')).toBeNull();
  });
});
