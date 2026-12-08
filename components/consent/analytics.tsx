"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { readConsent, type ConsentChoice } from "@/lib/consent";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function Analytics() {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const [choice, setChoice] = useState<ConsentChoice | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setChoice(readConsent()));
    const update = (event: Event) => {
      setChoice((event as CustomEvent<ConsentChoice>).detail);
    };
    window.addEventListener("cognify:consent-change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("cognify:consent-change", update);
    };
  }, []);

  if (!measurementId || choice !== "analytics") return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
      <Script id="ga4-consented" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${measurementId}',{anonymize_ip:true});`}
      </Script>
    </>
  );
}
