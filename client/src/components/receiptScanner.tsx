import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { PlusIcon } from './icons';

// The "Create" button in the bottom nav. On a phone it opens the camera;
// on a computer it opens the file picker. For now it only shows the photo
// back as a test: nothing is read, uploaded or kept.
function ReceiptScanner() {
    const [photoUrl, setPhotoUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);

    // Show the preview while there's a photo; close it when there isn't
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (photoUrl && !dialog.open) dialog.showModal();
        if (!photoUrl && dialog.open) dialog.close();
    }, [photoUrl]);

    // Free the photo from memory when it's replaced or the preview closes
    useEffect(() => {
        return () => {
            if (photoUrl) URL.revokeObjectURL(photoUrl);
        };
    }, [photoUrl]);

    const handlePhoto = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return; // the camera was cancelled
        setPhotoUrl(URL.createObjectURL(file)); // a temporary local link to the photo
        e.target.value = ''; // so taking another photo fires onChange again
    };

    const closePreview = () => setPhotoUrl(null);

    return (
        <>
            <button
                type='button'
                className='bottom-nav__item bottom-nav__item--create'
                onClick={() => fileInputRef.current?.click()}
            >
                <span className='bottom-nav__create-circle'><PlusIcon /></span>
                <span>Create</span>
            </button>

            {/* capture='environment' asks phones for the back camera */}
            <input
                ref={fileInputRef}
                type='file'
                accept='image/*'
                capture='environment'
                hidden
                onChange={handlePhoto}
            />

            <dialog
                ref={dialogRef}
                className='app-dialog'
                aria-labelledby='scanner-title'
                onClose={closePreview}
                onClick={(e) => {
                    if (e.target === e.currentTarget) closePreview();
                }}
            >
                <div className='app-dialog__body'>
                    <h2 id='scanner-title' className='app-dialog__title'>Receipt photo</h2>
                    {photoUrl && <img className='scanner-preview' src={photoUrl} alt='The receipt photo you just took' />}
                    <p className='app-dialog__note'>Camera test only: this photo isn't read or saved.</p>
                    <div className='app-dialog__actions'>
                        <button type='button' className='button button--ghost' onClick={() => fileInputRef.current?.click()}>
                            Retake
                        </button>
                        <button type='button' className='button button--primary' onClick={closePreview}>
                            Done
                        </button>
                    </div>
                </div>
            </dialog>
        </>
    );
}
export default ReceiptScanner;