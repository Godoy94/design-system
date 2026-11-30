import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { buttonClasses, type ButtonSize, type ButtonVariant, type IconName } from '@orbe/tokens';
import { Icon } from './icon';

@Component({
  selector: 'ob-button',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [attr.type]="type()"
      [class]="classes()"
      [disabled]="disabled() || loading()"
      [attr.aria-busy]="loading() ? 'true' : null"
      [attr.aria-haspopup]="popup()"
      [attr.aria-expanded]="expanded() === null ? null : expanded()"
      (click)="clicked.emit($event)"
    >
      @if (loading()) {
        <ob-icon name="spinner" [className]="iconClass()" />
      } @else if (icon() && iconPosition() === 'start') {
        <ob-icon [name]="icon()!" [className]="iconClass()" />
      }
      {{ label() }}
      @if (!loading() && icon() && iconPosition() === 'end') {
        <ob-icon [name]="icon()!" [className]="iconClass()" />
      }
    </button>
  `,
})
export class Button {
  readonly label = input('');
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly loading = input(false);
  readonly disabled = input(false);
  readonly icon = input<IconName | null>(null);
  readonly iconPosition = input<'start' | 'end'>('start');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly popup = input<string | null>(null);
  readonly expanded = input<boolean | null>(null);
  readonly clicked = output<MouseEvent>();
  protected readonly classes = computed(() => buttonClasses({ variant: this.variant(), size: this.size() }));
  protected readonly iconClass = computed(() => (this.size() === 'lg' ? 'h-5 w-5 shrink-0' : 'h-4 w-4 shrink-0'));
}
