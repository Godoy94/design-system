import { ChangeDetectionStrategy, Component, ElementRef, computed, effect, input, model, viewChild } from '@angular/core';
import { field, joinIds, uniqueId, type Choice } from '@orbe/tokens';
import { Icon } from './icon';

@Component({
  selector: 'ob-input',
  host: { '[attr.id]': 'null' },
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="styles.wrapper">
      <label [attr.for]="inputId()" [class]="styles.label">
        {{ label() }}
        @if (required()) {
          <span [class]="styles.required" aria-hidden="true"> *</span>
        }
      </label>
      <input
        [id]="inputId()"
        [name]="name()"
        [attr.type]="type()"
        [class]="styles.control + (error() ? ' ' + styles.controlError : '')"
        [value]="value()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [required]="required()"
        [attr.aria-invalid]="error() ? 'true' : null"
        [attr.aria-describedby]="describedBy()"
        (input)="value.set(asInput($event).value)"
      />
      @if (error()) {
        <p [id]="errorId()" [class]="styles.error" role="alert">{{ error() }}</p>
      }
      @if (hint()) {
        <p [id]="hintId()" [class]="styles.hint">{{ hint() }}</p>
      }
    </div>
  `,
})
export class TextField {
  readonly label = input('');
  readonly value = model('');
  readonly error = input('');
  readonly hint = input('');
  readonly placeholder = input('');
  readonly type = input('text');
  readonly disabled = input(false);
  readonly required = input(false);
  readonly name = input<string | null>(null);
  readonly id = input<string | null>(null);
  protected readonly styles = field;
  private readonly generatedId = uniqueId('input');
  protected readonly inputId = computed(() => this.id() || this.generatedId);
  protected readonly hintId = computed(() => `${this.inputId()}-hint`);
  protected readonly errorId = computed(() => `${this.inputId()}-error`);
  protected readonly describedBy = computed(() =>
    joinIds(this.error() ? this.errorId() : undefined, this.hint() ? this.hintId() : undefined),
  );
  protected asInput(event: Event) {
    return event.target as HTMLInputElement;
  }
}

@Component({
  selector: 'ob-textarea',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="styles.wrapper">
      <label [attr.for]="inputId" [class]="styles.label">
        {{ label() }}
        @if (required()) {
          <span [class]="styles.required" aria-hidden="true"> *</span>
        }
      </label>
      <textarea
        [id]="inputId"
        [name]="name()"
        [rows]="rows()"
        [class]="styles.control + ' ' + styles.textarea + (error() ? ' ' + styles.controlError : '')"
        [value]="value()"
        [placeholder]="placeholder()"
        [disabled]="disabled()"
        [required]="required()"
        [attr.aria-invalid]="error() ? 'true' : null"
        [attr.aria-describedby]="describedBy()"
        (input)="value.set(asArea($event).value)"
      ></textarea>
      @if (error()) {
        <p [id]="errorId" [class]="styles.error" role="alert">{{ error() }}</p>
      }
      @if (hint()) {
        <p [id]="hintId" [class]="styles.hint">{{ hint() }}</p>
      }
    </div>
  `,
})
export class TextareaField {
  readonly label = input('');
  readonly value = model('');
  readonly error = input('');
  readonly hint = input('');
  readonly placeholder = input('');
  readonly disabled = input(false);
  readonly required = input(false);
  readonly name = input<string | null>(null);
  readonly rows = input(4);
  protected readonly styles = field;
  protected readonly inputId = uniqueId('area');
  protected readonly hintId = `${this.inputId}-hint`;
  protected readonly errorId = `${this.inputId}-error`;
  protected readonly describedBy = computed(() => joinIds(this.error() ? this.errorId : undefined, this.hint() ? this.hintId : undefined));
  protected asArea(event: Event) {
    return event.target as HTMLTextAreaElement;
  }
}

