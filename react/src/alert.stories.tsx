import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "./feedback";

const meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: { title: "Revisão pendente", variant: "warning", dismissible: true },
  argTypes: { variant: { control: "select", options: ["info", "success", "warning", "danger"] } },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  render: (args) => (
    <div className="max-w-lg">
      <Alert {...args}>Dois arquivos ainda não têm descrição.</Alert>
    </div>
  ),
};
