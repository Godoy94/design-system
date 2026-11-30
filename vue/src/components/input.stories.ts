import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObInput from "./ObInput.vue";
const meta = { title: "Components/Input", component: ObInput, tags: ["autodocs"], args: { label: "E-mail", modelValue: "", placeholder: "ana@estudio.dev", hint: "Usamos só para o recibo.", error: "", required: true, disabled: false, type: "email" } } satisfies Meta<typeof ObInput>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => ({ components: { ObInput }, setup: () => ({ args }), template: `<div class="max-w-sm"><ObInput v-bind="args" :error="args.error || undefined" @update:model-value="args.modelValue = $event" /></div>` }) };
