"use client";

import { flushSync } from "react-dom";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL } from "@/content";
import SocialLinks from "../libs/socialLinks";

type Status = "idle" | "submitting" | "succeeded" | "error";

const FALLBACK_ERROR = `Your message wasn't sent. Check your connection and try again, or email ${CONTACT_EMAIL}.`;
const FIELD =
  "mt-1.5 block w-full rounded-lg border border-field-input bg-field-deep px-3.5 py-3 text-on-field";

export default function Contact(): React.ReactElement {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const confirmation = useRef<HTMLDivElement>(null);
  const errorBox = useRef<HTMLParagraphElement>(null);
  const nameField = useRef<HTMLInputElement>(null);

  // Bring the result into view, for keyboard and screen reader users too.
  useEffect(() => {
    if (status === "succeeded") confirmation.current?.focus();
    if (status === "error") errorBox.current?.focus();
  }, [status]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });

      if (response.ok) {
        setStatus("succeeded");
        return;
      }
      const body = await response.json().catch(() => null);
      setErrorMessage(body?.error || FALLBACK_ERROR);
    } catch {
      setErrorMessage(FALLBACK_ERROR);
    }
    setStatus("error");
  };

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <h2 className="section-title">Tell me what you&rsquo;re building</h2>
        <p className="mt-5 max-w-md text-lg text-on-field-muted">
          A proposal, a question or just a chat: write here or email me
          directly. If you&rsquo;re nearby, the coffee is on me.
        </p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-7 inline-block break-all font-display text-xl font-medium text-pyrite underline decoration-1 underline-offset-8 hover:decoration-2"
        >
          {CONTACT_EMAIL}
        </a>
        <SocialLinks className="mt-10" />
      </div>

      {status === "succeeded" ? (
        <div ref={confirmation} tabIndex={-1} className="self-start scroll-mt-28 rounded-xl border border-field-input p-8">
          <h3 className="text-2xl font-semibold">Message sent</h3>
          <p className="mt-3 text-on-field-muted">
            Thank you. I&rsquo;ll reply to the email address you gave.
          </p>
          <button
            type="button"
            onClick={() => {
              flushSync(() => setStatus("idle"));
              nameField.current?.focus();
            }}
            className="mt-6 font-semibold underline underline-offset-4"
          >
            Write another message
          </button>
        </div>
      ) : (
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="font-semibold">Name</label>
            <input ref={nameField} type="text" name="name" id="name" required maxLength={100} autoComplete="name" className={FIELD} />
          </div>
          <div>
            <label htmlFor="email" className="font-semibold">Email</label>
            <input type="email" name="email" id="email" required maxLength={254} autoComplete="email" className={FIELD} />
          </div>
        </div>
        <div>
          <label htmlFor="message" className="font-semibold">Message</label>
          <textarea name="message" id="message" required rows={6} maxLength={5000} className={FIELD} />
        </div>
        {/* Hidden from people; bots that fill every field give themselves away. */}
        <div className="hidden" aria-hidden>
          <label htmlFor="website">Leave this empty</label>
          <input type="text" name="website" id="website" tabIndex={-1} autoComplete="off" />
        </div>
        <button
          type="submit"
          aria-disabled={status === "submitting"}
          className="rounded-lg bg-pyrite px-6 py-3 font-semibold text-[#131a3a] transition-colors hover:bg-[#ffd772] aria-disabled:cursor-wait aria-disabled:opacity-60"
        >
          {status === "submitting" ? "Sending message…" : "Send message"}
        </button>
        <div aria-live="polite">
          {status === "error" && (
            <p ref={errorBox} tabIndex={-1} className="scroll-mb-8 border-l-4 border-pyrite pl-4">{errorMessage}</p>
          )}
        </div>
      </form>
      )}
    </div>
  );
}
