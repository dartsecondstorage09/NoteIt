import type { Receipt } from '../types/receipt';
import { CATEGORY_LABELS } from './categories';
import { PAYMENT_LABELS } from './paymentMethods';

// One CSV cell. Quotes text that contains commas, quotes or line breaks,
// and stops spreadsheet apps from running text that starts with = + - @ as a formula.
const cell = (value: string) => {
    const safe = /^[=+\-@]/.test(value) ? `'${value}` : value;
    return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};

// Receipts -> CSV text, oldest first. Opens in Excel, Google Sheets and Numbers.
export function receiptsToCsv(receipts: Receipt[]): string {
    const header = ['Date', 'Merchant', 'Category', 'Payment method', 'Amount', 'Confirmed'];
    const rows = [...receipts]
        .sort((a, b) => a.purchaseDate.localeCompare(b.purchaseDate))
        .map((r) => [
            r.purchaseDate,
            r.merchant,
            CATEGORY_LABELS[r.category],
            PAYMENT_LABELS[r.paymentMethod],
            (r.totalCents / 100).toFixed(2),
            r.confirmed ? 'Yes' : 'No',
        ]);
    return [header, ...rows].map((row) => row.map(cell).join(',')).join('\r\n');
}

// Hands the CSV to the browser as a file download
export function downloadCsv(filename: string, csv: string) {
    // ﻿ tells Excel the file is UTF-8, so accents and symbols show correctly
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000); // free the memory once the download has started
}
