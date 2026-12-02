import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TestBed } from '@angular/core/testing';
import { Button } from './button';
import { root } from './spec-utils';

const themeCss = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../../../tokens/src/theme.css'), 'utf8');

describe('theme', () => {
  let removeTheme: (() => void) | undefined;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Button] }).compileComponents();
    removeTheme = mountTheme(themeCss);
  });

  afterEach(() => {
    removeTheme?.();
  });

  it('uses the light palette until the dark class is set on the document', async () => {
    const fixture = TestBed.createComponent(Button);
    fixture.componentRef.setInput('label', 'Salvar');
    await fixture.whenStable();
    expect(readVar('--ob-primary')).toBe(declared(':root', '--ob-primary'));
    expect(readVar('--ob-surface')).toBe(declared(':root', '--ob-surface'));
    expect(readVar('--ob-foreground')).toBe(declared(':root', '--ob-foreground'));
    expect(getComputedStyle(document.documentElement).colorScheme).toBe('light');
    expect((root(fixture).querySelector('button') as HTMLButtonElement).disabled).toBe(false);
  });

  it('switches the semantic colors with the dark class and switches them back', () => {
    document.documentElement.classList.add('dark');
    expect(readVar('--ob-primary')).toBe(declared('\\.dark', '--ob-primary'));
    expect(readVar('--ob-surface')).toBe(declared('\\.dark', '--ob-surface'));
    expect(readVar('--ob-foreground')).toBe(declared('\\.dark', '--ob-foreground'));
    expect(readVar('--ob-primary')).not.toBe(declared(':root', '--ob-primary'));
    expect(getComputedStyle(document.documentElement).colorScheme).toBe('dark');

    document.documentElement.classList.remove('dark');
    expect(readVar('--ob-primary')).toBe(declared(':root', '--ob-primary'));
    expect(getComputedStyle(document.documentElement).colorScheme).toBe('light');
  });
});

function declared(selector: string, name: string) {
  const body = themeCss.match(new RegExp(`${selector}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
  const value = body.match(new RegExp(`${name}\\s*:\\s*([^;]+)`))?.[1]?.trim();
  if (!value) throw new Error(`Variável ${name} ausente em ${selector}`);
  return value;
}

function readVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function mountTheme(css: string) {
  document.querySelector('[data-orbe-theme]')?.remove();
  const style = document.createElement('style');
  style.dataset['orbeTheme'] = 'true';
  const light = css.match(/:root\s*\{[^}]*\}/)?.[0] ?? '';
  const dark = css.match(/\.dark\s*\{[^}]*\}/)?.[0] ?? '';
  style.textContent = `${light}\n${dark}`;
  document.head.appendChild(style);
  document.documentElement.classList.remove('dark');
  return () => {
    style.remove();
    document.documentElement.classList.remove('dark');
  };
}
