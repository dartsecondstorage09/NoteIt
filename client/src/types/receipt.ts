export type Receipt = {
    id: number;
    merchant: string;
    purchaseDate: string; // YYYY-MM-DD
    category: 'home' | 'medical' | 'work' | 'groceries' | 'charity' | 'other';
    totalCents: number;
    paymentMethod: 'card' | 'cash' | 'check';
    confirmed: boolean;
};