import { projectColumns, type DataColumn } from "@orbe/tokens";
import { fireEvent, render, screen } from "@testing-library/vue";
import { describe, expect, it } from "vitest";
import ObDataTable from "./components/ObDataTable.vue";

const rows = [
  { name: "Gale", area: "Editorial", status: "Ativo", progress: 33 },
  { name: "Atlas", area: "Pesquisa", status: "Revisão", progress: 82 },
  { name: "Bruma", area: "Marca", status: "Pausado", progress: 2 },
];

describe("DataTable", () => {
  it("names the table from the caption and shows every row on one page", () => {
    render(ObDataTable, { props: { columns: projectColumns, rows, caption: "Projetos" } });
    expect(screen.getByRole("table", { name: "Projetos" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Gale" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Atlas" })).toBeInTheDocument();
    expect(screen.getByRole("cell", { name: "Bruma" })).toBeInTheDocument();
    expect(screen.getByText("1–3 de 3")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Página anterior" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Próxima página" })).toBeDisabled();
    expect(screen.getByRole("navigation", { name: "Paginação" })).toBeInTheDocument();
  });

  it("sorts text and numbers, announces aria-sort and returns to the first page", async () => {
    render(ObDataTable, { props: { columns: projectColumns, rows, caption: "Projetos", pageSize: 1 } });
    const project = screen.getByRole("columnheader", { name: "Projeto" });
    const progress = screen.getByRole("columnheader", { name: "Progresso" });
    expect(project).toHaveAttribute("aria-sort", "none");
    expect(screen.getByRole("cell", { name: "Gale" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Página anterior" })).toBeDisabled();

    await fireEvent.click(screen.getByRole("button", { name: "Próxima página" }));
    expect(screen.getByRole("cell", { name: "Atlas" })).toBeInTheDocument();
    expect(screen.getByText("2–2 de 3")).toBeInTheDocument();

    await fireEvent.click(screen.getByRole("button", { name: "Projeto" }));
    expect(project).toHaveAttribute("aria-sort", "ascending");
    expect(screen.getByRole("cell", { name: "Atlas" })).toBeInTheDocument();
    expect(screen.getByText("1–1 de 3")).toBeInTheDocument();
    await fireEvent.click(screen.getByRole("button", { name: "Projeto" }));
    expect(project).toHaveAttribute("aria-sort", "descending");
    expect(screen.getByRole("cell", { name: "Gale" })).toBeInTheDocument();
    await fireEvent.click(screen.getByRole("button", { name: "Projeto" }));
    expect(project).toHaveAttribute("aria-sort", "ascending");

    await fireEvent.click(screen.getByRole("button", { name: "Progresso" }));
    expect(progress).toHaveAttribute("aria-sort", "ascending");
    expect(project).toHaveAttribute("aria-sort", "none");
    expect(screen.getByRole("cell", { name: "Bruma" })).toBeInTheDocument();
    await fireEvent.click(screen.getByRole("button", { name: "Próxima página" }));
    await fireEvent.click(screen.getByRole("button", { name: "Próxima página" }));
    expect(screen.getByRole("cell", { name: "Atlas" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Próxima página" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Página anterior" })).toBeEnabled();
  });

  it("leaves a non-sortable column without a button", () => {
    const columns: DataColumn[] = [
      { key: "name", header: "Projeto", sortable: true },
      { key: "area", header: "Área" },
    ];
    render(ObDataTable, { props: { columns, rows, caption: "Projetos" } });
    const area = screen.getByRole("columnheader", { name: "Área" });
    expect(area).not.toHaveAttribute("aria-sort");
    expect(area.querySelector("button")).toBeNull();
  });

  it("shows an empty state and disables both page buttons", () => {
    render(ObDataTable, { props: { columns: projectColumns, rows: [], caption: "Projetos" } });
    expect(screen.getByText("Nenhum registro")).toBeInTheDocument();
    expect(screen.getByText("0–0 de 0")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Página anterior" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Próxima página" })).toBeDisabled();
  });
});
