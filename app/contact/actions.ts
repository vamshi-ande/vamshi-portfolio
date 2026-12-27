"use server";

import { headers } from "next/headers";
import { enquiries, site } from "@/lib/site";

type Field = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<Field, string>>;
  values?: { name: string; email: string; company: string; topic: string; message: string };
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 3;
const MIN_FILL_MS = 2_500;

// ponytail: per-instance memory. On a multi-instance host, move both maps to a shared store (Redis/KV).
const attempts = new Map<string, number[]>();
const delivered = new Map<string, number>();

function prune(now: number) {
  if (attempts.size + delivered.size < 2_000) return;
  for (const [k, ts] of attempts) if (ts.every((t) => now - t > WINDOW_MS)) attempts.delete(k);
  for (const [k, t] of delivered) if (now - t > WINDOW_MS) delivered.delete(k);
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

export async function sendMessage(_prev: ContactState, form: FormData): Promise<ContactState> {
  const values = {
    name: String(form.get("name") ?? "").trim().slice(0, 120),
    email: String(form.get("email") ?? "").trim().slice(0, 200),
    company: String(form.get("company") ?? "").trim().slice(0, 160),
    topic: String(form.get("topic") ?? ""),
    message: String(form.get("message") ?? "").trim().slice(0, 5_000),
  };
  const direct = `You can also email ${site.email}.`;

  // Bot checks: a hidden field people never see, and a form completed faster than a person could.
  const started = Number(form.get("started"));
  if (form.get("website") || !started || Date.now() - started < MIN_FILL_MS) {
    return { status: "error", message: `That submission looked automated, so it wasn't sent. Please try again, or email ${site.email}.`, values };
  }

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please tell me your name.";
  if (!EMAIL.test(values.email)) errors.email = "That email address doesn't look right.";
  if (values.message.length < 20) errors.message = "A little more detail, please. At least 20 characters.";
  if (Object.keys(errors).length) return { status: "error", message: "Please check the highlighted fields.", errors, values };

  const now = Date.now();
  prune(now);
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    return { status: "error", message: `Too many messages in a few minutes. Please wait a little. ${direct}`, values };
  }

  // Duplicate guard: the same message from the same sender was already delivered.
  const fingerprint = `${values.email.toLowerCase()}|${values.message}`;
  if (now - (delivered.get(fingerprint) ?? 0) < WINDOW_MS) {
    return { status: "success", message: "This exact message was already delivered a few minutes ago. No need to send it again." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!apiKey || !from) {
    console.error("[contact] RESEND_API_KEY and CONTACT_FROM_EMAIL must be set to deliver messages.");
    return { status: "error", message: `The form can't deliver messages right now, so nothing was sent. ${direct}`, values };
  }

  attempts.set(ip, [...recent, now]);
  const topic = (enquiries as readonly string[]).includes(values.topic) ? values.topic : "Not specified";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: oneLine(`Portfolio enquiry · ${topic} · ${values.name}`),
        text: [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Company: ${values.company || "—"}`,
          `Topic: ${topic}`,
          "",
          values.message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend rejected the message", res.status, await res.text());
      return { status: "error", message: `Sending failed on my side, so nothing was delivered. ${direct}`, values };
    }
  } catch (err) {
    console.error("[contact] Could not reach Resend", err);
    return { status: "error", message: `Sending failed on my side, so nothing was delivered. ${direct}`, values };
  }

  delivered.set(fingerprint, now);
  return {
    status: "success",
    message: `Thanks, ${values.name.split(" ")[0]}. Your message was delivered. I'll reply to ${values.email}.`,
  };
}
