import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { ref } from "vue";
import ObButton from "./ObButton.vue";
import ObModal from "./ObModal.vue";
const meta = { title: "Components/Modal", component: ObModal, tags: ["autodocs"], args: { open: false, title: "Arquivar projeto", description: "Essa ação pode ser desfeita." } } satisfies Meta<typeof ObModal>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => ({ components: { ObButton, ObModal }, setup: () => ({ args, open: ref(false) }), template: `<ObButton label="Abrir diálogo" @click="open = true" /><ObModal :open="open" :title="args.title" :description="args.description" @update:open="open = $event"><p>O projeto sai da vista principal. Você pode restaurá-lo pelo arquivo.</p><template #footer><ObButton label="Confirmar" @click="open = false" /></template></ObModal>` }) };
