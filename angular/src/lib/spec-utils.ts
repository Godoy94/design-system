import type { ComponentFixture } from '@angular/core/testing';

export function root(fixture: ComponentFixture<unknown>) {
  return fixture.nativeElement as HTMLElement;
}

export function named(scope: ParentNode, selector: string, text: string) {
  const found = Array.from(scope.querySelectorAll<HTMLElement>(selector)).find((element) =>
    normalize(element.getAttribute('aria-label') || element.textContent || '').includes(text),
  );
  if (!found) throw new Error(`Não achei ${selector} com "${text}"`);
  return found;
}

export function labeled(scope: ParentNode, text: string) {
  const label = Array.from(scope.querySelectorAll('label')).find((element) => normalize(element.textContent || '').includes(text));
  const id = label?.getAttribute('for');
  const field = id ? scope.querySelector<HTMLElement>(`[id="${id}"]`) : null;
  if (!field) throw new Error(`Não achei o campo "${text}"`);
  return field;
}

function normalize(value: string) {
  return value.replace(/\s+/g, ' ').trim();
}

export function hasClasses(element: Element, classes: string) {
  return classes.split(/\s+/).every((token) => element.classList.contains(token));
}
