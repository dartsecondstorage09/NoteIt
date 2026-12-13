export type Receipt = {
    id: number;
    merchant: string;
    purchaseDate: string; // YYYY-MM-DD
    category: 'groceries' | 'dining' | 'transportation' | 'shopping' | 'health' | 'bills' | 'entertainment' | 'travel' | 'other';
    totalCents: number;
    paymentMethod: 'card' | 'cash' | 'check';
    confirmed: boolean;
};