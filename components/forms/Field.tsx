import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** 16px text keeps iOS from zooming into the field on focus. */
export function inputClasses(invalid: boolean, extra?: string) {
  return cn(
    "block h-12 w-full rounded-md border bg-white px-3.5 text-base text-ink placeholder:text-muted/70 transition-[border-color,box-shadow] duration-200 outline-none",
    "focus:border-ink focus:ring-2 focus:ring-accent/25",
    invalid ? "border-error focus:border-error" : "border-line-strong hover:border-ink/40",
    extra,
  );
}

export function Field({
  id,
  label,
  error,
  hint,
  required,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && (
          <span className="text-error" aria-hidden>
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {hint && error && <span id={`${id}-hint`} hidden />}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}

export function SelectField({
  id,
  name,
  label,
  placeholder,
  options,
  defaultValue,
  error,
  required,
  className,
}: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  options: readonly string[];
  defaultValue?: string;
  error?: string;
  required?: boolean;
  className?: string;
}) {
  return (
    <Field id={id} label={label} error={error} required={required} className={className}>
      <div className="relative">
        <select
          id={id}
          name={name}
          defaultValue={defaultValue && options.includes(defaultValue) ? defaultValue : ""}
          className={inputClasses(!!error, "appearance-none pr-11")}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-required={required || undefined}
        >
          <option value="">{placeholder}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
      </div>
    </Field>
  );
}
