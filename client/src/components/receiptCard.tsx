import type { Receipt } from '../types/receipt';
import { formatCents } from '../utils/money';
import { shortDate } from '../utils/dates';
import { CATEGORY_ICONS, CATEGORY_LABELS } from '../utils/categories';
import { PAYMENT_LABELS } from '../utils/paymentMethods';
type ReceiptCardProps = {
    receipt: Receipt;
};
// One receipt card: icon | store name + details | amount + payment method
function ReceiptCard({ receipt }: ReceiptCardProps) {
    return (
        <div className='receipt-list-item'>
            {/* data-category lets the CSS pick the circle's colour */}
            <span className='receipt-list-item__icon' data-category={receipt.category} aria-hidden='true'>
                {CATEGORY_ICONS[receipt.category]}
            </span>
            <div className='receipt-list-item__main'>
                <div className='receipt-list-item__merchant'>{receipt.merchant}</div>
                <div className='receipt-list-item__meta'>
                    {shortDate(receipt.purchaseDate)} · {CATEGORY_LABELS[receipt.category]}
                </div>
                {!receipt.confirmed && <span className='badge badge--warning'>Unconfirmed</span>}
            </div>
            <div className='receipt-list-item__side'>
                <div className='receipt-list-item__amount'>{formatCents(receipt.totalCents)}</div>
                <span className='badge'>{PAYMENT_LABELS[receipt.paymentMethod]}</span>
            </div>
        </div>
    );
}
export default ReceiptCard;
