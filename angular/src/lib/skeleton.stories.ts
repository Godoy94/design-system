import type { Meta, StoryObj } from '@storybook/angular';
import { Skeleton } from './display';
const meta: Meta<Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  args: { variant: 'rectangular', height: 96, width: '100%' },
  argTypes: { variant: { control: 'select', options: ['text', 'circular', 'rectangular'] } },
};
export default meta;
type Story = StoryObj<Skeleton>;
export const Playground: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [Skeleton] },
    template: `<div class="w-64"><ob-skeleton [variant]="variant" [height]="height" [width]="width"></ob-skeleton></div>`,
  }),
};
