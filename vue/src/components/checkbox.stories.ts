import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObCheckbox from "./ObCheckbox.vue";
const meta = { title: "Components/Checkbox", component: ObCheckbox, tags: ["autodocs"], args: { label: "Aceito os termos", description: "Você pode revisar a qualquer momento.", modelValue: false, disabled: false, indeterminate: false } } satisfies Meta<typeof ObCheckbox>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => ({ components: { ObCheckbox }, setup: () => ({ args }), template: `<ObCheckbox v-bind="args" @update:model-value="args.modelValue = $event" />` }) };
