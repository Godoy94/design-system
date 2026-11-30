import type { Meta, StoryObj } from "@storybook/react-vite";
import { Input } from "./fields";

const meta = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  args: { label: "E-mail", placeholder: "ana@estudio.dev", hint: "Usamos só para o recibo.", error: "", required: true, disabled: false, type: "email" },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => <div className="max-w-sm"><Input {...args} error={args.error || undefined} /></div> };
export const WithError: Story = { args: { error: "Inclua um domínio válido.", defaultValue: "equipe@" } };
