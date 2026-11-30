import type { Meta, StoryObj } from '@storybook/angular';
import { SwitchField } from './fields';
const meta: Meta<SwitchField> = {
  title: 'Components/Switch',
  component: SwitchField,
  tags: ['autodocs'],
  args: { label: 'Notificações', description: 'E-mail semanal', checked: true },
};
export default meta;
type Story = StoryObj<SwitchField>;
export const Playground: Story = {};
