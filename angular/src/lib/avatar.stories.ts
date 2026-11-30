import type { Meta, StoryObj } from '@storybook/angular';
import { Avatar } from './display';
const meta: Meta<Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  args: { alt: 'Orbe', initials: 'OR', size: 'lg' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
};
export default meta;
type Story = StoryObj<Avatar>;
export const Playground: Story = {};
