"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { readConsent, saveConsent, type ConsentChoice } from "@/lib/consent";

export function CookieConsent() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const existing = readConsent();
      setAnalytics(existing === "analytics");
      setVisible(existing === null);
    });
    const openManager = () => {
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setManage(true);
      setVisible(true);
    };
    window.addEventListener("cognify:manage-consent", openManager);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("cognify:manage-consent", openManager);
    };
  }, []);

  useEffect(() => {
    if (!visible || !manage) return;
    panelRef.current?.focus();
  }, [visible, manage]);

  useEffect(() => {
    if (!visible || !manage) return;
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        if (readConsent()) {
          setVisible(false);
          setManage(false);
          requestAnimationFrame(() => returnFocusRef.current?.focus());
        } else {
          setManage(false);
        }
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible, manage]);

  const choose = (choice: ConsentChoice) => {
    saveConsent(choice);
    setAnalytics(choice === "analytics");
    setVisible(false);
    setManage(false);
    requestAnimationFrame(() => returnFocusRef.current?.focus());
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-x-4 bottom-4 z-[80] mx-auto max-w-3xl rounded-3xl border border-violet-300/20 bg-[#17131f]/95 p-5 shadow-[0_25px_100px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:p-6"
          initial={reduceMotion ? false : { y: 32 }}
          animate={{ y: 0 }}
          exit={reduceMotion ? undefined : { y: 20 }}
          transition={{ duration: 0.35 }}
          role={manage ? "dialog" : "region"}
          aria-modal={manage || undefined}
          aria-label="Cookie preferences"
          tabIndex={-1}
          ref={panelRef}
        >
          {manage ? (
            <div>
              <p className="font-display text-xl font-semibold text-white">Cookie preferences</p>
              <div className="mt-5 space-y-3">
                <div className="flex items-start justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div><p className="font-medium text-white">Necessary</p><p className="mt-1 text-sm leading-6 text-violet-100/55">Required for security and remembering this choice. Always on.</p></div>
                  <span className="text-xs font-semibold text-violet-300">Always on</span>
                </div>
                <label className="flex cursor-pointer items-start justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <span><span className="block font-medium text-white">Analytics</span><span className="mt-1 block text-sm leading-6 text-violet-100/55">Helps us understand aggregate website use through Google Analytics 4.</span></span>
                  <input className="mt-1 size-5 accent-violet-500" type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} />
                </label>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button className="min-h-11 rounded-full bg-violet-500 px-5 text-sm font-semibold text-white" type="button" onClick={() => choose(analytics ? "analytics" : "necessary")}>Save preferences</button>
                <button className="min-h-11 rounded-full bg-white px-5 text-sm font-semibold text-[#100e16]" type="button" onClick={() => choose("necessary")}>Reject analytics</button>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="font-display text-xl font-semibold text-white">Your privacy, your choice</p>
                <p className="mt-2 text-sm leading-6 text-violet-100/60">We use necessary cookies for the site to work. Analytics remains off unless you accept it. Read our <Link className="text-violet-300 underline underline-offset-4" href="/cookies">cookie notice</Link>.</p>
              </div>
              <div className="flex flex-wrap gap-2 sm:justify-end">
                <button className="min-h-11 rounded-full bg-violet-500 px-5 text-sm font-semibold text-white" type="button" onClick={() => choose("analytics")}>Accept analytics</button>
                <button className="min-h-11 rounded-full bg-white px-5 text-sm font-semibold text-[#100e16]" type="button" onClick={() => choose("necessary")}>Reject</button>
                <button className="min-h-11 px-3 text-sm font-semibold text-violet-200" type="button" onClick={() => setManage(true)}>Manage</button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
