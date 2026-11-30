import type { Meta, StoryObj } from '@storybook/angular';
import { TextareaField } from './fields';
const meta: Meta<TextareaField> = {
  title: 'Components/Textarea',
  component: TextareaField,
  tags: ['autodocs'],
  args: { label: 'Resumo', placeholder: 'O que este projeto guarda?', hint: 'Até 280 caracteres.', rows: 4 },
};
export default meta;
type Story = StoryObj<TextareaField>;
export const Playground: Story = {};
