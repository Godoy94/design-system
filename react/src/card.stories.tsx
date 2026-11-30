import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./display";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {
  render: () => (
    <div className="max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Plano Leste</CardTitle>
          <CardDescription>Três ambientes e histórico de 90 dias.</CardDescription>
        </CardHeader>
        <CardContent>Inclui comentários, arquivo e revisão.</CardContent>
        <CardFooter>
          <Button label="Assinar" />
        </CardFooter>
      </Card>
    </div>
  ),
};
