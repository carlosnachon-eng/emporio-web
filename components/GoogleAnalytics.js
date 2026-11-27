import { useEffect } from "react";

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
const MEASUREMENT_ID = /^G-[A-Z0-9]+$/.test(measurementId) ? measurementId : "";

export default function GoogleAnalytics() {
  useEffect(() => {
    if (!MEASUREMENT_ID) return undefined;
    window.dataLayer = Array.isArray(window.dataLayer) ? window.dataLayer : [];
    window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", { analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", MEASUREMENT_ID, {
      send_page_view: true,
      debug_mode: window.location.hostname.endsWith(".vercel.app"),
    });

    if (!document.getElementById("ga4-library")) {
      const script = document.createElement("script");
      script.id = "ga4-library";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }
    return undefined;
  }, []);

  return null;
}
