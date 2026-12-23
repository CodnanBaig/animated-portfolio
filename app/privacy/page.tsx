import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy notice" };

export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "80px 24px", lineHeight: 1.65 }}>
      <h1>Privacy notice</h1>
      <p>Adnan Baig’s portfolio and linked project sites at codnanbaig.com use optional Google Analytics to understand visits and project usage. This is an independent personal portfolio and development project.</p>
      <h2>Optional analytics</h2>
      <p>With your permission, Google Analytics uses cookies and similar identifiers to measure visits, browsing activity, project link clicks, game starts and campus exploration. URLs used for custom measurement omit query strings and fragments. Analytics does not require your name, email, payment details or registration form responses.</p>
      <p>Analytics is off until you choose to allow it. You can decline or change your choice without losing access to any project. Your choice is shared across the branded subdomains for six months. Google processes analytics data as described in <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">How Google uses information from sites or apps that use its services</a>.</p>
      <p><a href="#preferences" data-analytics-settings>Change analytics preferences</a></p>
      <p><a href="/">Return to the portfolio</a></p>
    </main>
  );
}
