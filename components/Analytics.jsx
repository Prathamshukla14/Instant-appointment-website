"use client";
import Script from "next/script";
import { useEffect } from "react";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Fire a GA4 event if gtag is loaded; also push to dataLayer for GTM setups. */
export function track(event, params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") window.gtag("event", event, params);
  else window.dataLayer.push({ event, ...params });
}

/**
 * GA4 (set NEXT_PUBLIC_GA_ID=G-XXXX in .env.local) plus a listener for the
 * LeadConnector booking widget, which posts ["msgsndr-booking-complete", {...}]
 * to the parent page when a call is booked. Mark "book_appointment" as a key event in GA4.
 */
export default function Analytics() {
  useEffect(() => {
    const onMessage = (e) => {
      if (!/leadconnectorhq\.com|msgsndr\.com/.test(e.origin || "")) return;
      const d = e.data;
      if (Array.isArray(d) && d[0] === "msgsndr-booking-complete") {
        track("book_appointment", { method: "leadconnector_calendar", calendar_id: d[1]?.calendarId });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
      </Script>
    </>
  );
}
