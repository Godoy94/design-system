import type { Meta, StoryObj } from '@storybook/angular';
import { Spinner } from './display';
const meta: Meta<Spinner> = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  args: { size: 'lg', label: 'Carregando projetos' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
};
export default meta;
type Story = StoryObj<Spinner>;
export const Playground: Story = {};
