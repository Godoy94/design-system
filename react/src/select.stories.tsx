import { planChoices } from "@orbe/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./fields";

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  args: { label: "Plano", options: planChoices, placeholder: "Escolha um plano", hint: "O plano Sul está esgotado.", error: "", required: false, disabled: false },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => <div className="max-w-sm"><Select {...args} error={args.error || undefined} /></div> };
