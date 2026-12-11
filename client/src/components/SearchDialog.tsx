import { useEffect, useRef } from 'react';
type SearchDialogProps = {
    open: boolean;
    searchText: string;
    onSearchChange: (text: string) => void;
    onClose: () => void;
};

function SearchDialog({ open, searchText, onSearchChange, onClose }: SearchDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    // Keep the <dialog> in sync with `open`
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (open && !dialog.open) {
            dialog.showModal();
            inputRef.current?.focus(); // focus after it's visible
        }
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={dialogRef}
            className='search-dialog'
            aria-label='Search receipts'
            onClose={onClose}
            onClick={(e) => {
                // Tapping the dimmed backdrop (outside the box) closes it
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className='search-dialog__body'>
                <label htmlFor='receipt-search' className='sr-only'>Search receipts</label>
                <input
                    id='receipt-search'
                    ref={inputRef}
                    type='search'
                    className='input'
                    placeholder='Search receipts'
                    value={searchText}
                    onChange={(e) => onSearchChange(e.target.value)}
                    autoComplete='off'
                />
                <button type='button' className='search-dialog__done' onClick={onClose}>Done</button>
            </div>
        </dialog>
    );
}
export default SearchDialog;