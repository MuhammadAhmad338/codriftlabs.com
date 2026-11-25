"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "codrift-cookie-consent";
const CHANGE_EVENT = "codrift-cookie-consent-change";

export type CookieConsent = "accepted" | "declined";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readConsent(): CookieConsent | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

/** Read the visitor's choice from any client component (null = not chosen yet). */
export function useCookieConsent(): CookieConsent | null | undefined {
  // undefined on the server / during hydration, so nothing flashes before we know.
  return useSyncExternalStore(subscribe, readConsent, () => undefined);
}

function saveConsent(value: CookieConsent) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage blocked (private mode etc.) — banner simply won't persist.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Clear the saved choice so the banner shows again. */
export function resetCookieConsent() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function CookieSettingsButton({ className = "" }: { className?: string }) {
  const consent = useCookieConsent();
  return (
    <button type="button" onClick={resetCookieConsent} className={className}>
      Change cookie preferences
      {consent ? <span className="ml-1 text-slate-500">(currently {consent})</span> : null}
    </button>
  );
}

export function CookieBanner() {
  const consent = useCookieConsent();

  if (consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="animate-fade-in fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#0b1220]/95 p-5 text-white shadow-2xl shadow-black/30 backdrop-blur sm:bottom-6 sm:flex sm:items-center sm:gap-6 sm:p-6"
    >
      <div className="flex-1">
        <p className="font-display text-base font-semibold">We value your privacy</p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
          We use essential cookies to make this site work, and optional cookies to understand how it&apos;s used so we
          can improve it. You can accept or decline the optional ones. Read our{" "}
          <Link href="/privacy" className="font-medium text-white underline underline-offset-2 hover:text-blue-300">
            privacy policy
          </Link>
          .
        </p>
      </div>
      <div className="mt-4 flex shrink-0 gap-2 sm:mt-0">
        <button
          type="button"
          onClick={() => saveConsent("declined")}
          className="flex-1 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:flex-none"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => saveConsent("accepted")}
          className="flex-1 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:flex-none"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
