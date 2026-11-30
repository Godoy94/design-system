import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./display";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  args: { variant: "rectangular", height: 96, width: "100%" },
  argTypes: { variant: { control: "select", options: ["text", "circular", "rectangular"] } },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => <div className="w-64"><Skeleton {...args} /></div> };
