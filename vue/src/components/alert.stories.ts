import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObAlert from "./ObAlert.vue";
const meta = { title: "Components/Alert", component: ObAlert, tags: ["autodocs"], args: { title: "Revisão pendente", variant: "warning", dismissible: true }, argTypes: { variant: { control: "select", options: ["info", "success", "warning", "danger"] } } } satisfies Meta<typeof ObAlert>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => ({ components: { ObAlert }, setup: () => ({ args }), template: `<div class="max-w-lg"><ObAlert v-bind="args">Dois arquivos ainda não têm descrição.</ObAlert></div>` }) };
