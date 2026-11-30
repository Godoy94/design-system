import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from './button';
import { Tooltip } from './overlays';
const meta: Meta = { title: 'Components/Tooltip', tags: ['autodocs'] };
export default meta;
export const Playground: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [Tooltip, Button] },
    template: `<div class="p-16"><ob-tooltip content="Salvo na nuvem há 2 minutos"><ob-button label="Passar o mouse" variant="outline"></ob-button></ob-tooltip></div>`,
  }),
};
