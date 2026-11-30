import type { Meta, StoryObj } from '@storybook/angular';
import { CheckboxField } from './fields';
const meta: Meta<CheckboxField> = {
  title: 'Components/Checkbox',
  component: CheckboxField,
  tags: ['autodocs'],
  args: { label: 'Aceito os termos', description: 'Você pode revisar a qualquer momento.', indeterminate: false },
};
export default meta;
type Story = StoryObj<CheckboxField>;
export const Playground: Story = {};
