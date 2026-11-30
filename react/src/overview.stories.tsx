import type { Meta, StoryObj } from "@storybook/react-vite";
import { Showcase } from "./showcase";

const meta = {
  title: "Overview/Biblioteca",
  component: Showcase,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Showcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {
  name: "Padrão",
  render: () => (
    <main className="min-h-screen px-6 py-10">
      <Showcase />
    </main>
  ),
};
