"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { BRAND } from "@/config/brand";
import { formatWaitlistSource, trackEvent } from "@/lib/analytics";
import { isValidEmail, normalizeEmail } from "@/lib/waitlistValidation";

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
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorField, setErrorField] = useState<"email" | "consent" | null>(null);
  const [message, setMessage] = useState("");
  const formStartedRef = useRef(false);

  const markFormStarted = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackEvent("waitlist_form_start", { variant });
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    const trimmed = normalizeEmail(email);
    if (!isValidEmail(trimmed)) {
      setStatus("error");
      setErrorField("email");
      setMessage("Enter a valid email address to reserve your spot.");
      trackEvent("waitlist_submit_error", { variant, reason: "validation" });
      return;
    }

    if (!consent) {
      setStatus("error");
      setErrorField("consent");
      setMessage("Please confirm consent to join the early-access waitlist.");
      trackEvent("waitlist_submit_error", { variant, reason: "consent" });
      return;
    }

    const cleanArea = neighbourhood.trim().slice(0, 80) || BRAND.city;
    const baseSource = variant === "hero" ? "Hero" : "CTA";
    setStatus("submitting");
    setErrorField(null);
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          neighbourhood: cleanArea,
          role,
          consent: true,
          website,
          source: formatWaitlistSource(baseSource),
        }),
      });

      const rawText = await res.text();
      let data: {
        ok?: boolean;
        alreadyExists?: boolean;
        message?: string;
        error?: string;
      } = {};
      try {
        data = JSON.parse(rawText) as typeof data;
      } catch {
        data = {};
      }

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorField(null);
        setMessage(data.error ?? "Something went wrong. Please try again.");
        const reason =
          res.status === 409 || data.alreadyExists
            ? "duplicate"
            : res.status === 429
            ? "rate_limit"
            : res.status >= 500
            ? "server"
            : "validation";
        trackEvent("waitlist_submit_error", { variant, reason });
        return;
      }

      setSubmittedArea(cleanArea);
      setStatus("success");
      setErrorField(null);
      setMessage(data.message ?? "You are on the early access waitlist.");
      setEmail("");
      setConsent(false);
      formStartedRef.current = false;
      trackEvent("waitlist_submit_success", {
        variant,
        role,
        hasNeighbourhood: cleanArea !== BRAND.city,
      });
    } catch {
      setStatus("error");
      setErrorField(null);
      setMessage("Unable to connect right now. Please try again.");
      trackEvent("waitlist_submit_error", { variant, reason: "network" });
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border p-4 flex items-start gap-3 transition-opacity duration-200"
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
            className="text-xs font-medium underline underline-offset-4 pt-1 cursor-pointer min-h-[32px]"
            style={{ color: "var(--accent-ink)" }}
          >
            Add another email
          </button>
        </div>
      </div>
    );
  }

  const consentCheckbox = (
    <label
      htmlFor={`${inputId}-consent`}
      className="flex items-start gap-2.5 text-[12px] leading-[1.45] cursor-pointer select-none"
      style={{ color: "var(--text-secondary)" }}
    >
      <input
        id={`${inputId}-consent`}
        type="checkbox"
        checked={consent}
        disabled={status === "submitting"}
        onChange={(e) => {
          markFormStarted();
          setConsent(e.target.checked);
          if (status === "error" && errorField === "consent") {
            setStatus("idle");
            setErrorField(null);
          }
        }}
        className="mt-0.5 h-4 w-4 rounded shrink-0 accent-[var(--accent)] cursor-pointer"
      />
      <span>
        I agree to receive early-access updates for {BRAND.name} and accept the{" "}
        <Link
          href="/privacy"
          className="underline underline-offset-2 font-medium hover:opacity-80"
          style={{ color: "var(--text-primary)" }}
        >
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link
          href="/terms"
          className="underline underline-offset-2 font-medium hover:opacity-80"
          style={{ color: "var(--text-primary)" }}
        >
          Terms
        </Link>
        .
      </span>
    </label>
  );

  const honeypotField = (
    <div className="sr-only" aria-hidden="true">
      <label htmlFor={`${inputId}-website`}>Leave this field blank</label>
      <input
        id={`${inputId}-website`}
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />
    </div>
  );

  if (variant === "hero") {
    return (
      <form onSubmit={handleSubmit} noValidate className="w-full max-w-xl space-y-2.5">
        {honeypotField}
        <div
          className="flex flex-col sm:flex-row gap-2 p-1.5 rounded-2xl sm:rounded-full border transition-colors focus-within:border-[var(--accent)]"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor:
              status === "error" && errorField === "email"
                ? "var(--negative)"
                : "var(--border-strong)",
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
            maxLength={254}
            required
            disabled={status === "submitting"}
            value={email}
            onFocus={markFormStarted}
            onChange={(e) => {
              markFormStarted();
              setEmail(e.target.value);
              if (status === "error") {
                setStatus("idle");
                setErrorField(null);
              }
            }}
            placeholder="you@domain.com"
            aria-invalid={status === "error" && errorField === "email"}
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

        <div className="px-1">{consentCheckbox}</div>

        {status === "error" ? (
          <p
            id={`${inputId}-error`}
            role="alert"
            className="text-[13px] px-1"
            style={{ color: "var(--negative)" }}
          >
            {message}
          </p>
        ) : (
          <p className="text-[12.5px] px-1" style={{ color: "var(--text-muted)" }}>
            Free listings at launch · Opening neighbourhood by neighbourhood in {BRAND.city}
          </p>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-2xl mx-auto space-y-4">
      {honeypotField}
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
            maxLength={80}
            autoComplete="address-level2"
            disabled={status === "submitting"}
            value={neighbourhood}
            onFocus={markFormStarted}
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
        <fieldset>
          <legend
            className="block text-[13px] font-medium mb-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            I plan to use {BRAND.name} to
          </legend>
          <div
            className="grid grid-cols-3 h-11 p-1 rounded-xl border"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
            }}
          >
            {(
              [
                { value: "both", label: "Both" },
                { value: "buyer", label: "Buy" },
                { value: "seller", label: "Sell" },
              ] as const
            ).map((opt) => {
              const active = role === opt.value;
              return (
                <label
                  key={opt.value}
                  className="rounded-lg text-[13px] font-medium cursor-pointer transition-colors duration-150 flex items-center justify-center focus-within:ring-2 focus-within:ring-[var(--accent)]"
                  style={{
                    backgroundColor: active ? "var(--bg-raised)" : "transparent",
                    color: active ? "var(--text-primary)" : "var(--text-muted)",
                  }}
                >
                  <input
                    type="radio"
                    name={`${inputId}-role`}
                    value={opt.value}
                    checked={active}
                    disabled={status === "submitting"}
                    onChange={() => {
                      markFormStarted();
                      setRole(opt.value);
                    }}
                    className="sr-only"
                  />
                  <span>{opt.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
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
          maxLength={254}
          required
          disabled={status === "submitting"}
          value={email}
          onFocus={markFormStarted}
          onChange={(e) => {
            markFormStarted();
            setEmail(e.target.value);
            if (status === "error") {
              setStatus("idle");
              setErrorField(null);
            }
          }}
          placeholder="Enter your email address"
          aria-invalid={status === "error" && errorField === "email"}
          aria-describedby={status === "error" ? `${inputId}-error` : undefined}
          className="w-full sm:flex-1 lg:w-full lg:flex-none xl:flex-1 h-12 min-h-[48px] px-4 rounded-xl border text-[15px] transition-colors focus:border-[var(--accent)] disabled:opacity-60"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor:
              status === "error" && errorField === "email"
                ? "var(--negative)"
                : "var(--border-strong)",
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

      {consentCheckbox}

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
