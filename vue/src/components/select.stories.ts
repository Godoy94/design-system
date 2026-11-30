import { planChoices } from "@orbe/tokens";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObSelect from "./ObSelect.vue";
const meta = { title: "Components/Select", component: ObSelect, tags: ["autodocs"], args: { label: "Plano", options: planChoices, modelValue: "", placeholder: "Escolha um plano", hint: "O plano Sul está esgotado.", error: "", required: false, disabled: false } } satisfies Meta<typeof ObSelect>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => ({ components: { ObSelect }, setup: () => ({ args }), template: `<div class="max-w-sm"><ObSelect v-bind="args" :error="args.error || undefined" @update:model-value="args.modelValue = $event" /></div>` }) };
