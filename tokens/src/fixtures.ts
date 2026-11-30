import type { Choice, DataColumn, MenuItem, ProjectRow, TabItem } from "./types";

export const projectColumns: DataColumn[] = [
  { key: "name", header: "Projeto", sortable: true },
  { key: "area", header: "Área", sortable: true },
  { key: "status", header: "Status", sortable: true },
  { key: "progress", header: "Progresso", sortable: true, align: "right" },
];

export const projectRows: ProjectRow[] = [
  { name: "Atlas", area: "Pesquisa", status: "Ativo", progress: 82 },
  { name: "Bruma", area: "Editorial", status: "Revisão", progress: 47 },
  { name: "Cais", area: "Produto", status: "Ativo", progress: 65 },
  { name: "Duna", area: "Marca", status: "Pausado", progress: 20 },
  { name: "Estuário", area: "Pesquisa", status: "Ativo", progress: 91 },
  { name: "Farol", area: "Produto", status: "Revisão", progress: 58 },
  { name: "Gale", area: "Editorial", status: "Ativo", progress: 33 },
];

export const planChoices: Choice[] = [
  { value: "norte", label: "Norte — estudo" },
  { value: "leste", label: "Leste — estúdio" },
  { value: "sul", label: "Sul — arquivo", disabled: true },
];

export const themeChoices: Choice[] = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" },
  { value: "system", label: "Sistema" },
];

export const accountTabs: TabItem[] = [
  { id: "perfil", label: "Perfil", content: "Nome público, pronome e o papel que aparece nos projetos." },
  { id: "equipe", label: "Equipe", content: "Convites pendentes e quem pode editar o arquivo." },
  { id: "plano", label: "Plano", content: "O plano Leste inclui três ambientes e histórico de 90 dias.", disabled: false },
];

export const actionItems: MenuItem[] = [
  { id: "edit", label: "Editar", icon: "search" },
  { id: "duplicate", label: "Duplicar", icon: "plus" },
  { id: "archive", label: "Arquivar", disabled: true, icon: "check" },
  { id: "delete", label: "Excluir", danger: true, icon: "trash" },
];
