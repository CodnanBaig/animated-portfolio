"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

export function Analytics() {
  const pathname = usePathname();
  useEffect(() => {
    window.dispatchEvent(new Event("codnanbaig-page-view"));
  }, [pathname]);
  return pathname.replace(/\/$/, "") === "/support"
    ? null
    : <Script src="/analytics.js" strategy="afterInteractive" />;
}
