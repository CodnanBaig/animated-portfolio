import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getBankTransfer } from "../bank-transfer";
import { BankDetails } from "./bank-details";
import styles from "../support.module.css";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata: Metadata = {
  title: "Bank transfer · Buy me a Sheermal",
  description: "Optional support for independent development.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default async function BankTransferPage() {
  const requestHeaders = await headers();
  if (requestHeaders.get("host")?.toLowerCase() !== "codnanbaig.com") notFound();
  const details = getBankTransfer();
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="/" className="wordmark" aria-label="Adnan Baig, home">adnan<span>baig</span><i aria-hidden="true">✳</i></a>
        <span className={styles.breadcrumb}>Support / Bank transfer</span>
        <a href="/support" className={styles.back}>Back to support</a>
      </header>
      <main className={styles.bankMain} id="main">
        <p className={styles.eyebrow}><span className="status-dot" /> Independent development · Bank transfer</p>
        <h1 className={styles.bankHeading}>Buy me a <span>Sheermal.</span></h1>
        <section className={styles.bankCard} aria-label="Bank transfer details">
          <h2>Transfer details</h2>
          {details ? <>
            <p>Copy the details into your banking app to make an optional transfer. Choose any amount.</p>
            <BankDetails {...details} />
            <p className={styles.tip}><strong>Before you pay:</strong> Check that the recipient name matches Adnan Baig. If it does not match, do not continue.</p>
          </> : <p role="status">Bank transfer details are currently unavailable. <a href="/support">Return to support.</a></p>}
        </section>
        <p className={styles.bankNote}>Entirely optional. This supports independent development, not the school or any affiliated institution.</p>
      </main>
    </div>
  );
}
