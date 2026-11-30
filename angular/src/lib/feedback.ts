import { ChangeDetectionStrategy, Component, Injectable, computed, inject, input, output, signal } from '@angular/core';
import { alert, alertClasses, toast, uniqueId, type FeedbackVariant, type IconName } from '@orbe/tokens';
import { Icon } from './icon';

const alertIcon: Record<FeedbackVariant, IconName> = {
  info: 'info',
  success: 'success',
  warning: 'alert',
  danger: 'alert',
};

export interface ToastInput {
  title: string;
  description?: string;
  variant?: FeedbackVariant;
}

interface ToastRecord extends ToastInput {
  id: string;
}

@Component({
  selector: 'ob-alert',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [attr.role]="role()" [class]="classes()">
      <ob-icon [name]="iconName()" [className]="styles.icon[variant()]" />
      <div class="min-w-0 flex-1">
        <p [class]="styles.title">{{ title() }}</p>
        <div [class]="styles.body"><ng-content /></div>
      </div>
      @if (dismissible()) {
        <button type="button" [class]="styles.dismiss" aria-label="Fechar alerta" (click)="dismissed.emit()">
          <ob-icon name="close" />
        </button>
      }
    </div>
  `,
})
export class Alert {
  readonly title = input('');
  readonly variant = input<FeedbackVariant>('info');
  readonly dismissible = input(false);
  readonly dismissed = output<void>();
  protected readonly styles = alert;
  protected readonly classes = computed(() => alertClasses(this.variant()));
  protected readonly role = computed(() => (this.variant() === 'danger' || this.variant() === 'warning' ? 'alert' : 'status'));
  protected readonly iconName = computed(() => alertIcon[this.variant()]);
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<ToastRecord[]>([]);
  push(input: ToastInput) {
    this.toasts.update((current) => [...current, { ...input, id: uniqueId('toast') }]);
  }
  dismiss(id: string) {
    this.toasts.update((current) => current.filter((item) => item.id !== id));
  }
}

@Component({
  selector: 'ob-toaster',
  imports: [Alert],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="styles.viewport" aria-label="Notificações">
      @for (item of service.toasts(); track item.id) {
        <div [class]="styles.item">
          <ob-alert [title]="item.title" [variant]="item.variant ?? 'info'" [dismissible]="true" (dismissed)="service.dismiss(item.id)">
            {{ item.description }}
          </ob-alert>
        </div>
      }
    </div>
  `,
})
export class Toaster {
  protected readonly service = inject(ToastService);
  protected readonly styles = toast;
}
