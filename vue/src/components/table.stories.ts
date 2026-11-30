import { projectColumns, projectRows } from "@orbe/tokens";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObDataTable from "./ObDataTable.vue";
const meta = { title: "Components/Table", component: ObDataTable, tags: ["autodocs"], args: { columns: projectColumns, rows: projectRows, caption: "Projetos do estúdio", pageSize: 4 } } satisfies Meta<typeof ObDataTable>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
