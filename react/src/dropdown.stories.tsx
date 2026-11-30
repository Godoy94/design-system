import { actionItems } from "@orbe/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DropdownMenu } from "./overlays";

const meta = {
  title: "Components/Dropdown",
  component: DropdownMenu,
  tags: ["autodocs"],
  args: { label: "Ações", items: actionItems },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
