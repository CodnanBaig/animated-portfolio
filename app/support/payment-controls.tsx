"use client";

import { useState } from "react";
import styles from "./support.module.css";

export function PaymentControls({ address, uri }: { address: string; uri: string }) {
  const [message, setMessage] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setMessage("UPI ID copied.");
    } catch {
      setMessage("Could not copy automatically. Select the UPI ID and copy it manually.");
    }
  };
  return (
    <div className={styles.payment}>
      <span className={styles.upiLabel}>UPI ID</span>
      <div className={styles.idRow}>
        <span className={styles.address}>{address}</span>
        <button className={styles.copy} type="button" onClick={copy}>Copy ID</button>
      </div>
      <span className={styles.copyStatus} role="status">{message}</span>
      {/* A button avoids exposing the UPI URI to outbound-link analytics. */}
      <button type="button" className={styles.pay} onClick={() => { window.location.href = uri; }}>
        Open UPI app <span aria-hidden="true">↗</span>
      </button>
      <p className={styles.fallback}>If the app doesn’t open, copy the ID or scan the QR code from another device.</p>
    </div>
  );
}
