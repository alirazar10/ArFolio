"use client";

import Script from "next/script";
import { useReportWebVitals } from "next/web-vitals";

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

const GA_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;
const HOTJAR_ID = Number(process.env.NEXT_PUBLIC_HOTJAR_ID) || 3384548;
const HOTJAR_VERSION =
  Number(process.env.NEXT_PUBLIC_HOTJAR_SNIPPET_VERSION) || 6;

/** Sends Core Web Vitals to Google Analytics when it is loaded. */
const reportWebVital: Parameters<typeof useReportWebVitals>[0] = (metric) => {
  (window as GtagWindow).gtag?.("event", metric.name, {
    value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
    event_label: metric.id,
    non_interaction: true,
  });
};

/** Google Analytics, Hotjar and Web Vitals. Production only. */
export function Analytics(): React.ReactElement | null {
  useReportWebVitals(reportWebVital);

  if (process.env.NODE_ENV !== "production") return null;

  return (
    <>
      {GA_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      )}
      <Script id="hotjar" strategy="lazyOnload">
        {`(function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:${HOTJAR_ID},hjsv:${HOTJAR_VERSION}};a=o.getElementsByTagName('head')[0];r=o.createElement('script');r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');`}
      </Script>
    </>
  );
}
