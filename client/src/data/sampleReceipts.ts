import type { Receipt } from '../types/receipt';

// Sample data for testing the UI
export const sampleReceipts: Receipt[] = [
    { id: 1,  merchant: 'Home Hardware',        purchaseDate: '2026-11-18', category: 'shopping',  totalCents: 4601,  paymentMethod: 'card',  confirmed: true },
    { id: 2,  merchant: 'City Pharmacy',        purchaseDate: '2026-11-12', category: 'health',    totalCents: 1899,  paymentMethod: 'cash',  confirmed: true },
    { id: 3,  merchant: 'Office Supply Co',     purchaseDate: '2026-11-05', category: 'work',      totalCents: 7274,  paymentMethod: 'card',  confirmed: false },
    { id: 4,  merchant: 'Corner Market',        purchaseDate: '2026-11-02', category: 'groceries', totalCents: 2350,  paymentMethod: 'cash',  confirmed: true },
    { id: 5,  merchant: 'Green Valley Grocers', purchaseDate: '2026-10-27', category: 'groceries', totalCents: 6218,  paymentMethod: 'cash',  confirmed: true },
    { id: 6,  merchant: 'Lakeside Dental',      purchaseDate: '2026-10-15', category: 'health',    totalCents: 12500, paymentMethod: 'card',  confirmed: true },
    { id: 7,  merchant: 'Hope Food Bank',       purchaseDate: '2026-10-09', category: 'charity',   totalCents: 2000,  paymentMethod: 'cash',  confirmed: true },
    { id: 8,  merchant: 'Quick Print & Copy',   purchaseDate: '2026-10-03', category: 'work',      totalCents: 845,   paymentMethod: 'check', confirmed: true },
    { id: 9,  merchant: 'The Very Long Named Neighborhood Hardware & Garden Supply Company', purchaseDate: '2026-08-14', category: 'shopping', totalCents: 15999, paymentMethod: 'card', confirmed: true },
    { id: 10, merchant: 'Hometown Pharmacy',    purchaseDate: '2026-08-30', category: 'health',    totalCents: 3299,  paymentMethod: 'card',  confirmed: true },
    { id: 11, merchant: 'Flea Market Stall',    purchaseDate: '2026-08-01', category: 'other',     totalCents: 500,   paymentMethod: 'cash',  confirmed: true },
    { id: 12, merchant: 'Neighborhood Church',  purchaseDate: '2025-12-31', category: 'charity',   totalCents: 5000,  paymentMethod: 'cash',  confirmed: true },
    { id: 13, merchant: 'Fresh Foods',          purchaseDate: '2026-01-01', category: 'groceries', totalCents: 1275,  paymentMethod: 'card',  confirmed: true },
];
