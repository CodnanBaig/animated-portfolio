import type { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { encode } from "uqr";
import { PaymentControls } from "./payment-controls";
import { getBankTransfer } from "./bank-transfer";
import styles from "./support.module.css";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata: Metadata = {
  title: "Buy me a Sheermal",
  description: "Optional support for Adnan Baig’s independent development work.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};
function getPayment() {
  // Recipient ID is configured at runtime, never in source.
  const address = process.env.SUPPORT_UPI_ID?.trim();
  if (!address || !/^[a-zA-Z0-9._-]{2,256}@[a-zA-Z0-9.-]{2,64}$/.test(address)) return null;
  const uri = "upi://pay?pa=" + encodeURIComponent(address) +
    "&pn=" + encodeURIComponent("Adnan Baig") + "&cu=INR";
  const { data, size } = encode(uri, { ecc: "M", border: 0 });
  const path = data.flatMap((row, y) => row.flatMap((dark, x) => dark ? [`M${x} ${y}h1v1h-1z`] : [])).join("");
  return { uri, path, size };
}
export default async function SupportPage() {
  const requestHeaders = await headers();
  if (requestHeaders.get("host")?.toLowerCase() !== "codnanbaig.com") notFound();
  const payment = getPayment();
  const bankTransfer = getBankTransfer();
  const bankUrl = "https://codnanbaig.com/support/bank";
  const bankQr = encode(bankUrl, { ecc: "M", border: 0 });
  const bankPath = bankQr.data.flatMap((row, y) => row.flatMap((dark, x) => dark ? [`M${x} ${y}h1v1h-1z`] : [])).join("");
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="/" className="wordmark" aria-label="Adnan Baig, home">adnan<span>baig</span><i aria-hidden="true">✳</i></a>
        <span className={styles.breadcrumb}>Portfolio / Support the work</span>
        <a href="/" className={styles.back}>Back to portfolio <span aria-hidden="true">↗</span></a>
      </header>
      <main className={styles.main} id="main">
        <p className={styles.eyebrow}><span className="status-dot" /> Independent development · 01 / Support</p>
        <div className={styles.grid}>
          <section>
            <h1 className={styles.heading}>Buy me a<br /><span>Sheermal.</span></h1>
            <p className={styles.lead}>I build games, interactive experiences and projects because I love making things people can actually use. If you’ve enjoyed what I’ve made, you can help me keep building.</p>
            <div className={styles.why}>
              <div><span>01 / Build</span><b>More experiments &amp; features</b></div>
              <div><span>02 / Polish</span><b>Better visuals &amp; performance</b></div>
              <div><span>03 / Sustain</span><b>Development tools &amp; hosting</b></div>
            </div>
            <div className={styles.projects}>
              <figure className={styles.project}>
                <Image src="/projects/mart-fight-gameplay.jpg" width={1200} height={675} sizes="(max-width: 850px) 45vw, 30vw" alt="Mart Fighter gameplay screenshot" />
                <figcaption>Mart Fighter · Game development</figcaption>
              </figure>
              <figure className={styles.project}>
                <Image src="/projects/la-martiniere-3d.jpg" width={1200} height={675} sizes="(max-width: 850px) 45vw, 30vw" alt="La Martinière campus 3D model" />
                <figcaption>La Martinière 3D · Interactive experience</figcaption>
              </figure>
            </div>
          </section>
          <aside className={styles.card} aria-label="Optional payment methods">
            <div className={styles.cardTop}><span>Support the work</span>{(payment || bankTransfer) && <span className={styles.badge}>Choose any amount</span>}</div>
            <h2>A little goes a long way.</h2>
            {bankTransfer ? (
              <>
                <p>Scan with your phone’s camera to open the bank transfer details, then copy them into your banking app.</p>
                <a href="/support/bank" className={styles.qr} aria-label="Open bank transfer details">
                  <svg viewBox={`-4 -4 ${bankQr.size + 8} ${bankQr.size + 8}`} role="img" aria-label="Bank transfer details QR code" shapeRendering="crispEdges">
                    <rect x="-4" y="-4" width={bankQr.size + 8} height={bankQr.size + 8} fill="#fff" />
                    <path d={bankPath} fill="#000" />
                  </svg>
                </a>
                <div className={styles.recipient}>Adnan Baig<small>Federal Bank · Jupiter</small></div>
                <a className={styles.pay} href="/support/bank">View &amp; copy bank details <span aria-hidden="true">↗</span></a>
                <p className={styles.fallback}>On the same phone? Tap the button above instead of scanning.</p>
                {payment && <PaymentControls uri={payment.uri} alternative />}
                <p className={styles.tip}><strong>Before you pay:</strong> Verify the recipient is Adnan Baig in your banking or UPI app. Choose your own amount.</p>
              </>
            ) : payment ? (
              <>
                <p>Open your preferred UPI app and scan the code, or pay from the same phone using the button below.</p>
                <div className={styles.qr}>
                  <svg viewBox={`-4 -4 ${payment.size + 8} ${payment.size + 8}`} role="img" aria-label="UPI payment QR code for Adnan Baig with no fixed amount" shapeRendering="crispEdges">
                    <rect x="-4" y="-4" width={payment.size + 8} height={payment.size + 8} fill="#fff" />
                    <path d={payment.path} fill="#000" />
                  </svg>
                </div>
                <div className={styles.recipient}>Adnan Baig<small>Personal, independent creator</small></div>
                <PaymentControls uri={payment.uri} />
                <p className={styles.tip}><strong>Before you pay:</strong> Verify that Adnan Baig is the recipient in your UPI app. Choose your own amount; if the recipient does not match, do not continue.</p>
              </>
            ) : (
              <p role="status" className={styles.tip}><strong>UPI support is currently unavailable.</strong> The payment details are not configured yet. Please check back later.</p>
            )}
          </aside>
        </div>
        <footer className={styles.note}>
          <span>Entirely optional. The projects stay accessible to everyone, with no paid perks.</span>
          <span>Support goes to independent development, not to the school or any affiliated institution.</span>
        </footer>
      </main>
    </div>
  );
}
