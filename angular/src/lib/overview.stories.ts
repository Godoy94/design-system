import type { Meta, StoryObj } from '@storybook/angular';
import { Showcase } from './showcase';

const meta: Meta<Showcase> = {
  title: 'Overview/Biblioteca',
  component: Showcase,
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<Showcase>;

export const Padrao: Story = {
  name: 'Padrão',
  render: () => ({
    template: `<main class="min-h-screen px-6 py-10"><ob-showcase></ob-showcase></main>`,
  }),
};
