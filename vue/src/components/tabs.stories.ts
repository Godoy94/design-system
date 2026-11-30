import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObTabs from "./ObTabs.vue";
const meta = { title: "Components/Tabs", component: ObTabs, tags: ["autodocs"], args: { items: [{ id: "perfil", label: "Perfil", content: "Nome público e papel." }, { id: "equipe", label: "Equipe", content: "Convites e permissões." }, { id: "plano", label: "Plano", content: "Ambientes incluídos." }] } } satisfies Meta<typeof ObTabs>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
