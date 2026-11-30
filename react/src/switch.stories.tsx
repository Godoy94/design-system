import type { Meta, StoryObj } from "@storybook/react-vite";
import { Switch } from "./fields";

const meta = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: { label: "Notificações", description: "E-mail semanal", defaultChecked: true, disabled: false },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
