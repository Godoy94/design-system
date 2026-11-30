import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from './button';

const meta: Meta<Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { label: 'Salvar', variant: 'primary', size: 'md', loading: false, disabled: false, icon: 'check', iconPosition: 'start' },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'outline', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: 'select', options: ['plus', 'arrow-right', 'search', 'check', 'trash', 'close'] },
    iconPosition: { control: 'inline-radio', options: ['start', 'end'] },
  },
};
export default meta;
type Story = StoryObj<Button>;
export const Playground: Story = {};
export const Loading: Story = { args: { loading: true, label: 'Salvando' } };
export const Danger: Story = { args: { variant: 'danger', label: 'Excluir', icon: 'trash' } };
