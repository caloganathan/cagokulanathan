"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CircleCheck } from "lucide-react";
import { segments } from "@/content/segments";
import { track } from "@/lib/analytics";
import { site } from "@/content/site";
import { Turnstile, resetTurnstile } from "@/components/turnstile";

const states = [
  "Tamil Nadu",
  "Kerala",
  "Karnataka",
  "Andhra Pradesh",
  "Telangana",
  "Maharashtra",
  "Gujarat",
  "Other Indian state",
  "Outside India",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const prefill = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("prefill") ?? "",
    () => "",
  );
  const [problem, setProblem] = useState<string | null>(null);
  const problemValue = problem ?? prefill;
  const [sentTo, setSentTo] = useState("");
  const thanks = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent" && thanks.current) {
      thanks.current.focus();
      thanks.current.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [status]);

  if (status === "sent") {
    return (
      <div
        ref={thanks}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 outline-none md:p-10"
      >
        <CircleCheck aria-hidden className="size-10 text-[var(--forest)]" strokeWidth={1.5} />
        <h2 className="mt-4 font-serif text-2xl md:text-3xl">Thank you for reaching out.</h2>
        <p className="mt-3 text-[var(--muted)]">
          Your enquiry has reached JK Advisory, and we have noted the details you shared. We shall respond within 24 hours (IST).
        </p>
        {sentTo ? (
          <p className="mt-3 text-[var(--muted)]">
            A confirmation has been sent to <span className="font-semibold text-[var(--ink)]">{sentTo}</span>. If it is not in your inbox, please check the spam folder.
          </p>
        ) : null}
        <button
          type="button"
          className="mt-6 min-h-11 rounded-full border border-[var(--forest)] px-5 font-semibold text-[var(--forest)]"
          onClick={() => {
            setStatus("idle");
            setMessage("");
            setProblem(null);
            setSentTo("");
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={async (event) => {
        event.preventDefault();
        setStatus("sending");
        const formElement = event.currentTarget;
        const form = new FormData(formElement);
        const payload: Record<string, FormDataEntryValue> = Object.fromEntries(
          form.entries(),
        );
        payload.turnstileToken = String(payload["cf-turnstile-response"] ?? "");
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const body = (await response.json().catch(() => ({}))) as { message?: string };
        resetTurnstile();
        if (!response.ok) {
          setStatus("error");
          setMessage(body.message || "The message could not be sent.");
          return;
        }
        setSentTo(String(payload.email || ""));
        setStatus("sent");
        setMessage(body.message || "Received.");
        track("form_submit", { segment: String(payload.segment || "") });
        formElement.reset();
      }}
    >
      <input
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        name="website"
        aria-hidden="true"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          Name
          <input
            required
            name="name"
            className="min-h-11 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3"
          />
        </label>
        <label className="grid gap-1 text-sm">
          Email
          <input
            required
            type="email"
            name="email"
            className="min-h-11 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3"
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          Company
          <input
            required
            name="company"
            className="min-h-11 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3"
          />
        </label>
        <label className="grid gap-1 text-sm">
          Role
          <input
            required
            name="role"
            className="min-h-11 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3"
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          I am a
          <select
            name="segment"
            className="min-h-11 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3"
            defaultValue={segments[0].id}
          >
            {segments.map((segment) => (
              <option key={segment.id} value={segment.id}>
                {segment.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm">
          State
          <select
            name="state"
            className="min-h-11 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3"
            defaultValue="Tamil Nadu"
          >
            {states.map((state) => (
              <option key={state}>{state}</option>
            ))}
          </select>
        </label>
      </div>
      <label className="grid gap-1 text-sm">
        Preferred channel
        <select
          name="channel"
          className="min-h-11 rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3"
          defaultValue="email"
        >
          <option value="whatsapp">WhatsApp</option>
          <option value="email">Email</option>
          <option value="call">Call</option>
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        The bottleneck
        <textarea
          required
          name="problem"
          rows={5}
          value={problemValue}
          onChange={(event) => setProblem(event.target.value)}
          className="rounded-xl border border-[var(--line)] bg-[var(--paper)] px-3 py-2"
        />
      </label>
      <Turnstile siteKey={site.turnstileSiteKey} />
      <label className="flex items-start gap-3 text-sm">
        <input required type="checkbox" name="consent" className="mt-1 size-4" />
        <span>
          I consent to JK Advisory using my name, company, role, state and the problem I
          describe to reply to this enquiry. The purpose is to respond to you. I can
          withdraw consent by writing to the contact on the privacy notice.
        </span>
      </label>
      <button
        className="min-h-11 rounded-full bg-[var(--forest)] px-4 font-semibold text-white"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending" : "Send to Dr. Gokul"}
      </button>
      {message && status === "error" ? (
        <p role="alert" className="rounded-xl border border-[var(--line)] px-3 py-2 text-sm">
          {message}
        </p>
      ) : null}
    </form>
  );
}
