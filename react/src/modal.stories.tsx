import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "./button";
import { Modal } from "./overlays";

function Demo({ title, description }: { title: string; description: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button label="Abrir diálogo" onClick={() => setOpen(true)} />
      <Modal open={open} onOpenChange={setOpen} title={title} description={description} footer={<Button label="Confirmar" onClick={() => setOpen(false)} />}>
        O projeto sai da vista principal. Você pode restaurá-lo pelo arquivo.
      </Modal>
    </>
  );
}

const meta = {
  title: "Components/Modal",
  component: Demo,
  tags: ["autodocs"],
  args: { title: "Arquivar projeto", description: "Essa ação pode ser desfeita." },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = { render: (args) => <Demo {...args} /> };
