"use client";

import { useState } from "react";
import { eventTypes } from "@/lib/data";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  fullName: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  message: "",
};

const fieldBase =
  "w-full rounded-xl border-2 bg-canvas px-4 py-3 font-body text-sm text-ink placeholder:text-ink-subtle transition-all focus:outline-none focus:ring-2 focus:ring-gold";

export default function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  function update<K extends keyof FormState>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(v: FormState): Errors {
    const next: Errors = {};
    if (!v.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!v.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!v.eventType) next.eventType = "Please select an event type.";
    if (!v.eventDate) next.eventDate = "Please choose an event date.";
    if (!v.message.trim()) next.message = "Please share a few details about your gathering.";
    return next;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setSubmittedData(null);
      return;
    }
    // No backend yet — log inquiry payload cleanly.
    console.log("AGP Music booking request:", values);
    setSubmittedData(values);
    setValues(initial);
  }

  const FieldError = ({ name }: { name: keyof FormState }) =>
    errors[name] ? (
      <p
        id={`${name}-error`}
        className="mt-1.5 font-body text-xs font-bold text-crimson dark:text-crimson-light"
        role="alert"
      >
        {errors[name]}
      </p>
    ) : null;

  if (submittedData) {
    return (
      <div
        className="cartoon-card p-8 sm:p-10"
        role="status"
        aria-live="polite"
      >
        <span className="label-meta rounded-full border-2 border-outline bg-gold px-3.5 py-1 text-sapphire-deep shadow-cartoon-sm">
          Inquiry Received
        </span>
        <h2 className="mt-5 font-display text-3xl font-extrabold text-ink">
          Thank you, {submittedData.fullName}.
        </h2>
        <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">
          Your booking details for{" "}
          <span className="font-bold text-ink">{submittedData.eventType}</span> on{" "}
          <span className="font-bold tabular-nums text-ink">{submittedData.eventDate}</span> have
          been logged. We will follow up via{" "}
          <span className="font-bold text-ink">{submittedData.email}</span>.
        </p>
        <div className="mt-8">
          <Button type="button" variant="sapphire" onClick={() => setSubmittedData(null)}>
            Send Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="cartoon-card space-y-6 p-6 sm:p-8">
      <div>
        <label htmlFor="fullName" className="label-meta text-ink">
          Full Name
        </label>
        <input
          id="fullName"
          type="text"
          value={values.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          className={cn(
            fieldBase,
            "mt-2",
            errors.fullName ? "border-crimson" : "border-outline",
          )}
          placeholder="Your full name"
        />
        <FieldError name="fullName" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="label-meta text-ink">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(
              fieldBase,
              "mt-2",
              errors.email ? "border-crimson" : "border-outline",
            )}
            placeholder="you@example.com"
          />
          <FieldError name="email" />
        </div>

        <div>
          <label htmlFor="phone" className="label-meta text-ink">
            Phone <span className="normal-case tracking-normal text-ink-subtle">(optional)</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={cn(fieldBase, "mt-2 border-outline")}
            placeholder="+1 555 000 0000"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="eventType" className="label-meta text-ink">
            Event Type
          </label>
          <select
            id="eventType"
            value={values.eventType}
            onChange={(e) => update("eventType", e.target.value)}
            aria-invalid={!!errors.eventType}
            aria-describedby={errors.eventType ? "eventType-error" : undefined}
            className={cn(
              fieldBase,
              "mt-2 appearance-none",
              errors.eventType ? "border-crimson" : "border-outline",
              values.eventType ? "text-ink" : "text-ink-subtle",
            )}
          >
            <option value="" disabled>
              Select event type
            </option>
            {eventTypes.map((type) => (
              <option key={type} value={type} className="bg-card text-ink">
                {type}
              </option>
            ))}
          </select>
          <FieldError name="eventType" />
        </div>

        <div>
          <label htmlFor="eventDate" className="label-meta text-ink">
            Event Date
          </label>
          <input
            id="eventDate"
            type="date"
            value={values.eventDate}
            onChange={(e) => update("eventDate", e.target.value)}
            aria-invalid={!!errors.eventDate}
            aria-describedby={errors.eventDate ? "eventDate-error" : undefined}
            className={cn(
              fieldBase,
              "mt-2 [color-scheme:light] dark:[color-scheme:dark]",
              errors.eventDate ? "border-crimson" : "border-outline",
            )}
          />
          <FieldError name="eventDate" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="label-meta text-ink">
          Event Details
        </label>
        <textarea
          id="message"
          rows={5}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(
            fieldBase,
            "mt-2 resize-none",
            errors.message ? "border-crimson" : "border-outline",
          )}
          placeholder="Tell us about your gathering, venue, city, and expected attendance."
        />
        <FieldError name="message" />
      </div>

      <Button type="submit" variant="primary" className="w-full sm:w-auto">
        Send Booking Request
      </Button>
    </form>
  );
}
