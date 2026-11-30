import type { Meta, StoryObj } from '@storybook/angular';
import { TextField } from './fields';
const meta: Meta<TextField> = {
  title: 'Components/Input',
  component: TextField,
  tags: ['autodocs'],
  args: { label: 'E-mail', placeholder: 'ana@estudio.dev', hint: 'Usamos só para o recibo.', error: '', required: true, type: 'email' },
};
export default meta;
type Story = StoryObj<TextField>;
export const Playground: Story = {};
