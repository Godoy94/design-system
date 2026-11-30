import type { Meta, StoryObj } from "@storybook/vue3-vite";
import ObAvatar from "./ObAvatar.vue";
const meta = { title: "Components/Avatar", component: ObAvatar, tags: ["autodocs"], args: { alt: "Orbe", initials: "OR", size: "lg" }, argTypes: { size: { control: "inline-radio", options: ["sm", "md", "lg"] } } } satisfies Meta<typeof ObAvatar>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
