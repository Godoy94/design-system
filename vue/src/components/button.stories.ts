import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObButton from "./ObButton.vue";

const meta = {
  title: "Components/Button",
  component: ObButton,
  tags: ["autodocs"],
  args: { label: "Salvar", variant: "primary", size: "md", loading: false, disabled: false, icon: "check", iconPosition: "start" },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "outline", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    icon: { control: "select", options: ["plus", "arrow-right", "search", "check", "trash", "close"] },
    iconPosition: { control: "inline-radio", options: ["start", "end"] },
  },
} satisfies Meta<typeof ObButton>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Loading: Story = { args: { loading: true, label: "Salvando" } };
export const Danger: Story = { args: { variant: "danger", label: "Excluir", icon: "trash" } };
