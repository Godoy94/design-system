import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./display";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: { alt: "Orbe", initials: "OR", size: "lg" },
  argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const ImageFallback: Story = { args: { src: "/nao-existe.png", alt: "Arquivo ausente", initials: "" } };
