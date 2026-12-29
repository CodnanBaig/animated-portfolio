"use client";

import styles from "./support.module.css";

export function PaymentControls({ uri, alternative = false }: { uri: string; alternative?: boolean }) {
  return (
    <div className={styles.payment}>
      {/* The recipient is not displayed; the UPI app receives the payment URI. */}
      <button type="button" className={alternative ? styles.secondaryPay : styles.pay} onClick={() => { window.location.href = uri; }}>
        Open UPI app <span aria-hidden="true">↗</span>
      </button>
      <p className={styles.fallback}>{alternative ? "Prefer UPI? Open your UPI app directly." : "If the app doesn’t open, scan the QR code from another device."}</p>
    </div>
  );
}
