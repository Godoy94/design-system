import { themeChoices } from "@orbe/tokens";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadioGroup } from "./fields";

const meta = {
  title: "Components/Radio",
  component: RadioGroup,
  tags: ["autodocs"],
  args: { label: "Tema do arquivo", options: themeChoices, defaultValue: "light", name: "tema-story", disabled: false, error: "" },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => <RadioGroup {...args} error={args.error || undefined} /> };
