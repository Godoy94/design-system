import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox } from "./fields";

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  args: { label: "Aceito os termos", description: "Você pode revisar a qualquer momento.", defaultChecked: false, disabled: false, indeterminate: false },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Indeterminate: Story = { args: { indeterminate: true, label: "Selecionar página" } };
