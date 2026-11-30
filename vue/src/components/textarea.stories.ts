import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObTextarea from "./ObTextarea.vue";
const meta = { title: "Components/Textarea", component: ObTextarea, tags: ["autodocs"], args: { label: "Resumo", modelValue: "", placeholder: "O que este projeto guarda?", hint: "Até 280 caracteres.", rows: 4, error: "", required: false, disabled: false } } satisfies Meta<typeof ObTextarea>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => ({ components: { ObTextarea }, setup: () => ({ args }), template: `<div class="max-w-sm"><ObTextarea v-bind="args" :error="args.error || undefined" @update:model-value="args.modelValue = $event" /></div>` }) };
