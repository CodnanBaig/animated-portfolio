"use client";

import { useState } from "react";
import styles from "./support.module.css";

export function PaymentControls({ address, uri }: { address: string; uri: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className={styles.payment}>
      <div className={styles.upiAddress}>
        <label htmlFor="support-upi-id" className={styles.upiLabel}>UPI ID</label>
        <div className={styles.upiRow}>
          <input id="support-upi-id" className={styles.upiInput} value={address} readOnly aria-label="UPI ID" onFocus={(event) => event.currentTarget.select()} />
          <button type="button" className={styles.copyButton} onClick={copyAddress}>{status === "copied" ? "Copied ✓" : "Copy"}</button>
        </div>
        <p className={styles.copyFeedback} role="status">{status === "copied" ? "UPI ID copied." : status === "manual" ? "Select the UPI ID and copy it manually." : "Copy this ID into any UPI app."}</p>
      </div>
      <button type="button" className={styles.pay} onClick={() => { window.location.href = uri; }}>
        Open UPI app <span aria-hidden="true">↗</span>
      </button>
      <p className={styles.fallback}>If the app does not open, copy the UPI ID above and enter it in your preferred UPI app.</p>
    </div>
  );
}
