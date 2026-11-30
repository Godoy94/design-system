import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Tooltip } from "./overlays";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  args: { content: "Salvo na nuvem há 2 minutos", placement: "top" },
  argTypes: { placement: { control: "select", options: ["top", "bottom", "left", "right"] } },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  render: (args) => (
    <div className="p-16">
      <Tooltip content={args.content} placement={args.placement}>
        <Button label="Passar o mouse" variant="outline" />
      </Tooltip>
    </div>
  ),
};
