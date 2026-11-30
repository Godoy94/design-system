import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { avatarClasses, badgeClasses, card, initialsFrom, skeletonClasses, spinner, type AvatarSize, type BadgeVariant, type SkeletonVariant } from '@orbe/tokens';

@Component({
  selector: 'ob-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span [class]="classes()">{{ label() }}</span>`,
})
export class Badge {
  readonly label = input('');
  readonly variant = input<BadgeVariant>('neutral');
  protected readonly classes = computed(() => badgeClasses(this.variant()));
}

@Component({
  selector: 'ob-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section [class]="styles.root"><ng-content /></section>`,
})
export class Card {
  protected readonly styles = card;
}

@Component({
  selector: 'ob-card-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div [class]="styles.header"><ng-content /></div>`,
})
export class CardHeader {
  protected readonly styles = card;
}

@Component({
  selector: 'ob-card-title',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<h3 [class]="styles.title"><ng-content /></h3>`,
})
export class CardTitle {
  protected readonly styles = card;
}

@Component({
  selector: 'ob-card-description',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p [class]="styles.description"><ng-content /></p>`,
})
export class CardDescription {
  protected readonly styles = card;
}

@Component({
  selector: 'ob-card-content',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div [class]="styles.body"><ng-content /></div>`,
})
export class CardContent {
  protected readonly styles = card;
}

@Component({
  selector: 'ob-card-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div [class]="styles.footer"><ng-content /></div>`,
})
export class CardFooter {
  protected readonly styles = card;
}

@Component({
  selector: 'ob-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span [class]="classes()" role="img" [attr.aria-label]="alt()">
      @if (showImage()) {
        <img [src]="src()" alt="" class="h-full w-full object-cover" (error)="failed.set(true)" />
      } @else {
        {{ letters() }}
      }
    </span>
  `,
})
export class Avatar {
  readonly src = input('');
  readonly alt = input('');
  readonly initials = input('');
  readonly size = input<AvatarSize>('md');
  protected readonly failed = signal(false);
  protected readonly letters = computed(() => this.initials() || initialsFrom(this.alt()));
  protected readonly showImage = computed(() => Boolean(this.src()) && !this.failed());
  protected readonly classes = computed(() => avatarClasses(this.size()));
}

@Component({
  selector: 'ob-spinner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span role="status" [class]="styles.wrap">
      <svg viewBox="0 0 24 24" [class]="'animate-spin ' + styles.size[size()]" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-opacity="0.25" stroke-width="2"></circle>
        <path d="M12 4a8 8 0 0 1 8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path>
      </svg>
      <span class="sr-only">{{ label() }}</span>
    </span>
  `,
})
export class Spinner {
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly label = input('Carregando');
  protected readonly styles = spinner;
}

@Component({
  selector: 'ob-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span aria-hidden="true" [class]="classes()" [style.width]="widthStyle()" [style.height]="heightStyle()"></span>`,
})
export class Skeleton {
  readonly variant = input<SkeletonVariant>('text');
  readonly width = input<number | string | null>(null);
  readonly height = input<number | string | null>(null);
  protected readonly classes = computed(() => skeletonClasses(this.variant()));
  protected readonly widthStyle = computed(() => formatSize(this.width()));
  protected readonly heightStyle = computed(() => formatSize(this.height()));
}

function formatSize(value: number | string | null) {
  if (value === null) return null;
  return typeof value === 'number' ? `${value}px` : value;
}
