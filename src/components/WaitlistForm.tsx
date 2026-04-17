"use client";

import { useState } from "react";
import { opportunity } from "@/lib/opportunity";

type Status = "idle" | "loading" | "success" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (response.ok && data.ok) {
        setStatus("success");
        setMessage(opportunity.cta.success);
        setEmail("");
      } else {
        setStatus("error");
        setMessage(
          data.error === "invalid_email"
            ? "That email doesn't look right."
            : "Something went wrong. Try again in a moment.",
        );
      }
    } catch {
      setStatus("error");
      setMessage("Network error — please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-6 text-center text-green-900 dark:border-green-900 dark:bg-green-950 dark:text-green-100">
        <p className="font-medium">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row">
      <label className="sr-only" htmlFor="email">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder={opportunity.cta.placeholder}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        disabled={status === "loading"}
        className="h-11 flex-1 rounded-xl border border-neutral-300 bg-white px-4 text-sm outline-none transition focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/30 disabled:opacity-50 dark:border-neutral-700 dark:bg-neutral-900"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="h-11 rounded-xl bg-[var(--accent-color)] px-5 text-sm font-medium text-white shadow-sm transition hover:opacity-90 disabled:opacity-50"
      >
        {status === "loading" ? "Joining…" : opportunity.cta.primary}
      </button>
      {status === "error" && (
        <p
          role="alert"
          className="mt-2 basis-full text-center text-sm text-red-600 sm:text-left dark:text-red-400"
        >
          {message}
        </p>
      )}
    </form>
  );
}
