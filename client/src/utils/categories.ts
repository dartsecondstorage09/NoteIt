import type { Receipt } from '../types/receipt';
// What each stored category key is called on screen
export const CATEGORY_LABELS: Record<Receipt['category'],string> ={
    groceries: 'Groceries',
    dining: 'Dining',
    transportation: 'Transportation',
    shopping: 'Shopping',
    health: 'Health',
    bills: 'Bills',
    entertainment: 'Entertainment',
    travel: 'Travel',
    work: 'Work',
    charity: 'Charity',
    other: 'Other',
}
// Icon shown in each receipt's coloured circle
export const CATEGORY_ICONS: Record<Receipt['category'],string> ={
    groceries: '🛒',
    dining: '🍽️',
    transportation: '🚗',
    shopping: '🛍️',
    health: '💊',
    bills: '💡',
    entertainment: '🎬',
    travel: '✈️',
    work: '💼',
    charity: '💝',
    other: '🧾',
}