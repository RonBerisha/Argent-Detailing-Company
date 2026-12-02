"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AlertCircle, ArrowUpRight, CalendarDays, Check, ChevronDown, Loader2, RotateCcw } from "lucide-react";
import {
  dateBounds,
  requiredFields,
  validateBooking,
  validateField,
  type BookingErrors,
  type BookingField,
} from "@/lib/booking";
import { bookingOptions, bookingValues, hours, site } from "@/lib/data";
import { SELECT_SERVICE_EVENT } from "./BookServiceLink";

type Values = Record<BookingField, string>;
type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; reference: string; snapshot: Values }
  | { kind: "error"; message: string };

const empty: Values = { name: "", email: "", phone: "", service: "", date: "", vehicle: "", message: "" };
const fieldOrder: BookingField[] = ["name", "email", "phone", "service", "date", "vehicle", "message"];

function formatDate(iso: string) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function hoursFor(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const day = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return hours.find((h) => h.day === day);
}

export function BookingForm() {
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [touched, setTouched] = useState<Partial<Record<BookingField, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [bounds, setBounds] = useState<{ min?: string; max?: string }>({});
  const [honeypot, setHoneypot] = useState("");
  // When a service arrives pre-selected (from a "Book" button), show it as a locked summary
  const [locked, setLocked] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);

  // Date limits depend on "today", so compute them on the client (page is statically rendered)
  useEffect(() => setBounds(dateBounds()), []);

  const preselect = useCallback((serviceId: string) => {
    if (!bookingValues.includes(serviceId)) return;
    setStatus((s) => (s.kind === "success" ? { kind: "idle" } : s));
    setValues((v) => ({ ...v, service: serviceId }));
    setLocked(true);
    setErrors((e) => ({ ...e, service: undefined }));
    // Move keyboard focus into the form without fighting the smooth scroll
    window.setTimeout(() => document.getElementById(id("name"))?.focus({ preventScroll: true }), 50);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Pre-select from "Book this service" buttons and from ?service= links
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("service");
    if (fromUrl && bookingValues.includes(fromUrl)) {
      setValues((v) => ({ ...v, service: fromUrl }));
      setLocked(true);
    }
    const onSelect = (e: Event) => preselect((e as CustomEvent<string>).detail);
    window.addEventListener(SELECT_SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelect);
  }, [preselect]);

  const update = (field: BookingField, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (touched[field] || errors[field]) setErrors((e) => ({ ...e, [field]: validateField(field, value) }));
    if (status.kind === "error") setStatus({ kind: "idle" });
  };

  const blur = (field: BookingField) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((e) => ({ ...e, [field]: validateField(field, values[field]) }));
  };

  const focusFirstError = (errs: BookingErrors) => {
    const first = fieldOrder.find((f) => errs[f]);
    if (first) document.getElementById(id(first))?.focus();
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status.kind === "submitting") return;

    const errs = validateBooking(values);
    setErrors(errs);
    setTouched(Object.fromEntries(fieldOrder.map((f) => [f, true])));
    if (Object.keys(errs).length > 0) {
      setStatus({ kind: "error", message: "Please check the highlighted fields and try again." });
      focusFirstError(errs);
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, company: honeypot }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: true; reference: string }
        | { ok: false; message?: string; errors?: BookingErrors }
        | null;

      if (res.ok && data?.ok) {
        setStatus({ kind: "success", reference: data.reference, snapshot: values });
        return;
      }
      if (data && !data.ok && data.errors) {
        setErrors(data.errors);
        focusFirstError(data.errors);
      }
      setStatus({
        kind: "error",
        message: (data && !data.ok && data.message) || "Something went wrong on our side. Please try again.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn't reach the studio. Check your connection and try again.",
      });
    }
  };

  // Move focus to the result so screen-reader and keyboard users land on it
  useEffect(() => {
    if (status.kind === "success") successRef.current?.focus();
    if (status.kind === "error" && Object.keys(errors).length === 0) alertRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status.kind]);

  const reset = () => {
    setValues(empty);
    setLocked(false);
    setErrors({});
    setTouched({});
    setStatus({ kind: "idle" });
    window.setTimeout(() => document.getElementById(id("name"))?.focus(), 0);
  };

  /* ---------- Success state ---------- */
  if (status.kind === "success") {
    const s = status.snapshot;
    const serviceLabel = bookingOptions.find((o) => o.value === s.service)?.label.split(" — ")[0] ?? s.service;
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="animate-fade outline-none"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center border border-success/40 text-success">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-8 font-wide text-3xl font-medium uppercase tracking-[-0.02em]">Request received</h3>
        <p className="mt-4 max-w-md leading-relaxed text-silver">
          Thanks, {s.name.split(" ")[0]}. Fixed quote within two business hours.
        </p>

        <dl className="mt-10 divide-y divide-line border-y border-line">
          {[
            ["Reference", status.reference],
            ["Service", serviceLabel],
            ["Preferred date", formatDate(s.date)],
            ["Confirmation to", s.email],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
              <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">{k}</dt>
              <dd className={`text-pearl ${k === "Reference" ? "font-mono tracking-[0.12em]" : ""}`}>{v}</dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={reset}
          className="mt-10 inline-flex h-12 items-center gap-3 border border-line px-5 font-mono text-[11px] uppercase tracking-[0.2em] text-silver transition-colors hover:border-pearl hover:text-pearl"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Make another request
        </button>
      </div>
    );
  }

  /* ---------- Form ---------- */
  const submitting = status.kind === "submitting";
  const selectedLabel = bookingOptions.find((o) => o.value === values.service)?.label ?? "";
  const dateInfo = values.date && !errors.date && /^\d{4}-\d{2}-\d{2}$/.test(values.date) ? hoursFor(values.date) : null;

  const fieldClass = (f: BookingField, muted = false) =>
    `peer block w-full border-0 border-b bg-transparent px-0 pb-3 pt-2 text-base ${muted ? "text-mute" : "text-pearl"} placeholder:text-mute/70 transition-colors duration-300 focus:outline-none focus:ring-0 ${
      errors[f] ? "border-danger focus:border-danger" : "border-line hover:border-silver/60 focus:border-pearl"
    }`;

  const label = (f: BookingField, text: string, optional = false) => (
    <label htmlFor={id(f)} className="flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-silver">
      <span>
        {text}
        {!optional && (
          <span aria-hidden="true" className="ml-1 text-pearl">
            *
          </span>
        )}
      </span>
      {optional && <span className="text-mute">Optional</span>}
    </label>
  );

  const errorText = (f: BookingField) =>
    errors[f] ? (
      <p id={id(`${f}-error`)} className="mt-2 flex items-start gap-2 text-sm text-danger">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        {errors[f]}
      </p>
    ) : null;

  const a11y = (f: BookingField, extraDescribedBy?: string) => ({
    id: id(f),
    name: f,
    "aria-invalid": errors[f] ? true : undefined,
    "aria-required": requiredFields.includes(f) || undefined,
    "aria-describedby": [errors[f] ? id(`${f}-error`) : null, extraDescribedBy].filter(Boolean).join(" ") || undefined,
    onBlur: () => blur(f),
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={id("required-note")} className="relative">
      {status.kind === "error" && (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="mb-10 flex items-start gap-3 border border-danger/40 bg-danger/[0.06] p-4 text-sm text-pearl outline-none"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
          <div>
            <p>{status.message}</p>
            <p className="mt-1 text-silver">
              Prefer to talk? Call{" "}
              <a href={site.phoneHref} className="text-pearl underline underline-offset-4">
                {site.phone}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <div className="sm:col-span-2">
          {label("name", "Full name")}
          <input
            {...a11y("name")}
            type="text"
            autoComplete="name"
            placeholder="Alex Morgan"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            className={fieldClass("name")}
          />
          {errorText("name")}
        </div>

        <div>
          {label("email", "Email")}
          <input
            {...a11y("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="alex@email.com"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            className={fieldClass("email")}
          />
          {errorText("email")}
        </div>

        <div>
          {label("phone", "Phone")}
          <input
            {...a11y("phone")}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+383 44 000 000"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={fieldClass("phone")}
          />
          {errorText("phone")}
        </div>

        {locked && values.service ? (
          <div className="sm:col-span-2">
            <p id={id("service-label")} className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver">
              Service
            </p>
            <div
              role="group"
              aria-labelledby={id("service-label")}
              className="mt-3 flex items-center justify-between gap-4 border border-chrome/30 bg-pearl/[0.04] px-5 py-4"
            >
              <div className="flex items-center gap-4">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-chrome/40 text-chrome">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semiwide text-lg font-medium text-pearl">
                    {selectedLabel.split(" — ")[0]}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
                    {selectedLabel.split(" — ")[1]}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLocked(false);
                  window.setTimeout(() => document.getElementById(id("service"))?.focus(), 0);
                }}
                className="inline-flex h-11 shrink-0 items-center font-mono text-[11px] uppercase tracking-[0.2em] text-silver underline decoration-silver/40 underline-offset-[6px] transition-colors hover:text-pearl"
              >
                Change
              </button>
            </div>
          </div>
        ) : (
        <div className="sm:col-span-2">
          {label("service", "Service")}
          <div className="relative">
            <select
              {...a11y("service")}
              value={values.service}
              onChange={(e) => {
                update("service", e.target.value);
                setTouched((t) => ({ ...t, service: true }));
                setErrors((er) => ({ ...er, service: validateField("service", e.target.value) }));
              }}
              className={`${fieldClass("service", !values.service)} appearance-none pr-10`}
            >
              <option value="" disabled className="bg-graphite text-mute">
                Choose a service or package
              </option>
              <optgroup label="Services" className="bg-graphite text-silver">
                {bookingOptions.slice(0, 4).map((o) => (
                  <option key={o.value} value={o.value} className="bg-graphite text-pearl">
                    {o.label}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Packages" className="bg-graphite text-silver">
                {bookingOptions.slice(4, 7).map((o) => (
                  <option key={o.value} value={o.value} className="bg-graphite text-pearl">
                    {o.label}
                  </option>
                ))}
              </optgroup>
              <option value="consultation" className="bg-graphite text-pearl">
                Not sure yet — advise me
              </option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-silver"
              aria-hidden="true"
            />
          </div>
          {errorText("service")}
        </div>
        )}

        <div>
          {label("date", "Preferred date")}
          <div className="relative">
            <input
              {...a11y("date", id("date-hint"))}
              type="date"
              min={bounds.min}
              max={bounds.max}
              value={values.date}
              onChange={(e) => update("date", e.target.value)}
              className={`${fieldClass("date", !values.date)} [color-scheme:dark]`}
            />
          </div>
          {errorText("date")}
          <p id={id("date-hint")} className="mt-2 flex items-center gap-2 text-xs text-mute">
            <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {dateInfo?.open
              ? `${formatDate(values.date).split(" ")[0]} — studio open ${dateInfo.open}–${dateInfo.close}`
              : "Mon–Sat. We confirm the exact drop-off time."}
          </p>
        </div>

        <div>
          {label("vehicle", "Vehicle", true)}
          <input
            {...a11y("vehicle")}
            type="text"
            autoComplete="off"
            placeholder="e.g. 2022 Porsche 911"
            value={values.vehicle}
            onChange={(e) => update("vehicle", e.target.value)}
            className={fieldClass("vehicle")}
          />
          {errorText("vehicle")}
        </div>

        <div className="sm:col-span-2">
          {label("message", "Notes", true)}
          <textarea
            {...a11y("message")}
            rows={3}
            placeholder="Condition, concerns, timing…"
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            className={`${fieldClass("message")} resize-none`}
          />
          {errorText("message")}
        </div>

        {/* Honeypot — hidden from people and assistive tech */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={id("company")}>Company</label>
          <input
            id={id("company")}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>
      </div>

      <div className="mt-12 flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p id={id("required-note")} className="text-xs text-mute">
          <span className="text-pearl">*</span> Required. No payment until quote confirmed.
        </p>
        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="group inline-flex h-14 min-w-[15rem] items-center justify-between gap-6 bg-pearl px-7 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-chrome disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? "Sending request" : "Request booking"}
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          )}
        </button>
      </div>
    </form>
  );
}
