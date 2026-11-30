import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { iconPaths, spinnerPath, type IconName } from '@orbe/tokens';

@Component({
  selector: 'ob-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (name() === 'spinner') {
      <svg [class]="'animate-spin ' + className()" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-opacity="0.25" stroke-width="2"></circle>
        <path [attr.d]="spinner" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>
      </svg>
    } @else {
      <svg
        [class]="className()"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        @for (path of paths(); track path) {
          <path [attr.d]="path" />
        }
      </svg>
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName | 'spinner'>();
  readonly className = input('h-4 w-4 shrink-0');
  protected readonly spinner = spinnerPath;
  protected readonly paths = computed(() => (this.name() === 'spinner' ? [] : iconPaths[this.name() as IconName]));
}
