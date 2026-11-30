import { themeChoices } from "@orbe/tokens";
import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObRadioGroup from "./ObRadioGroup.vue";
const meta = { title: "Components/Radio", component: ObRadioGroup, tags: ["autodocs"], args: { label: "Tema do arquivo", options: themeChoices, modelValue: "light", name: "tema-story", disabled: false, error: "" } } satisfies Meta<typeof ObRadioGroup>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => ({ components: { ObRadioGroup }, setup: () => ({ args }), template: `<ObRadioGroup v-bind="args" :error="args.error || undefined" @update:model-value="args.modelValue = $event" />` }) };
