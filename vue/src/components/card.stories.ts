import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObButton from "./ObButton.vue";
import ObCard from "./ObCard.vue";
const meta = { title: "Components/Card", component: ObCard, tags: ["autodocs"] } satisfies Meta<typeof ObCard>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: () => ({ components: { ObCard, ObButton }, template: `<div class="max-w-md"><ObCard><template #title>Plano Leste</template><template #description>Três ambientes e histórico de 90 dias.</template>Inclui comentários, arquivo e revisão.<template #footer><ObButton label="Assinar" /></template></ObCard></div>` }) };
