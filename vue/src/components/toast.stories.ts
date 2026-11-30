import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObButton from "./ObButton.vue";
import ObToaster from "./ObToaster.vue";
import { useToast } from "./toast";
const meta = { title: "Components/Toast", component: ObToaster, tags: ["autodocs"] } satisfies Meta<typeof ObToaster>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: () => ({ components: { ObButton, ObToaster }, setup: () => ({ push: useToast().push }), template: `<ObButton label="Mostrar toast" @click="push({ title: 'Convite enviado', description: 'A pessoa recebe um e-mail em instantes.', variant: 'success' })" /><ObToaster />` }) };
