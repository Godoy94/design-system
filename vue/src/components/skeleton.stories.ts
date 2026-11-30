import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObSkeleton from "./ObSkeleton.vue";
const meta = { title: "Components/Skeleton", component: ObSkeleton, tags: ["autodocs"], args: { variant: "rectangular", height: 96, width: "100%" }, argTypes: { variant: { control: "select", options: ["text", "circular", "rectangular"] } } } satisfies Meta<typeof ObSkeleton>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => ({ components: { ObSkeleton }, setup: () => ({ args }), template: `<div class="w-64"><ObSkeleton v-bind="args" /></div>` }) };
