const CATEGORIES = ['groceries','dining','transportation','shopping','health','bills','entertainment','travel','work','charity','other'];
const PAYMENT_METHODS = ['cash','card','check'];
const MAX_CENTS = 10_000_000;

//must look like YYYY-MM-DD and be a real day (February 30 turns into March 2, so it wont match)
export function isRealDate(value:unknown):boolean{
    if(typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value + 'T00:00:00Z');
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0,10) === value;
}

export function validateReceipt(body:{merchant:string,totalCents:number,purchaseDate:string,category:string,paymentMethod:string,confirmed?:boolean}){
    if(!body || typeof body !== 'object') return ['Send the receipt as JSON.'];
    
    const errors: string[] = [];
    const {merchant,purchaseDate,category,totalCents,paymentMethod,confirmed} = body;
    if(typeof merchant !=='string' || !merchant.trim()) errors.push('merchant is required');
    else if (merchant.trim().length > 100) errors.push('merchant must be 100 characters or fewer');
    if(!isRealDate(purchaseDate)) errors.push('Purchase Date must be a valid date written as YYYY-MM-DD');
    if(!CATEGORIES.includes(category)) errors.push('Invalid Category');
    if(!Number.isInteger(totalCents) || totalCents <=0 || totalCents > MAX_CENTS) errors.push('Amount must be a whole number of cents, greater than 0');
    if(!PAYMENT_METHODS.includes(paymentMethod)) errors.push('Invalid Payment Method');
    if(confirmed !==undefined && typeof confirmed !== 'boolean') errors.push('Confirmed must be true or false');
    return errors;
}
export {CATEGORIES,PAYMENT_METHODS};