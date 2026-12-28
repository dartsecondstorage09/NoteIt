import { isRealDate, CATEGORIES, PAYMENT_METHODS } from './receipt.ts';

export function validateFilters(query: any): string[] {
    const errors: string[] = [];
    const { date, month, merchant, category, paymentMethod } = query;

    // each filter is optional, but if sent it must be a single piece of text
    for (const name of ['date', 'month', 'merchant', 'category', 'paymentMethod']) {
        if (query[name] !== undefined && typeof query[name] !== 'string') errors.push(`${name} can only be sent once`);
    }
    if (errors.length) return errors; // stop before .trim() meets a list

    if (date !== undefined && !isRealDate(date)) errors.push('date must be a valid date written as YYYY-MM-DD');
    if (month !== undefined && !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) errors.push('month must be a valid monthwritten as YYYY-MM');
    if (merchant !== undefined) {
        if (!merchant.trim()) errors.push('merchant cannot be empty');
        else if (merchant.trim().length > 100) errors.push('merchant must be 100 characters or fewer');
    }
    if (category !== undefined && !CATEGORIES.includes(category)) errors.push('Invalid category');
    if (paymentMethod !== undefined && !PAYMENT_METHODS.includes(paymentMethod)) errors.push('Invalid payment method');
    return errors;
}