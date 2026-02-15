interface UPIParams {
  vpa: string;
  payeeName: string;
  amount: number;
  transactionRef: string;
  transactionNote?: string;
}

export function buildUPIUrl(params: UPIParams): string {
  const query = new URLSearchParams({
    pa: params.vpa,
    pn: params.payeeName,
    am: params.amount.toFixed(2),
    cu: "INR",
    tr: params.transactionRef,
  });
  if (params.transactionNote) {
    query.set("tn", params.transactionNote);
  }
  return `upi://pay?${query.toString()}`;
}
