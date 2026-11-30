import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { ToastProvider, useToast } from "./feedback";

function Demo() {
  const { push } = useToast();
  return (
    <Button
      label="Mostrar toast"
      onClick={() => push({ title: "Convite enviado", description: "A pessoa recebe um e-mail em instantes.", variant: "success" })}
    />
  );
}

const meta = {
  title: "Components/Toast",
  component: Demo,
  tags: ["autodocs"],
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  render: () => (
    <ToastProvider>
      <Demo />
    </ToastProvider>
  ),
};
