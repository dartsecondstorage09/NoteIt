import ReceiptScanner from './receiptScanner';
import { ExportIcon, PencilIcon } from './icons';

type BottomNavProps = {
    onExport: () => void;
    onManualEntry: () => void;
};

// Floating bar at the bottom: Export | Create (camera) | Manual entry
function BottomNav({ onExport, onManualEntry }: BottomNavProps) {
    return (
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
    );
}
export default BottomNav;
