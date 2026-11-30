import { projectColumns, projectRows } from "@orbe/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DataTable } from "./data-table";

const meta = {
  title: "Components/Table",
  component: DataTable,
  tags: ["autodocs"],
  args: { columns: projectColumns, rows: projectRows, caption: "Projetos do estúdio", pageSize: 4 },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
