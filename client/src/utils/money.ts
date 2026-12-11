import type { Receipt } from '../types/receipt';
export const formatCents = (cents: number) => `$${(cents / 100).toFixed(2)}`;
export const sumCents = (receipts: Receipt[]) =>
    receipts.reduce((sum, receipt) => sum + receipt.totalCents, 0);
// "12.5" -> 1250, "$1,046.01" -> 104601, anything else -> null.
// Works on the text directly, so no decimal rounding errors.
export const parseDollarsToCents = (text: string): number | null => {
    const match = text.trim().replace(/^\$/, '').replace(/,/g, '').match(/^(\d+)(?:\.(\d{1,2}))?$/);
    if (!match) return null;
    return Number(match[1]) * 100 + Number((match[2] ?? '').padEnd(2, '0'));
};