import type { Meta, StoryObj } from '@storybook/angular';
import { actionItems } from '@orbe/tokens';
import { DropdownMenu } from './overlays';
const meta: Meta<DropdownMenu> = {
  title: 'Components/Dropdown',
  component: DropdownMenu,
  tags: ['autodocs'],
  args: { label: 'Ações', items: actionItems },
};
export default meta;
type Story = StoryObj<DropdownMenu>;
export const Playground: Story = {};
