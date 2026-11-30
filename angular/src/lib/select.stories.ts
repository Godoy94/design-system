import type { Meta, StoryObj } from '@storybook/angular';
import { planChoices } from '@orbe/tokens';
import { SelectField } from './fields';
const meta: Meta<SelectField> = {
  title: 'Components/Select',
  component: SelectField,
  tags: ['autodocs'],
  args: { label: 'Plano', options: planChoices, placeholder: 'Escolha um plano', hint: 'O plano Sul está esgotado.' },
};
export default meta;
type Story = StoryObj<SelectField>;
export const Playground: Story = {};
