import { NextResponse } from "next/server";
import { bookingReference, validateBooking, type BookingInput } from "@/lib/booking";
import { bookingOptions } from "@/lib/data";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 10_000;

function str(v: unknown) {
  return typeof v === "string" ? v.trim() : "";
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ ok: false, message: "Unsupported content type." }, { status: 415 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, message: "Request too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, message: "Malformed request." }, { status: 400 });
  }

  const input: BookingInput = {
    name: str(body.name),
    email: str(body.email),
    phone: str(body.phone),
    service: str(body.service),
    date: str(body.date),
    vehicle: str(body.vehicle),
    message: str(body.message),
    company: str(body.company),
  };

  // Honeypot: bots fill hidden fields. Pretend success so they don't retry.
  if (input.company) {
    return NextResponse.json({ ok: true, reference: bookingReference() }, { status: 200 });
  }

  const errors = validateBooking(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Please correct the highlighted fields.", errors },
      { status: 422 },
    );
  }

  const reference = bookingReference();
  const serviceLabel = bookingOptions.find((o) => o.value === input.service)?.label ?? input.service;
  const inquiry = {
    reference,
    receivedAt: new Date().toISOString(),
    name: input.name,
    email: input.email,
    phone: input.phone,
    service: serviceLabel,
    preferredDate: input.date,
    vehicle: input.vehicle || null,
    message: input.message || null,
  };

  const webhook = process.env.BOOKING_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(inquiry),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (err) {
      console.error("[booking] webhook delivery failed", err);
      return NextResponse.json(
        {
          ok: false,
          message: "We couldn't deliver your request just now. Please try again or call the studio.",
        },
        { status: 502 },
      );
    }
  } else {
    // No integration configured: record the inquiry in the server logs (visible in Vercel → Logs).
    console.info("[booking] new inquiry", inquiry);
  }

  return NextResponse.json({ ok: true, reference }, { status: 201 });
}

export function GET() {
  return NextResponse.json({ ok: false, message: "Method not allowed." }, { status: 405, headers: { Allow: "POST" } });
}
