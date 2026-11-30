import type { Meta, StoryObj } from "@storybook/react-vite";
import { Textarea } from "./fields";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  tags: ["autodocs"],
  args: { label: "Resumo", placeholder: "O que este projeto guarda?", hint: "Até 280 caracteres.", rows: 4, error: "", required: false, disabled: false },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => <div className="max-w-sm"><Textarea {...args} error={args.error || undefined} /></div> };
