import type { Receipt } from '../types/receipt';
// What each stored payment method is called on screen
export const PAYMENT_LABELS: Record<Receipt['paymentMethod'], string> = {
    card: 'Card',
    cash: 'Cash',
    check: 'Check',
};
