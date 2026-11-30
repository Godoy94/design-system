import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs } from "./overlays";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: {
    items: [
      { id: "perfil", label: "Perfil", content: "Nome público e papel." },
      { id: "equipe", label: "Equipe", content: "Convites e permissões." },
      { id: "plano", label: "Plano", content: "Ambientes incluídos." },
    ],
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
