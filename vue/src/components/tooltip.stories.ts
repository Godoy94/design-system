import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObButton from "./ObButton.vue";
import ObTooltip from "./ObTooltip.vue";
const meta = { title: "Components/Tooltip", component: ObTooltip, tags: ["autodocs"], args: { content: "Salvo na nuvem há 2 minutos", placement: "top" }, argTypes: { placement: { control: "select", options: ["top", "bottom", "left", "right"] } } } satisfies Meta<typeof ObTooltip>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => ({ components: { ObButton, ObTooltip }, setup: () => ({ args }), template: `<div class="p-16"><ObTooltip :content="args.content" :placement="args.placement"><ObButton label="Passar o mouse" variant="outline" /></ObTooltip></div>` }) };
