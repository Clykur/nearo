"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { BRAND } from "@/config/brand";

interface WaitlistFormProps {
  variant?: "hero" | "final";
  inputId?: string;
}

const ROLE_LABELS = {
  both: "Buy & sell",
  buyer: "Buy",
  seller: "Sell",
} as const;

export function WaitlistForm({
  variant = "hero",
  inputId = "waitlist-email",
}: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [neighbourhood, setNeighbourhood] = useState<string>("");
  const [submittedArea, setSubmittedArea] = useState<string>(BRAND.city);
  const [role, setRole] = useState<"both" | "buyer" | "seller">("both");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Enter a valid email address to reserve your spot.");
      return;
    }

    const cleanArea = neighbourhood.trim() || BRAND.city;
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          neighbourhood: cleanArea,
          role,
          source: variant === "hero" ? "Hero" : "CTA",
        }),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setSubmittedArea(cleanArea);
      setStatus("success");
      setMessage(data.message ?? "You are on the early access waitlist.");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Unable to connect right now. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border p-4 flex items-start gap-3"
        style={{
          backgroundColor: "var(--accent-soft)",
          borderColor: "var(--accent)",
        }}
      >
        <CheckCircle2
          size={18}
          strokeWidth={1.75}
          className="shrink-0 mt-0.5"
          style={{ color: "var(--accent-ink)" }}
        />
        <div className="space-y-1 text-sm">
          <p className="font-medium" style={{ color: "var(--text-primary)" }}>
            {message}
          </p>
          <p style={{ color: "var(--text-secondary)" }}>
            Neighbourhood priority:{" "}
            <span className="font-medium">{submittedArea}</span>
            {variant === "final" && (
              <>
                {" "}
                · Mode: <span className="font-medium">{ROLE_LABELS[role]}</span>
              </>
            )}
            . We will notify you as your 5 km cluster opens.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="text-xs font-medium underline underline-offset-4 pt-1 cursor-pointer"
            style={{ color: "var(--accent-ink)" }}
          >
            Add another email
          </button>
        </div>
      </div>
    );
  }

  if (variant === "hero") {
    return (
      <form onSubmit={handleSubmit} noValidate className="w-full max-w-xl">
        <div
          className="flex flex-col sm:flex-row gap-2 p-1.5 rounded-2xl sm:rounded-full border transition-colors focus-within:border-[var(--accent)]"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: status === "error" ? "var(--negative)" : "var(--border-strong)",
            boxShadow: "var(--shadow-sm)",
          }}
        >
          <label htmlFor={inputId} className="sr-only">
            Email address for waitlist
          </label>
          <input
            id={inputId}
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            disabled={status === "submitting"}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="you@domain.com"
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? `${inputId}-error` : undefined}
            className="w-full sm:flex-1 min-w-0 h-11 min-h-[44px] px-3.5 rounded-xl sm:rounded-full text-[15px] bg-transparent placeholder:opacity-60 focus:outline-none disabled:opacity-60"
            style={{ color: "var(--text-primary)" }}
          />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full sm:w-auto h-11 min-h-[44px] px-5 rounded-xl sm:rounded-full text-[14px] font-medium inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer transition-[background-color,transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
            style={{
              backgroundColor: "var(--btn-primary-bg)",
              color: "var(--btn-primary-fg)",
            }}
          >
            <span>{status === "submitting" ? "Joining..." : BRAND.ctaLabel}</span>
            {status === "submitting" ? (
              <Loader2 size={16} strokeWidth={1.75} className="animate-spin" />
            ) : (
              <ArrowRight size={16} strokeWidth={1.5} />
            )}
          </button>
        </div>
        {status === "error" ? (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="mt-2 text-[13px]"
            style={{ color: "var(--negative)" }}
          >
            {message}
          </p>
        ) : (
          <p className="mt-2.5 text-[13px]" style={{ color: "var(--text-muted)" }}>
            Free listings at launch · Opening neighbourhood by neighbourhood
          </p>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-2xl mx-auto space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={`${inputId}-neighbourhood`}
            className="block text-[13px] font-medium mb-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            Your neighbourhood
          </label>
          <input
            id={`${inputId}-neighbourhood`}
            type="text"
            autoComplete="address-level2"
            disabled={status === "submitting"}
            value={neighbourhood}
            onChange={(e) => setNeighbourhood(e.target.value)}
            placeholder="e.g. Indiranagar, Koramangala"
            className="w-full h-11 min-h-[44px] px-3.5 rounded-xl border text-[14px] transition-colors focus:border-[var(--accent)] disabled:opacity-60"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              color: "var(--text-primary)",
            }}
          />
        </div>
        <div>
          <span
            className="block text-[13px] font-medium mb-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            I plan to use {BRAND.name} to
          </span>
          <div
            role="radiogroup"
            aria-label="Usage preference"
            className="grid grid-cols-3 h-11 p-1 rounded-xl border"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
            }}
          >
            {(
              [
                { value: "both", label: "Both" },
                { value: "buy", label: "Buy" },
                { value: "sell", label: "Sell" },
              ] as const
            ).map((opt) => {
              const mapped = opt.value === "buy" ? "buyer" : opt.value === "sell" ? "seller" : "both";
              const active = role === mapped;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setRole(mapped)}
                  className="rounded-lg text-[13px] font-medium cursor-pointer transition-colors duration-150"
                  style={{
                    backgroundColor: active ? "var(--bg-raised)" : "transparent",
                    color: active ? "var(--text-primary)" : "var(--text-muted)",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          disabled={status === "submitting"}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Enter your email address"
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? `${inputId}-error` : undefined}
          className="w-full sm:flex-1 lg:w-full lg:flex-none xl:flex-1 h-12 min-h-[48px] px-4 rounded-xl border text-[15px] transition-colors focus:border-[var(--accent)] disabled:opacity-60"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: status === "error" ? "var(--negative)" : "var(--border-strong)",
            color: "var(--text-primary)",
          }}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:w-auto lg:w-full xl:w-auto h-12 min-h-[48px] px-6 rounded-full text-[14px] font-medium inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer transition-[background-color,transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
          style={{
            backgroundColor: "var(--btn-primary-bg)",
            color: "var(--btn-primary-fg)",
          }}
        >
          <span>{status === "submitting" ? "Joining..." : BRAND.ctaLabel}</span>
          {status === "submitting" ? (
            <Loader2 size={16} strokeWidth={1.75} className="animate-spin" />
          ) : (
            <ArrowRight size={16} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {status === "error" && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="text-[13px] text-left"
          style={{ color: "var(--negative)" }}
        >
          {message}
        </p>
      )}
    </form>
  );
}
