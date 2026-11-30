import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./display";

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { label: "Ativo", variant: "success" },
  argTypes: { variant: { control: "select", options: ["neutral", "primary", "success", "warning", "danger"] } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
