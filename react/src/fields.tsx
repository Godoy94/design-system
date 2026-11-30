import { field, joinIds, type Choice } from "@orbe/tokens";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icon";

function FieldMessages({ hint, error, hintId, errorId }: { hint?: string; error?: string; hintId?: string; errorId?: string }) {
  return (
    <>
      {error ? (
        <p id={errorId} className={field.error} role="alert">
          {error}
        </p>
      ) : null}
      {hint ? (
        <p id={hintId} className={field.hint}>
          {hint}
        </p>
      ) : null}
    </>
  );
}

function FieldLabel({ id, label, required }: { id: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={id} className={field.label}>
      {label}
      {required ? (
        <span className={field.required} aria-hidden="true">
          {" "}
          *
        </span>
      ) : null}
    </label>
  );
}

export interface InputProps {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  error?: string;
  hint?: string;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  autoComplete?: string;
}

export function Input({
  label,
  value,
  defaultValue = "",
  onChange,
  error,
  hint,
  placeholder,
  type = "text",
  disabled = false,
  required = false,
  name,
  id,
  autoComplete,
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = value ?? uncontrolled;

  return (
    <div className={field.wrapper}>
      <FieldLabel id={inputId} label={label} required={required} />
      <input
        id={inputId}
        name={name}
        type={type}
        className={`${field.control} ${error ? field.controlError : ""}`}
        value={current}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={joinIds(errorId, hintId)}
        onChange={(event) => {
          if (value === undefined) setUncontrolled(event.target.value);
          onChange?.(event.target.value);
        }}
      />
      <FieldMessages hint={hint} error={error} hintId={hintId} errorId={errorId} />
    </div>
  );
}

export interface TextareaProps {
  label: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  error?: string;
  hint?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
  rows?: number;
}

export function Textarea({
  label,
  value,
  defaultValue = "",
  onChange,
  error,
  hint,
  placeholder,
  disabled = false,
  required = false,
  name,
  id,
  rows = 4,
}: TextareaProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = value ?? uncontrolled;

  return (
    <div className={field.wrapper}>
      <FieldLabel id={inputId} label={label} required={required} />
      <textarea
        id={inputId}
        name={name}
        rows={rows}
        className={`${field.control} ${field.textarea} ${error ? field.controlError : ""}`}
        value={current}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={joinIds(errorId, hintId)}
        onChange={(event) => {
          if (value === undefined) setUncontrolled(event.target.value);
          onChange?.(event.target.value);
        }}
      />
      <FieldMessages hint={hint} error={error} hintId={hintId} errorId={errorId} />
    </div>
  );
}

export interface SelectProps {
  label: string;
  options: Choice[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  error?: string;
  hint?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  id?: string;
}

export function Select({
  label,
  options,
  value,
  defaultValue = "",
  onChange,
  placeholder = "Selecione",
  error,
  hint,
  disabled = false,
  required = false,
  name,
  id,
}: SelectProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = value ?? uncontrolled;

  return (
    <div className={field.wrapper}>
      <FieldLabel id={inputId} label={label} required={required} />
      <div className={field.selectWrap}>
        <select
          id={inputId}
          name={name}
          className={`${field.control} ${field.select} ${error ? field.controlError : ""}`}
          value={current}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={joinIds(errorId, hintId)}
          onChange={(event) => {
            if (value === undefined) setUncontrolled(event.target.value);
            onChange?.(event.target.value);
          }}
        >
          <option value="" disabled={required}>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="chevron-down" className={field.selectIcon} />
      </div>
      <FieldMessages hint={hint} error={error} hintId={hintId} errorId={errorId} />
    </div>
  );
}

export interface CheckboxProps {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  description?: string;
  disabled?: boolean;
  indeterminate?: boolean;
  name?: string;
  id?: string;
}

export function Checkbox({
  label,
  checked,
  defaultChecked = false,
  onChange,
  description,
  disabled = false,
  indeterminate = false,
  name,
  id,
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = description ? `${inputId}-desc` : undefined;
  const inputRef = useRef<HTMLInputElement>(null);
  const [uncontrolled, setUncontrolled] = useState(defaultChecked);
  const isChecked = checked ?? uncontrolled;

  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate && !isChecked;
  }, [indeterminate, isChecked]);

  return (
    <label className={field.choice} htmlFor={inputId}>
      <span className="relative inline-flex">
        <input
          ref={inputRef}
          id={inputId}
          name={name}
          type="checkbox"
          className={field.srInput}
          checked={isChecked}
          disabled={disabled}
          aria-checked={indeterminate && !isChecked ? "mixed" : isChecked}
          aria-describedby={descriptionId}
          onChange={(event) => {
            if (checked === undefined) setUncontrolled(event.target.checked);
            onChange?.(event.target.checked);
          }}
        />
        <span className={field.checkboxBox} aria-hidden="true" />
        <Icon name="check" className={field.checkboxMark} />
        <svg viewBox="0 0 24 24" className={field.checkboxDash} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 12h12" strokeLinecap="round" />
        </svg>
      </span>
      <span className={field.choiceLabel}>
        {label}
        {description ? (
          <span id={descriptionId} className={field.choiceDescription}>
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
}

export interface RadioGroupProps {
  label: string;
  options: Choice[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  name?: string;
  disabled?: boolean;
  error?: string;
}

export function RadioGroup({ label, options, value, defaultValue = "", onChange, name, disabled = false, error }: RadioGroupProps) {
  const generatedId = useId();
  const groupName = name ?? generatedId;
  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const current = value ?? uncontrolled;

  return (
    <fieldset className={field.fieldset} disabled={disabled}>
      <legend className={field.label}>{label}</legend>
      <div className={field.stack}>
        {options.map((option) => {
          const optionId = `${groupName}-${option.value}`;
          return (
            <label key={option.value} className={field.choice} htmlFor={optionId}>
              <span className="relative inline-flex">
                <input
                  id={optionId}
                  type="radio"
                  name={groupName}
                  value={option.value}
                  className={field.srInput}
                  checked={current === option.value}
                  disabled={option.disabled}
                  onChange={() => {
                    if (value === undefined) setUncontrolled(option.value);
                    onChange?.(option.value);
                  }}
                />
                <span className={field.radioBox} aria-hidden="true" />
                <span className={field.radioDot} aria-hidden="true" />
              </span>
              <span className={field.choiceLabel}>{option.label}</span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p className={field.error} role="alert">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

export interface SwitchProps {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  description?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
}

export function Switch({
  label,
  checked,
  defaultChecked = false,
  onChange,
  description,
  disabled = false,
  name,
  id,
}: SwitchProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = description ? `${inputId}-desc` : undefined;
  const [uncontrolled, setUncontrolled] = useState(defaultChecked);
  const isChecked = checked ?? uncontrolled;

  return (
    <label className={field.switchRow} htmlFor={inputId}>
      <span className="relative inline-flex">
        <input
          id={inputId}
          name={name}
          type="checkbox"
          role="switch"
          className="sr-only"
          checked={isChecked}
          disabled={disabled}
          aria-checked={isChecked}
          aria-describedby={descriptionId}
          onChange={(event) => {
            if (checked === undefined) setUncontrolled(event.target.checked);
            onChange?.(event.target.checked);
          }}
        />
        <span className={field.switchTrack} aria-hidden="true">
          <span className={field.switchThumb} />
        </span>
      </span>
      <span className={field.choiceLabel}>
        {label}
        {description ? (
          <span id={descriptionId} className={field.choiceDescription}>
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
}

export function FieldHint({ children }: { children: ReactNode }) {
  return <p className={field.hint}>{children}</p>;
}
