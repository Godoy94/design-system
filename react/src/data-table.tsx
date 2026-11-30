import { paginate, sortRows, table, toggleSort, type DataColumn, type SortState } from "@orbe/tokens";
import { useMemo, useState } from "react";

export function DataTable<T extends object>({
  columns,
  rows,
  caption,
  pageSize = 5,
}: {
  columns: DataColumn[];
  rows: readonly T[];
  caption: string;
  pageSize?: number;
}) {
  const [sort, setSort] = useState<SortState | null>(null);
  const [page, setPage] = useState(1);
  const sorted = useMemo(() => sortRows(rows, sort), [rows, sort]);
  const view = useMemo(() => paginate(sorted, page, pageSize), [sorted, page, pageSize]);

  return (
    <div className={table.wrap}>
      <table className={table.table}>
        <caption className={table.caption}>{caption}</caption>
        <thead className={table.head}>
          <tr>
            {columns.map((column) => {
              const active = sort?.key === column.key ? sort.direction : null;
              const align = column.align === "right" ? table.thRight : "";
              return (
                <th
                  key={column.key}
                  scope="col"
                  className={`${table.th} ${align}`}
                  aria-sort={column.sortable ? (active === "asc" ? "ascending" : active === "desc" ? "descending" : "none") : undefined}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      className={`${table.sortButton} ${align}`}
                      onClick={() => {
                        setSort((current) => toggleSort(current, column.key));
                        setPage(1);
                      }}
                    >
                      {column.header}
                      <span aria-hidden="true">{active === "asc" ? "↑" : active === "desc" ? "↓" : "↕"}</span>
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {view.rows.length === 0 ? (
            <tr>
              <td className={table.empty} colSpan={columns.length}>
                Nenhum registro
              </td>
            </tr>
          ) : (
            view.rows.map((row, index) => (
              <tr key={index} className="hover:bg-surface-sunken/70">
                {columns.map((column) => (
                  <td key={column.key} className={`${table.td} ${column.align === "right" ? table.tdRight : ""}`}>
                    {String((row as Record<string, unknown>)[column.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div className={table.footer}>
        <p>
          {view.from}–{view.to} de {view.total}
        </p>
        <nav aria-label="Paginação" className="flex gap-2">
          <button type="button" className={table.pageButton} aria-label="Página anterior" disabled={view.page <= 1} onClick={() => setPage((current) => current - 1)}>
            Anterior
          </button>
          <button
            type="button"
            className={table.pageButton}
            aria-label="Próxima página"
            disabled={view.page >= view.pageCount}
            onClick={() => setPage((current) => current + 1)}
          >
            Próxima
          </button>
        </nav>
      </div>
    </div>
  );
}
