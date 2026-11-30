import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { paginate, sortRows, table, toggleSort, type DataColumn, type SortState } from '@orbe/tokens';

@Component({
  selector: 'ob-data-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="styles.wrap">
      <table [class]="styles.table">
        <caption [class]="styles.caption">{{ caption() }}</caption>
        <thead [class]="styles.head">
          <tr>
            @for (column of columns(); track column.key) {
              <th
                scope="col"
                [class]="styles.th + (column.align === 'right' ? ' ' + styles.thRight : '')"
                [attr.aria-sort]="ariaSort(column)"
              >
                @if (column.sortable) {
                  <button type="button" [class]="styles.sortButton" (click)="onSort(column.key)">
                    {{ column.header }}
                    <span aria-hidden="true">{{ indicator(column.key) }}</span>
                  </button>
                } @else {
                  {{ column.header }}
                }
              </th>
            }
          </tr>
        </thead>
        <tbody>
          @if (view().rows.length === 0) {
            <tr>
              <td [class]="styles.empty" [attr.colspan]="columns().length">Nenhum registro</td>
            </tr>
          } @else {
            @for (row of view().rows; track $index) {
              <tr class="hover:bg-surface-sunken/70">
                @for (column of columns(); track column.key) {
                  <td [class]="styles.td + (column.align === 'right' ? ' ' + styles.tdRight : '')">{{ cell(row, column.key) }}</td>
                }
              </tr>
            }
          }
        </tbody>
      </table>
      <div [class]="styles.footer">
        <p>{{ view().from }}–{{ view().to }} de {{ view().total }}</p>
        <nav aria-label="Paginação" class="flex gap-2">
          <button type="button" [class]="styles.pageButton" aria-label="Página anterior" [disabled]="view().page <= 1" (click)="page.update((value) => value - 1)">
            Anterior
          </button>
          <button type="button" [class]="styles.pageButton" aria-label="Próxima página" [disabled]="view().page >= view().pageCount" (click)="page.update((value) => value + 1)">
            Próxima
          </button>
        </nav>
      </div>
    </div>
  `,
})
export class DataTable {
  readonly columns = input.required<DataColumn[]>();
  readonly rows = input.required<readonly object[]>();
  readonly caption = input.required<string>();
  readonly pageSize = input(5);
  protected readonly styles = table;
  protected readonly sort = signal<SortState | null>(null);
  protected readonly page = signal(1);
  private readonly sorted = computed(() => sortRows(this.rows(), this.sort()));
  protected readonly view = computed(() => paginate(this.sorted(), this.page(), this.pageSize()));

  protected onSort(key: string) {
    this.sort.update((current) => toggleSort(current, key));
    this.page.set(1);
  }

  protected indicator(key: string) {
    const sort = this.sort();
    if (sort?.key !== key) return '↕';
    return sort.direction === 'asc' ? '↑' : '↓';
  }

  protected ariaSort(column: DataColumn) {
    if (!column.sortable) return null;
    const sort = this.sort();
    if (sort?.key !== column.key) return 'none';
    return sort.direction === 'asc' ? 'ascending' : 'descending';
  }

  protected cell(row: object, key: string) {
    return String((row as Record<string, unknown>)[key] ?? '');
  }
}
