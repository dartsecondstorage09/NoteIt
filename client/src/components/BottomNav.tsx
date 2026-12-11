import {ExportIcon , PencilIcon} from './icons';
import ReceiptScanner from './receiptScanner';
type BottomNavProps={
    onExport: () => void;
    onManualEntry: () => void;
};
export default function BottomNav({onExport, onManualEntry}:BottomNavProps) {
    return(
        <nav className='bottom-nav' aria-label='Receipt actions'>
            <button type='button' className='bottom-nav__item' onClick={onExport}>
                <ExportIcon />
                <span>Export</span>
            </button>
            <ReceiptScanner />
            <button type='button' className='bottom-nav__item' onClick={onManualEntry} aria-haspopup='dialog'>
                <PencilIcon />
                <span>Manual</span>
            </button>
        </nav>
    )
}