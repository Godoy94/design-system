import type { Meta, StoryObj } from "@storybook/react-vite";
import { Spinner } from "./display";

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  args: { size: "lg", label: "Carregando projetos" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
