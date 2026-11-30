import type { Meta, StoryObj } from '@storybook/angular';
import { Alert } from './feedback';
const meta: Meta<Alert> = {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
  args: { title: 'Revisão pendente', variant: 'warning', dismissible: true },
  argTypes: { variant: { control: 'select', options: ['info', 'success', 'warning', 'danger'] } },
};
export default meta;
type Story = StoryObj<Alert>;
export const Playground: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [Alert] },
    template: `<div class="max-w-lg"><ob-alert [title]="title" [variant]="variant" [dismissible]="dismissible">Dois arquivos ainda não têm descrição.</ob-alert></div>`,
  }),
};