@Component({
  selector: 'ob-select',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="styles.wrapper">
      <label [attr.for]="inputId" [class]="styles.label">
        {{ label() }}
        @if (required()) {
          <span [class]="styles.required" aria-hidden="true"> *</span>
        }
      </label>
      <div [class]="styles.selectWrap">
        <select
          [id]="inputId"
          [name]="name()"
          [class]="styles.control + ' ' + styles.select + (error() ? ' ' + styles.controlError : '')"
          [value]="value()"
          [disabled]="disabled()"
          [required]="required()"
          [attr.aria-invalid]="error() ? 'true' : null"
          [attr.aria-describedby]="describedBy()"
          (change)="value.set(asSelect($event).value)"
        >
          <option value="" [disabled]="required()" [selected]="value() === ''">{{ placeholder() }}</option>
          @for (option of options(); track option.value) {
            <option [value]="option.value" [disabled]="option.disabled" [selected]="value() === option.value">{{ option.label }}</option>
          }
        </select>
        <ob-icon name="chevron-down" [className]="styles.selectIcon" />
      </div>
      @if (error()) {
        <p [id]="errorId" [class]="styles.error" role="alert">{{ error() }}</p>
      }
      @if (hint()) {
        <p [id]="hintId" [class]="styles.hint">{{ hint() }}</p>
      }
    </div>
  `,
})
export class SelectField {
  readonly label = input('');
  readonly options = input<Choice[]>([]);
  readonly value = model('');
  readonly placeholder = input('Selecione');
  readonly error = input('');
  readonly hint = input('');
  readonly disabled = input(false);
  readonly required = input(false);
  readonly name = input<string | null>(null);
  protected readonly styles = field;
  protected readonly inputId = uniqueId('select');
  protected readonly hintId = `${this.inputId}-hint`;
  protected readonly errorId = `${this.inputId}-error`;
  protected readonly describedBy = computed(() => joinIds(this.error() ? this.errorId : undefined, this.hint() ? this.hintId : undefined));
  protected asSelect(event: Event) {
    return event.target as HTMLSelectElement;
  }
}

@Component({
  selector: 'ob-checkbox',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label [class]="styles.choice" [attr.for]="inputId">
      <span class="relative inline-flex">
        <input
          #box
          [id]="inputId"
          [name]="name()"
          type="checkbox"
          [class]="styles.srInput"
          [checked]="checked()"
          [disabled]="disabled()"
          [attr.aria-checked]="indeterminate() && !checked() ? 'mixed' : checked()"
          [attr.aria-describedby]="description() ? descriptionId : null"
          (change)="checked.set(asInput($event).checked)"
        />
        <span [class]="styles.checkboxBox" aria-hidden="true"></span>
        <ob-icon name="check" [className]="styles.checkboxMark" />
        <svg viewBox="0 0 24 24" [class]="styles.checkboxDash" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M6 12h12" stroke-linecap="round" />
        </svg>
      </span>
      <span [class]="styles.choiceLabel">
        {{ label() }}
        @if (description()) {
          <span [id]="descriptionId" [class]="styles.choiceDescription">{{ description() }}</span>
        }
      </span>
    </label>
  `,
})
export class CheckboxField {
  readonly label = input('');
  readonly checked = model(false);
  readonly description = input('');
  readonly disabled = input(false);
  readonly indeterminate = input(false);
  readonly name = input<string | null>(null);
  protected readonly styles = field;
  protected readonly inputId = uniqueId('check');
  protected readonly descriptionId = `${this.inputId}-desc`;
  private readonly box = viewChild<ElementRef<HTMLInputElement>>('box');
  constructor() {
    effect(() => {
      const element = this.box()?.nativeElement;
      if (element) element.indeterminate = this.indeterminate() && !this.checked();
    });
  }
  protected asInput(event: Event) {
    return event.target as HTMLInputElement;
  }
}

@Component({
  selector: 'ob-radio-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fieldset [class]="styles.fieldset" [disabled]="disabled()">
      <legend [class]="styles.label">{{ label() }}</legend>
      <div [class]="styles.stack">
        @for (option of options(); track option.value) {
          <label [class]="styles.choice" [attr.for]="groupName() + '-' + option.value">
            <span class="relative inline-flex">
              <input
                [id]="groupName() + '-' + option.value"
                type="radio"
                [name]="groupName()"
                [value]="option.value"
                [class]="styles.srInput"
                [checked]="value() === option.value"
                [disabled]="option.disabled"
                (change)="value.set(option.value)"
              />
              <span [class]="styles.radioBox" aria-hidden="true"></span>
              <span [class]="styles.radioDot" aria-hidden="true"></span>
            </span>
            <span [class]="styles.choiceLabel">{{ option.label }}</span>
          </label>
        }
      </div>
      @if (error()) {
        <p [class]="styles.error" role="alert">{{ error() }}</p>
      }
    </fieldset>
  `,
})
export class RadioGroupField {
  readonly label = input('');
  readonly options = input<Choice[]>([]);
  readonly value = model('');
  readonly name = input<string | null>(null);
  readonly disabled = input(false);
  readonly error = input('');
  protected readonly styles = field;
  private readonly generatedName = uniqueId('radio');
  protected readonly groupName = computed(() => this.name() || this.generatedName);
}

@Component({
  selector: 'ob-switch',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label [class]="styles.switchRow" [attr.for]="inputId">
      <span class="relative inline-flex">
        <input
          [id]="inputId"
          [name]="name()"
          type="checkbox"
          role="switch"
          class="sr-only"
          [checked]="checked()"
          [disabled]="disabled()"
          [attr.aria-checked]="checked()"
          [attr.aria-describedby]="description() ? descriptionId : null"
          (change)="checked.set(asInput($event).checked)"
        />
        <span [class]="styles.switchTrack" aria-hidden="true"><span [class]="styles.switchThumb"></span></span>
      </span>
      <span [class]="styles.choiceLabel">
        {{ label() }}
        @if (description()) {
          <span [id]="descriptionId" [class]="styles.choiceDescription">{{ description() }}</span>
        }
      </span>
    </label>
  `,
})
export class SwitchField {
  readonly label = input('');
  readonly checked = model(false);
  readonly description = input('');
  readonly disabled = input(false);
  readonly name = input<string | null>(null);
  protected readonly styles = field;
  protected readonly inputId = uniqueId('switch');
  protected readonly descriptionId = `${this.inputId}-desc`;
  protected asInput(event: Event) {
    return event.target as HTMLInputElement;
  }
}
