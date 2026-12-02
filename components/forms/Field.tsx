"use client";

import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { cn } from "@/lib/utils";

export const controlClass =
  "w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/80 focus:border-forest focus:ring-2 focus:ring-gold/50";

interface BaseProps {
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
}

/** Label, hint and error wiring shared by all fields (aria-invalid / describedby). */
function FieldShell({
  id,
  label,
  error,
  hint,
  required,
  className,
  children,
}: Omit<BaseProps, "registration"> & { id: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-forest">
        {label}
        {required ? (
          <span aria-hidden className="text-gold-ink">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

export function TextField({
  label,
  registration,
  error,
  hint,
  required,
  className,
  ...input
}: BaseProps & Omit<InputHTMLAttributes<HTMLInputElement>, "required">) {
  const id = useId();
  return (
    <FieldShell {...{ id, label, error, hint, required, className }}>
      <input
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-required={required}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(controlClass, error ? "border-red-600" : "border-gold/40")}
        {...input}
        {...registration}
      />
    </FieldShell>
  );
}

export function TextareaField({
  label,
  registration,
  error,
  hint,
  required,
  className,
  ...textarea
}: BaseProps & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "required">) {
  const id = useId();
  return (
    <FieldShell {...{ id, label, error, hint, required, className }}>
      <textarea
        id={id}
        rows={4}
        aria-invalid={error ? "true" : "false"}
        aria-required={required}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(controlClass, "resize-y", error ? "border-red-600" : "border-gold/40")}
        {...textarea}
        {...registration}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  registration,
  error,
  hint,
  required,
  className,
  options,
  placeholder,
  ...select
}: BaseProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "required"> & {
    options: { value: string; label: string }[];
    placeholder?: string;
  }) {
  const id = useId();
  return (
    <FieldShell {...{ id, label, error, hint, required, className }}>
      <select
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-required={required}
        aria-describedby={describedBy(id, error, hint)}
        className={cn(controlClass, error ? "border-red-600" : "border-gold/40")}
        {...select}
        {...registration}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
