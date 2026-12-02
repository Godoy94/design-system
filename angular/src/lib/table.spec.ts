import { TestBed } from '@angular/core/testing';
import { projectColumns, type DataColumn } from '@orbe/tokens';
import { DataTable } from './data-table';
import { named, root } from './spec-utils';

const rows = [
  { name: 'Gale', area: 'Editorial', status: 'Ativo', progress: 33 },
  { name: 'Atlas', area: 'Pesquisa', status: 'Revisão', progress: 82 },
  { name: 'Bruma', area: 'Marca', status: 'Pausado', progress: 2 },
];

describe('DataTable', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [DataTable] }).compileComponents();
  });

  it('names the table from the caption and shows every row on one page', async () => {
    const fixture = TestBed.createComponent(DataTable);
    fixture.componentRef.setInput('columns', projectColumns);
    fixture.componentRef.setInput('rows', rows);
    fixture.componentRef.setInput('caption', 'Projetos');
    await fixture.whenStable();
    expect(root(fixture).querySelector('caption')?.textContent).toContain('Projetos');
    expect(hasCell(fixture, 'Gale')).toBe(true);
    expect(hasCell(fixture, 'Atlas')).toBe(true);
    expect(hasCell(fixture, 'Bruma')).toBe(true);
    expect(root(fixture).textContent).toContain('1–3 de 3');
    expect((named(root(fixture), 'button', 'Página anterior') as HTMLButtonElement).disabled).toBe(true);
    expect((named(root(fixture), 'button', 'Próxima página') as HTMLButtonElement).disabled).toBe(true);
    expect(root(fixture).querySelector('nav')?.getAttribute('aria-label')).toBe('Paginação');
  });

  it('sorts text and numbers, announces aria-sort and returns to the first page', async () => {
    const fixture = TestBed.createComponent(DataTable);
    fixture.componentRef.setInput('columns', projectColumns);
    fixture.componentRef.setInput('rows', rows);
    fixture.componentRef.setInput('caption', 'Projetos');
    fixture.componentRef.setInput('pageSize', 1);
    await fixture.whenStable();
    const project = header(fixture, 'Projeto');
    const progress = header(fixture, 'Progresso');
    expect(project.getAttribute('aria-sort')).toBe('none');
    expect(hasCell(fixture, 'Gale')).toBe(true);
    expect((named(root(fixture), 'button', 'Página anterior') as HTMLButtonElement).disabled).toBe(true);

    (named(root(fixture), 'button', 'Próxima página') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(hasCell(fixture, 'Atlas')).toBe(true);
    expect(root(fixture).textContent).toContain('2–2 de 3');

    (named(root(fixture), 'button', 'Projeto') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(project.getAttribute('aria-sort')).toBe('ascending');
    expect(hasCell(fixture, 'Atlas')).toBe(true);
    expect(root(fixture).textContent).toContain('1–1 de 3');
    (named(root(fixture), 'button', 'Projeto') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(project.getAttribute('aria-sort')).toBe('descending');
    expect(hasCell(fixture, 'Gale')).toBe(true);
    (named(root(fixture), 'button', 'Projeto') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(project.getAttribute('aria-sort')).toBe('ascending');

    (named(root(fixture), 'button', 'Progresso') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(progress.getAttribute('aria-sort')).toBe('ascending');
    expect(project.getAttribute('aria-sort')).toBe('none');
    expect(hasCell(fixture, 'Bruma')).toBe(true);
    (named(root(fixture), 'button', 'Próxima página') as HTMLButtonElement).click();
    (named(root(fixture), 'button', 'Próxima página') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(hasCell(fixture, 'Atlas')).toBe(true);
    expect((named(root(fixture), 'button', 'Próxima página') as HTMLButtonElement).disabled).toBe(true);
    expect((named(root(fixture), 'button', 'Página anterior') as HTMLButtonElement).disabled).toBe(false);
  });

  it('leaves a non-sortable column without a button', async () => {
    const columns: DataColumn[] = [
      { key: 'name', header: 'Projeto', sortable: true },
      { key: 'area', header: 'Área' },
    ];
    const fixture = TestBed.createComponent(DataTable);
    fixture.componentRef.setInput('columns', columns);
    fixture.componentRef.setInput('rows', rows);
    fixture.componentRef.setInput('caption', 'Projetos');
    await fixture.whenStable();
    const area = header(fixture, 'Área');
    expect(area.hasAttribute('aria-sort')).toBe(false);
    expect(area.querySelector('button')).toBeNull();
  });

  it('shows an empty state and disables both page buttons', async () => {
    const fixture = TestBed.createComponent(DataTable);
    fixture.componentRef.setInput('columns', projectColumns);
    fixture.componentRef.setInput('rows', []);
    fixture.componentRef.setInput('caption', 'Projetos');
    await fixture.whenStable();
    expect(root(fixture).textContent).toContain('Nenhum registro');
    expect(root(fixture).textContent).toContain('0–0 de 0');
    expect((named(root(fixture), 'button', 'Página anterior') as HTMLButtonElement).disabled).toBe(true);
    expect((named(root(fixture), 'button', 'Próxima página') as HTMLButtonElement).disabled).toBe(true);
  });
});

function hasCell(fixture: { nativeElement: unknown }, text: string) {
  return Array.from(root(fixture as never).querySelectorAll('td')).some((cell) => cell.textContent?.trim() === text);
}

function header(fixture: { nativeElement: unknown }, text: string) {
  const found = Array.from(root(fixture as never).querySelectorAll('th')).find((cell) => cell.textContent?.includes(text));
  if (!found) throw new Error(text);
  return found;
}
