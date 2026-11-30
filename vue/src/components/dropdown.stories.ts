import { actionItems } from "@orbe/tokens";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObDropdownMenu from "./ObDropdownMenu.vue";
const meta = { title: "Components/Dropdown", component: ObDropdownMenu, tags: ["autodocs"], args: { label: "Ações", items: actionItems } } satisfies Meta<typeof ObDropdownMenu>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
