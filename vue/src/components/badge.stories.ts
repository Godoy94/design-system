import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObBadge from "./ObBadge.vue";
const meta = { title: "Components/Badge", component: ObBadge, tags: ["autodocs"], args: { label: "Ativo", variant: "success" }, argTypes: { variant: { control: "select", options: ["neutral", "primary", "success", "warning", "danger"] } } } satisfies Meta<typeof ObBadge>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
