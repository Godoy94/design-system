import type { Meta, StoryObj } from "@storybook/vue3-vite";
import Showcase from "./Showcase.vue";

const meta = {
  title: "Overview/Biblioteca",
  component: Showcase,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Showcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  name: "Padrão",
  render: () => ({
    components: { Showcase },
    template: `<main class="min-h-screen px-6 py-10"><Showcase /></main>`,
  }),
};
