import {CATEGORY_LABELS} from "../utils/categories";
import {PAYMENT_LABELS} from "../utils/paymentMethods";
import {parseDollarsToCents} from "../utils/money";
import {todayIso} from "../utils/dates";
import type {Receipt} from "../types/receipt";
import {useState, useRef, useEffect} from "react";

export type NewReceipt = Omit<Receipt, 'id'>;
export type manualEntry = {
    merchant:string;
    purchaseDate:string;
    category:Receipt['category'];
    amount:string;
    paymentMethod:Receipt['paymentMethod'];
    confirmed:boolean;
}
export const newEntry = ():manualEntry =>({
    merchant:'',
    purchaseDate:todayIso(),
    category:'other',
    amount:'',
    paymentMethod:'card',
    confirmed:false
});
export type ManualEntryFormProps = {
    open:boolean;
    onClose:() => void;
    onSubmit:(newReceipt:NewReceipt) => Promise<void>;
}
export default function ManualEntryForm({open, onClose, onSubmit}:ManualEntryFormProps){
    const [entry,setEntry] = useState<manualEntry>(newEntry);
    const [error,setError] = useState<string | null>(null);
    const [isSaving,setIsSaving] =useState(false);
    const handleSetEntry = (field:keyof manualEntry, value: string | boolean) =>{
        setEntry((prev) => ({...prev, [field]: value}));
        setError(null);
    }
    const handleSubmit = async(e:React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
        setError(null);
        const totalCents = parseDollarsToCents(entry.amount);
        if(entry.merchant.trim() === '') return setError('Enter the store name.');
        
        else if(entry.purchaseDate === '') return setError('Pick the purchase date.');
        else if(totalCents === null || totalCents <= 0){
            entry.amount=''
            return setError('Enter an amount like 12.50.');
        }
        const newReceipt:NewReceipt = {
            merchant:entry.merchant.trim(),
            purchaseDate:entry.purchaseDate,
            category:entry.category,
            totalCents,
            paymentMethod:entry.paymentMethod,
            confirmed:entry.confirmed
        }
        setIsSaving(true);
        try{
            await onSubmit(newReceipt);
            onClose();
        }catch(err){
            setError(err instanceof Error ? err.message : 'Could not save the receipt.');
        }finally{
            setIsSaving(false);
        }
    }
    const ref = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() =>{
        if(open){
            ref.current?.showModal();
            inputRef.current?.focus();  
        }
        else{
            ref.current?.close();
            setEntry(newEntry());
            setError(null);
        }
    },[open])
    return(
        <dialog className='app-dialog'  ref={ref} onClose={onClose} onClick ={(e) => (e.target === e.currentTarget?onClose():'')} aria-labelledby='manual-entry-title'>
            <form className='app-dialog__body' onSubmit={handleSubmit}>
                <h2 className='app-dialog__title' id='manual-entry-title'>Add a receipt</h2>
                <div className='form-field'>
                    <label htmlFor='entry-merchant'>Store</label>
                    <input type='text' id='entry-merchant' className='form-input' ref={inputRef} name='merchant' autoComplete='off' placeholder='e.g. Corner Market' value={entry.merchant} onChange={(e) => handleSetEntry('merchant', e.target.value)} />
                </div>
                <div className='form-row'>
                    <div className='form-field'>
                        <label htmlFor='entry-date'>Date</label>
                        <input type='date' id='entry-date' className='form-input' name='purchaseDate' value={entry.purchaseDate} onChange={(e) => handleSetEntry('purchaseDate', e.target.value)} />
                    </div>
                    <div className='form-field'>
                        <label htmlFor='entry-amount'>Amount</label>
                        <input type='text' id='entry-amount' className='form-input' name='amount' placeholder='0.00' inputMode='decimal' value={entry.amount} onChange={(e) => handleSetEntry('amount', e.target.value)} />
                    </div>
                </div>
                <div className='form-row'>
                    <div className='form-field'>
                        <label htmlFor='entry-category'>Category</label>
                        <select id='entry-category' className='form-input' name='category' value={entry.category} onChange={(e) => handleSetEntry('category', e.target.value)}>
                            {Object.entries(CATEGORY_LABELS).map(([key,label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </div>
                    <div className='form-field'>
                        <label htmlFor='entry-payment'>Paid with</label>
                        <select id='entry-payment' className='form-input' name='paymentMethod' value={entry.paymentMethod} onChange={(e) => handleSetEntry('paymentMethod', e.target.value)}>
                            {Object.entries(PAYMENT_LABELS).map(([key,label]) => (
                                <option key={key} value={key}>{label}</option>
                            ))}
                        </select>
                    </div>
                </div>
                <label className='form-check'>
                <input
                    type='checkbox'
                    checked={entry.confirmed}
                    onChange={(e) => handleSetEntry('confirmed', e.target.checked)}
                />                    
                    Details checked against the receipt
                </label> 
                {error && <p className='form-error' role='alert' >{error}</p>}
                <div className='app-dialog__actions'>
                    <button className='button button--ghost' type='button' onClick={onClose}>Cancel</button>
                    <button className='button button--primary' type='submit' disabled={isSaving}>Add receipt</button>
                </div>
            </form>
        </dialog>
    )
}