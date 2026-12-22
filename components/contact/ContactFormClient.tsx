"use client";

import { useState } from "react";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { eventTypes, group } from "@/lib/data";

export default function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState(eventTypes[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Booking Inquiry: ${eventType} — ${name || "AGP Music"}`,
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nEvent Type: ${eventType}\n\n${message}`,
    );
    setSubmitted(true);
    window.location.href = `mailto:${group.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
      {/* Left Info Column */}
      <div className="space-y-10 lg:col-span-4">
        <div className="border-t border-line-strong pt-6">
          <p className="eyebrow text-ink-subtle">Direct Correspondence</p>
          <a
            href={`mailto:${group.email}`}
            className="mt-3 block font-display text-2xl font-normal text-ink transition-colors hover:text-sapphire dark:hover:text-gold-light"
          >
            {group.email}
          </a>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Available for church services, concerts, conferences, and gospel
            worship gatherings.
          </p>
        </div>

        <div className="border-t border-line-strong pt-6">
          <p className="eyebrow text-ink-subtle">Ministry Base</p>
          <p className="mt-3 font-display text-xl font-normal text-ink">
            {group.location}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Brotherhood of the Cross and Star (BCS) white garment gospel music
            collective.
          </p>
        </div>
      </div>

      {/* Right Clean Editorial Form */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-line-strong pt-6 lg:col-span-8"
      >
        <p className="eyebrow text-sapphire dark:text-gold-light">
          Booking Inquiry
        </p>

        {submitted && (
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-gold/50 bg-gold/10 px-4 py-3 text-sm font-medium text-ink">
            <FiCheckCircle
              className="h-4 w-4 shrink-0 text-gold-dark dark:text-gold-light"
              aria-hidden="true"
            />
            Opening your email client with your inquiry details pre-filled.
          </div>
        )}

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-name"
              className="text-xs font-semibold uppercase tracking-refined text-ink-muted"
            >
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name or organization"
              className="editorial-input"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="contact-email"
              className="text-xs font-semibold uppercase tracking-refined text-ink-muted"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="editorial-input"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <label
            htmlFor="contact-event"
            className="text-xs font-semibold uppercase tracking-refined text-ink-muted"
          >
            Event Type
          </label>
          <select
            id="contact-event"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="editorial-input"
          >
            {eventTypes.map((type) => (
              <option key={type} value={type} className="bg-card text-ink">
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <label
            htmlFor="contact-message"
            className="text-xs font-semibold uppercase tracking-refined text-ink-muted"
          >
            Event Details
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your proposed date, city, venue, and vision for the gathering..."
            className="w-full rounded-xl border border-line-strong bg-card p-4 text-sm font-medium text-ink placeholder:text-ink-subtle transition-colors focus:border-sapphire focus:outline-none focus:ring-1 focus:ring-sapphire dark:focus:border-gold dark:focus:ring-gold"
          />
        </div>

        <button type="submit" className="btn-primary mt-8">
          Submit Inquiry
          <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
