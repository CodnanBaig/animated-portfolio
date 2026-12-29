import "server-only";

export function getBankTransfer() {
  // Receiving details are configured on the production host, never committed.
  const account = process.env.SUPPORT_BANK_ACCOUNT_NUMBER?.trim();
  const ifsc = process.env.SUPPORT_BANK_IFSC?.trim().toUpperCase();
  if (!account || !/^\d{9,18}$/.test(account) || !ifsc || !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) return null;
  return { holder: "Adnan Baig", bank: "Federal Bank (Jupiter)", account, ifsc };
}
