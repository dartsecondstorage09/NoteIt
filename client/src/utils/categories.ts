import type { Receipt } from '../types/receipt';
// What each stored category key is called on screen
export const CATEGORY_LABELS: Record<Receipt['category'],string> ={
    home: 'Home repair',
    medical: 'Medical',
    work: 'Work supplies',
    groceries: 'Groceries',
    charity: 'Charity',
    other:'Other',
}
// Icon shown in each receipt's coloured circle
export const CATEGORY_ICONS: Record<Receipt['category'],string> ={
    home: '🔨',
    medical: '💊',
    work: '💼',
    groceries: '🛒',
    charity: '💝',
    other: '🧾',
}