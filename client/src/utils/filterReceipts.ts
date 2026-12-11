import type { Receipt } from '../types/receipt';
import { CATEGORY_LABELS } from './categories';
// Kept next to filterReceipts: these names must match the checks below
export const RECEIPT_FILTERS = ['All', 'Cash', 'Card', 'Unconfirmed'] as const;
// Keep receipts from the given year that match the active pill and the search text.
// searchText is optional so existing callers without search still work.
export function filterReceipts(
    receipts: Receipt[],
    year: number,
    activeFilter: string,
    searchText: string = '',
): Receipt[] {
    // Computed on every call, so it always reflects what the user just typed
    const query = searchText.trim().toLowerCase();
    return receipts.filter((receipt) => {
        const inYear = receipt.purchaseDate.startsWith(String(year));
        const matchesPill =
            activeFilter === 'Cash' ? receipt.paymentMethod === 'cash' :
            activeFilter === 'Card' ? receipt.paymentMethod === 'card' :
            activeFilter === 'Unconfirmed' ? !receipt.confirmed :
            true;
        const matchesSearch =
            query === '' || receipt.merchant.toLowerCase().includes(query)
            || CATEGORY_LABELS[receipt.category].toLowerCase().includes(query);
        return inYear && matchesPill && matchesSearch;
    });
}