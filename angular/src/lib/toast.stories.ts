import { Component, inject } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from './button';
import { ToastService, Toaster } from './feedback';

@Component({
  selector: 'ob-toast-demo',
  imports: [Button, Toaster],
  template: `<ob-button label="Mostrar toast" (clicked)="invite()"></ob-button><ob-toaster></ob-toaster>`,
})
class ToastDemo {
  private readonly toasts = inject(ToastService);
  protected invite() {
    this.toasts.push({ title: 'Convite enviado', description: 'A pessoa recebe um e-mail em instantes.', variant: 'success' });
  }
}

const meta: Meta = { title: 'Components/Toast', component: ToastDemo, tags: ['autodocs'] };
export default meta;
export const Playground: StoryObj = {};
