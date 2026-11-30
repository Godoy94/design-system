import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObSwitch from "./ObSwitch.vue";
const meta = { title: "Components/Switch", component: ObSwitch, tags: ["autodocs"], args: { label: "Notificações", description: "E-mail semanal", modelValue: true, disabled: false } } satisfies Meta<typeof ObSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => ({ components: { ObSwitch }, setup: () => ({ args }), template: `<ObSwitch v-bind="args" @update:model-value="args.modelValue = $event" />` }) };
