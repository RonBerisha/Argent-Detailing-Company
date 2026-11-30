import { bookingValues, hours, site } from "./data";

/**
 * Shared booking validation — used by the client form for instant feedback
 * and re-run on the server in /api/booking so it can't be bypassed.
 */

export type BookingInput = {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string; // YYYY-MM-DD
  vehicle?: string;
  message?: string;
  /** honeypot — must stay empty */
  company?: string;
};

export type BookingField = "name" | "email" | "phone" | "service" | "date" | "vehicle" | "message";
export type BookingErrors = Partial<Record<BookingField, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_RE = /^[+()\-.\s\d]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const closedDays = new Set<number>(hours.filter((h) => h.open === null).map((h) => h.day));

/**
 * Today's date (YYYY-MM-DD) in the studio's timezone, so the browser and the
 * server (UTC on Vercel) always agree on what "tomorrow" means.
 */
export function todayISO(now = new Date()) {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: site.timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function addDaysISO(iso: string, days: number) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().slice(0, 10);
}

/** Earliest bookable date is tomorrow; latest is 6 months out. */
export function dateBounds(now = new Date()) {
  const today = todayISO(now);
  return { min: addDaysISO(today, 1), max: addDaysISO(today, 183) };
}

function weekdayOf(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

function isRealDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

export function validateField(field: BookingField, raw: string, now = new Date()): string | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      if (!value) return "Please enter your full name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      if (value.length > 80) return "Name must be under 80 characters.";
      return;
    case "email":
      if (!value) return "Please enter your email address.";
      if (value.length > 120 || !EMAIL_RE.test(value)) return "Enter a valid email, e.g. name@domain.com.";
      return;
    case "phone": {
      if (!value) return "Please enter a phone number.";
      const digits = value.replace(/\D/g, "");
      if (!PHONE_ALLOWED_RE.test(value) || digits.length < 7 || digits.length > 15)
        return "Enter a valid phone number (7–15 digits).";
      return;
    }
    case "service":
      if (!value) return "Please choose a service.";
      if (!bookingValues.includes(value)) return "Please choose a service from the list.";
      return;
    case "date": {
      if (!value) return "Please choose a preferred date.";
      if (!DATE_RE.test(value) || !isRealDate(value)) return "Enter a valid date.";
      const { min, max } = dateBounds(now);
      if (value < min) return "Please choose a date from tomorrow onwards.";
      if (value > max) return "We book up to 6 months ahead — please choose an earlier date.";
      if (closedDays.has(weekdayOf(value))) return "The studio is closed on Sundays — please pick another day.";
      return;
    }
    case "vehicle":
      if (value.length > 80) return "Keep the vehicle description under 80 characters.";
      return;
    case "message":
      if (value.length > 1000) return "Notes must be under 1,000 characters.";
      return;
  }
}

export const requiredFields: BookingField[] = ["name", "email", "phone", "service", "date"];
const allFields: BookingField[] = [...requiredFields, "vehicle", "message"];

export function validateBooking(input: Partial<BookingInput>, now = new Date()): BookingErrors {
  const errors: BookingErrors = {};
  for (const field of allFields) {
    const raw = input[field];
    const error = validateField(field, typeof raw === "string" ? raw : "", now);
    if (error) errors[field] = error;
  }
  return errors;
}

/** Human-friendly reference, e.g. ARG-7K2Q9M */
export function bookingReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return `ARG-${out}`;
}
