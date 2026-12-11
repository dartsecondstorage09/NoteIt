import type { Receipt } from '../types/receipt';
import { monthLabel } from './dates';
import { sumCents } from './money';

export type MonthGroup = {
    key: string; // "2026-11"
    label: string; // "November 2026"
    totalCents: number;
    receipts: Receipt[];
};
// Bucket receipts by month, newest month first, newest receipt first within each month
export function groupByMonth(receipts: Receipt[]): MonthGroup[] {
    const receiptsByMonth: Record<string, Receipt[]> = {};
    for (const receipt of receipts) {
        const key = receipt.purchaseDate.slice(0, 7); // "2026-11"
        if (!receiptsByMonth[key]) {
            receiptsByMonth[key] = []; // first time seeing this month: make the bucket
        }
        receiptsByMonth[key].push(receipt);
    }
    return Object.keys(receiptsByMonth)
        .sort()
        .reverse()
        .map((key) => ({
            key,
            label: monthLabel(key),
            totalCents: sumCents(receiptsByMonth[key]),
            receipts: [...receiptsByMonth[key]].sort((a, b) =>
                b.purchaseDate.localeCompare(a.purchaseDate)
            ),
        }));
}