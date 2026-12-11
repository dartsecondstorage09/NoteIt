import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Receipt } from '../types/receipt';
import { CATEGORY_LABELS } from '../utils/categories';
import { PAYMENT_LABELS } from '../utils/paymentMethods';
import { parseDollarsToCents } from '../utils/money';
import { todayIso } from '../utils/dates';

// A receipt before it has an id (the list gives it one when it's added)
export type NewReceipt = Omit<Receipt, 'id'>;

type ManualEntryFormProps = {
    open: boolean;
    onClose: () => void;
    onSubmit: (receipt: NewReceipt) => void;
};

// What the inputs hold while typing. Amount stays as text until it's checked.
type FormState = {
    merchant: string;
    purchaseDate: string;
    amount: string;
    category: Receipt['category'];
    paymentMethod: Receipt['paymentMethod'];
    confirmed: boolean;
};

const emptyForm = (): FormState => ({
    merchant: '',
    purchaseDate: todayIso(),
    amount: '',
    category: 'other',
    paymentMethod: 'card',
    confirmed: true, // you typed it yourself, so it's already checked
});

function ManualEntryForm({ open, onClose, onSubmit }: ManualEntryFormProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const merchantRef = useRef<HTMLInputElement>(null);
    const [form, setForm] = useState<FormState>(emptyForm);
    const [error, setError] = useState('');

    // Keep the <dialog> in sync with `open`
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            dialog.showModal();
            merchantRef.current?.focus();
        }
        if (!open && dialog.open) dialog.close();
    }, [open]);

    // Change one field and clear any error message
    const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
        setForm((current) => ({ ...current, [key]: value }));
        setError('');
    };

    // Start fresh next time it opens
    const close = () => {
        setForm(emptyForm());
        setError('');
        onClose();
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // stop the browser reloading the page
        const merchant = form.merchant.trim();
        const totalCents = parseDollarsToCents(form.amount);
        if (merchant === '') return setError('Enter the store name.');
        if (form.purchaseDate === '') return setError('Pick the purchase date.');
        if (totalCents === null || totalCents <= 0) return setError('Enter an amount like 12.50.');

        onSubmit({
            merchant,
            purchaseDate: form.purchaseDate,
            category: form.category,
            totalCents,
            paymentMethod: form.paymentMethod,
            confirmed: form.confirmed,
        });
        close();
    };

    return (
        <dialog
            ref={dialogRef}
            className='app-dialog'
            aria-labelledby='manual-entry-title'
            onClose={close}
            onClick={(e) => {
                if (e.target === e.currentTarget) close();
            }}
        >
            <form className='app-dialog__body' onSubmit={handleSubmit} noValidate>
                <h2 id='manual-entry-title' className='app-dialog__title'>Add a receipt</h2>

                <div className='form-field'>
                    <label htmlFor='entry-merchant'>Store</label>
                    <input
                        id='entry-merchant'
                        ref={merchantRef}
                        className='form-input'
                        value={form.merchant}
                        onChange={(e) => update('merchant', e.target.value)}
                        placeholder='e.g. Corner Market'
                        autoComplete='off'
                    />
                </div>

                <div className='form-row'>
                    <div className='form-field'>
                        <label htmlFor='entry-date'>Date</label>
                        <input
                            id='entry-date'
                            type='date'
                            className='form-input'
                            value={form.purchaseDate}
                            onChange={(e) => update('purchaseDate', e.target.value)}
                        />
                    </div>
                    <div className='form-field'>
                        <label htmlFor='entry-amount'>Amount</label>
                        <input
                            id='entry-amount'
                            className='form-input'
                            inputMode='decimal'
                            value={form.amount}
                            onChange={(e) => update('amount', e.target.value)}
                            placeholder='0.00'
                        />
                    </div>
                </div>

                <div className='form-row'>
                    <div className='form-field'>
                        <label htmlFor='entry-category'>Category</label>
                        <select
                            id='entry-category'
                            className='form-input'
                            value={form.category}
                            onChange={(e) => update('category', e.target.value as Receipt['category'])}
                        >
                            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </div>
                    <div className='form-field'>
                        <label htmlFor='entry-payment'>Paid with</label>
                        <select
                            id='entry-payment'
                            className='form-input'
                            value={form.paymentMethod}
                            onChange={(e) => update('paymentMethod', e.target.value as Receipt['paymentMethod'])}
                        >
                            {Object.entries(PAYMENT_LABELS).map(([key, label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <label className='form-check'>
                    <input
                        type='checkbox'
                        checked={form.confirmed}
                        onChange={(e) => update('confirmed', e.target.checked)}
                    />
                    Details checked against the receipt
                </label>

                {error && <p className='form-error' role='alert'>{error}</p>}

                <div className='app-dialog__actions'>
                    <button type='button' className='button button--ghost' onClick={close}>Cancel</button>
                    <button type='submit' className='button button--primary'>Add receipt</button>
                </div>
            </form>
        </dialog>
    );
}
export default ManualEntryForm;
