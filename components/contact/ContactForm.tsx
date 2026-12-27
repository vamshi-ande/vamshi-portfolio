"use client";

import * as motion from "motion/react-m";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendMessage, type ContactState } from "@/app/contact/actions";
import { enquiries } from "@/lib/site";

const initial: ContactState = { status: "idle", message: "" };
type Topic = (typeof enquiries)[number];

/** The question changes with the reason for writing. */
const ask: Record<Topic, string> = {
  Recruitment: "The role, the team, where it's based, and what you'd want solved in the first few months.",
  "Freelance project": "What it is, who it's for, your timeline, and what already exists.",
  Collaboration: "The idea, what you bring to it, and where I might fit.",
  "Something else": "Anything. Two lines are enough to start.",
};

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const [topic, setTopic] = useState<Topic>("Recruitment");
  const started = useRef<HTMLInputElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const v = state.values;
  const err = state.errors ?? {};

  // Move focus to the result so keyboard and screen-reader users hear it.
  useEffect(() => {
    if (state.status !== "idle") status.current?.focus();
  }, [state]);

  const stamp = () => {
    if (started.current && !started.current.value) started.current.value = String(Date.now());
  };
  const error = (k: "name" | "email" | "message") =>
    err[k] && (
      <p id={`${k}-error`} className="mt-2 font-[600] text-[#8a1238]">
        {err[k]}
      </p>
    );

  return (
    <form action={action} onFocusCapture={stamp} aria-describedby="form-status" className="form ui">
      {/* Bot traps: a field people never see, and the time the form was first touched. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input ref={started} type="hidden" name="started" defaultValue="" />

      <fieldset>
        <legend>What&apos;s this about?</legend>
        <div className="grid grid-cols-2 gap-px border border-ink bg-ink sm:grid-cols-4">
          {enquiries.map((t) => (
            <label key={t} className="relative cursor-pointer bg-mist">
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="peer sr-only" />
              {topic === t && <motion.span layoutId="topic" aria-hidden className="absolute inset-0 bg-ink" transition={{ duration: 0.35, ease: [0.76, 0, 0.18, 1] }} />}
              <span className="relative flex min-h-14 items-center px-4 py-3 font-[600] transition-colors duration-300 peer-checked:text-paper peer-focus-visible:outline-3 peer-focus-visible:-outline-offset-6 peer-focus-visible:outline-violet">{t}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-9 grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <div>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" required minLength={2} maxLength={120} autoComplete="name" defaultValue={v?.name} aria-invalid={!!err.name} aria-describedby={err.name ? "name-error" : undefined} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={v?.email} aria-invalid={!!err.email} aria-describedby={err.email ? "email-error" : undefined} />
          {error("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="company">
            Company or project <span className="soft font-[480]">(optional)</span>
          </label>
          <input id="company" name="company" maxLength={160} autoComplete="organization" defaultValue={v?.company} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message">Message</label>
          <p id="message-hint" className="soft mt-1">
            {ask[topic]}
          </p>
          <textarea id="message" name="message" required minLength={20} maxLength={5000} rows={5} defaultValue={v?.message} aria-invalid={!!err.message} aria-describedby={`message-hint${err.message ? " message-error" : ""}`} />
          {error("message")}
        </div>
      </div>

      <button type="submit" disabled={pending} className="mt-9 min-h-16 w-full bg-ink px-8 text-[1.125rem] font-[640] text-paper transition-colors hover:bg-[#5b3aa6] disabled:cursor-wait sm:w-auto">
        {pending ? "Sending" : "Send message"}
      </button>

      <div id="form-status" ref={status} tabIndex={-1} role="status" aria-live="polite" className={state.status === "idle" ? "sr-only" : `mt-6 border-l-4 py-2 pl-4 text-[1.0625rem] font-[560] outline-none ${state.status === "success" ? "border-ink" : "border-[#8a1238] text-[#8a1238]"}`}>
        {state.message}
      </div>
    </form>
  );
}
