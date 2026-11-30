import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObSpinner from "./ObSpinner.vue";
const meta = { title: "Components/Spinner", component: ObSpinner, tags: ["autodocs"], args: { size: "lg", label: "Carregando projetos" }, argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } } } satisfies Meta<typeof ObSpinner>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
