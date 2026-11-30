import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from './button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './display';
const meta: Meta = { title: 'Components/Card', tags: ['autodocs'] };
export default meta;
export const Playground: StoryObj = {
  render: () => ({
    moduleMetadata: { imports: [Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Button] },
    template: `<div class="max-w-md"><ob-card><ob-card-header><ob-card-title>Plano Leste</ob-card-title><ob-card-description>Três ambientes e histórico de 90 dias.</ob-card-description></ob-card-header><ob-card-content>Inclui comentários, arquivo e revisão.</ob-card-content><ob-card-footer><ob-button label="Assinar"></ob-button></ob-card-footer></ob-card></div>`,
  }),
};
