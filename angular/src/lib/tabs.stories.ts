import type { Meta, StoryObj } from '@storybook/angular';
import { Tabs } from './overlays';
const meta: Meta<Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: { items: [
    { id: 'perfil', label: 'Perfil', content: 'Nome público e papel.' },
    { id: 'equipe', label: 'Equipe', content: 'Convites e permissões.' },
    { id: 'plano', label: 'Plano', content: 'Ambientes incluídos.' },
  ] },
};
export default meta;
type Story = StoryObj<Tabs>;
export const Playground: Story = {};
