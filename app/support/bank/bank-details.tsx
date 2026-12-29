"use client";

import { useState } from "react";
import styles from "../support.module.css";

type Details = { holder: string; bank: string; account: string; ifsc: string };

export function BankDetails({ holder, bank, account, ifsc }: Details) {
  const [status, setStatus] = useState("");
  const fields = [
    { label: "Account holder", value: holder },
    { label: "Bank", value: bank },
    { label: "Account number", value: account },
    { label: "IFSC", value: ifsc },
  ];
  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(`${label} copied.`);
    } catch {
      setStatus("Copy was blocked by your browser. Select and copy the visible details manually.");
    }
  }
  return (
    <>
      <dl className={styles.details}>
        {fields.map(({ label, value }) => (
          <div className={styles.detailRow} key={label}>
            <div><dt>{label}</dt><dd>{value}</dd></div>
            <button type="button" className={styles.copyButton} aria-label={`Copy ${label.toLowerCase()}`} onClick={() => copy(value, label)}>Copy</button>
          </div>
        ))}
      </dl>
      <button type="button" className={styles.pay} onClick={() => copy(fields.map(({ label, value }) => `${label}: ${value}`).join("\n"), "Bank details")}>Copy all details <span aria-hidden="true">↗</span></button>
      <p className={styles.copyStatus} role="status" aria-live="polite">{status || "No payment will be initiated by copying."}</p>
    </>
  );
}
