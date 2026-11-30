import type { Meta, StoryObj } from '@storybook/angular';
import { themeChoices } from '@orbe/tokens';
import { RadioGroupField } from './fields';
const meta: Meta<RadioGroupField> = {
  title: 'Components/Radio',
  component: RadioGroupField,
  tags: ['autodocs'],
  args: { label: 'Tema do arquivo', options: themeChoices, name: 'tema-story', value: 'light' },
};
export default meta;
type Story = StoryObj<RadioGroupField>;
export const Playground: Story = {};
