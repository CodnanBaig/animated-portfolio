import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const revalidate = 0;

// Old bank-detail links from previously shared QR codes now open UPI support.
export default async function BankTransferPage() {
  const requestHeaders = await headers();
  if (requestHeaders.get("host")?.toLowerCase() !== "codnanbaig.com") notFound();
  redirect("/support");
}
