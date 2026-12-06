"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useId, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { submitEnquiry } from "@/app/actions/enquiry";
import { classOptions, NOT_SURE_COURSE, preferredTimes } from "@/lib/content";
import type { EnquiryState } from "@/lib/enquiries";
import { institute, whatsappLink } from "@/lib/institute";
import type { CourseOption } from "@/lib/types";
import {
  enquirySchema,
  firstErrors,
  HONEYPOT_FIELD,
  type EnquiryField,
  type EnquiryVariant,
  type FieldErrors,
} from "@/lib/validation";
import { buttonClasses } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Field, inputClasses, SelectField } from "./Field";

const copy: Record<EnquiryVariant, { submit: string; name: string; message: string }> = {
  demo: { submit: "Request a demo class", name: "Parent or student name", message: "Anything we should know (optional)" },
  admission: { submit: "Request a call about admission", name: "Parent's name", message: "Questions about admission (optional)" },
  contact: { submit: "Send message", name: "Your name", message: "Your message" },
};

const initialState: EnquiryState = { status: "idle" };

export function EnquiryForm({
  variant,
  courses,
  defaultCourse,
  sourcePage,
}: {
  variant: EnquiryVariant;
  courses: CourseOption[];
  defaultCourse?: string;
  sourcePage: string;
}) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});
  const [dismissed, setDismissed] = useState<EnquiryState | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const id = useId();

  const serverErrors = state.status === "error" ? state.fieldErrors : {};
  const errors: FieldErrors = Object.keys(clientErrors).length ? clientErrors : serverErrors;
  const showSuccess = state.status === "success" && dismissed !== state;
  const t = copy[variant];

  useEffect(() => {
    if (showSuccess) successRef.current?.focus();
  }, [showSuccess]);

  useEffect(() => {
    if (state.status === "error" && Object.keys(state.fieldErrors).length) {
      formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    }
  }, [state]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const formData = new FormData(e.currentTarget);
    const values = Object.fromEntries([...formData.entries()].filter(([k]) => k !== HONEYPOT_FIELD));
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      setClientErrors(firstErrors(parsed.error));
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']")?.focus());
      return;
    }
    setClientErrors({});
    startTransition(() => formAction(formData));
  }

  function onChange(e: React.FormEvent<HTMLFormElement>) {
    const name = (e.target as HTMLInputElement).name as EnquiryField;
    if (clientErrors[name]) {
      setClientErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  if (showSuccess) {
    const name = state.name;
    const followUp = `Hello ${institute.name}, I just sent ${variant === "contact" ? "a message" : `a ${variant} enquiry`} on your website${
      name ? `. My name is ${name}` : ""
    }${state.course && state.course !== NOT_SURE_COURSE ? `. Course: ${state.course}` : ""}.`;
    const wa = whatsappLink(followUp);
    return (
      <div role="status" className="py-4">
        <h3 ref={successRef} tabIndex={-1} className="text-2xl focus:outline-none">
          Thank you{name ? `, ${name}` : ""}.
        </h3>
        <p className="mt-3 text-lg text-ink-soft">We&apos;ll call you within 24 hours.</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClasses()}>
              <SocialIcon platform="whatsapp" className="size-5" />
              Follow up on WhatsApp
            </a>
          )}
          <button type="button" onClick={() => setDismissed(state)} className={buttonClasses({ variant: "secondary" })}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const general = state.status === "error" && !Object.keys(clientErrors).length ? state.message : null;
  const fid = (name: string) => `${id}-${name}`;

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} onChange={onChange} aria-describedby={general ? fid("general") : undefined}>
      <input type="hidden" name="type" value={variant} />
      <input type="hidden" name="sourcePage" value={sourcePage} />

      {/* Honeypot: hidden from people and assistive tech, irresistible to bots. */}
      <div aria-hidden className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={fid(HONEYPOT_FIELD)}>Leave this field empty</label>
        <input id={fid(HONEYPOT_FIELD)} type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <Field id={fid("name")} label={t.name} error={errors.name} required>
          <input
            id={fid("name")}
            name="name"
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            maxLength={80}
            className={inputClasses(!!errors.name)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${fid("name")}-error` : undefined}
            aria-required
          />
        </Field>

        <Field id={fid("phone")} label="Mobile number" error={errors.phone} required hint="10-digit Indian mobile number">
          <div className="relative">
            <span aria-hidden className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-base text-muted">
              +91
            </span>
            <input
              id={fid("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="10-digit number"
              maxLength={16}
              className={inputClasses(!!errors.phone, "pl-12")}
              aria-invalid={!!errors.phone}
              aria-describedby={`${fid("phone")}-hint${errors.phone ? ` ${fid("phone")}-error` : ""}`}
              aria-required
            />
          </div>
        </Field>

        <Field id={fid("email")} label="Email (optional)" error={errors.email}>
          <input
            id={fid("email")}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            className={inputClasses(!!errors.email)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${fid("email")}-error` : undefined}
          />
        </Field>

        {variant === "admission" && (
          <Field id={fid("studentName")} label="Student's name (optional)" error={errors.studentName}>
            <input
              id={fid("studentName")}
              name="studentName"
              type="text"
              autoComplete="off"
              autoCapitalize="words"
              maxLength={80}
              className={inputClasses(!!errors.studentName)}
              aria-invalid={!!errors.studentName}
              aria-describedby={errors.studentName ? `${fid("studentName")}-error` : undefined}
            />
          </Field>
        )}

        {variant !== "contact" && (
          <SelectField
            id={fid("studentClass")}
            name="studentClass"
            label="Student's class"
            placeholder="Select class"
            options={classOptions}
            error={errors.studentClass}
            required
          />
        )}

        <SelectField
          id={fid("courseInterest")}
          name="courseInterest"
          label={variant === "contact" ? "Course of interest (optional)" : "Course of interest"}
          placeholder="Select a course"
          options={[...courses.map((c) => c.title), NOT_SURE_COURSE]}
          defaultValue={defaultCourse}
          error={errors.courseInterest}
          className={variant === "demo" ? undefined : "sm:col-span-2"}
        />

        {variant === "demo" && (
          <SelectField
            id={fid("preferredTime")}
            name="preferredTime"
            label="Preferred demo time"
            placeholder="Select a time"
            options={preferredTimes}
            error={errors.preferredTime}
            required
          />
        )}

        <Field id={fid("message")} label={t.message} error={errors.message} required={variant === "contact"} className="sm:col-span-2">
          <textarea
            id={fid("message")}
            name="message"
            rows={variant === "contact" ? 5 : 3}
            maxLength={1000}
            className={inputClasses(!!errors.message, "h-auto py-3")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? `${fid("message")}-error` : undefined}
            aria-required={variant === "contact" || undefined}
          />
        </Field>
      </div>

      <div aria-live="polite" className="mt-5 empty:mt-0">
        {general && (
          <p id={fid("general")} className="border-l-2 border-error py-1 pl-3 text-sm text-error">
            {general}
          </p>
        )}
      </div>

      <button type="submit" disabled={pending} aria-disabled={pending} className={buttonClasses({ className: "mt-6 w-full sm:w-auto sm:min-w-56" })}>
        {pending ? (
          <>
            <LoaderCircle aria-hidden className="size-5 animate-spin" />
            Sending…
          </>
        ) : (
          t.submit
        )}
      </button>
      <p className="mt-4 text-sm text-muted">
        We use your details only to contact you about your enquiry. See the{" "}
        <Link href="/privacy" className="link">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
