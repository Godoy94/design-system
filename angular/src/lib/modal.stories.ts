import { Component, signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { Button } from './button';
import { Modal } from './overlays';

@Component({
  selector: 'ob-modal-demo',
  imports: [Button, Modal],
  template: `
    <ob-button label="Abrir diálogo" (clicked)="open.set(true)"></ob-button>
    <ob-modal [open]="open()" (openChange)="open.set($event)" title="Arquivar projeto" description="Essa ação pode ser desfeita.">
      O projeto sai da vista principal. Você pode restaurá-lo pelo arquivo.
      <div obModalFooter><ob-button label="Confirmar" (clicked)="open.set(false)"></ob-button></div>
    </ob-modal>
  `,
})
class ModalDemo {
  protected readonly open = signal(false);
}

const meta: Meta = { title: 'Components/Modal', component: ModalDemo, tags: ['autodocs'] };
export default meta;
export const Playground: StoryObj = {};
