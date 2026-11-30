import type { Meta, StoryObj } from '@storybook/angular';
import { Badge } from './display';
const meta: Meta<Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { label: 'Ativo', variant: 'success' },
  argTypes: { variant: { control: 'select', options: ['neutral', 'primary', 'success', 'warning', 'danger'] } },
};
export default meta;
type Story = StoryObj<Badge>;
export const Playground: Story = {};
