import type { MonthGroup } from '../utils/groupByMonth';
import { formatCents } from '../utils/money';
import ReceiptCard from './receiptCard';
type MonthSectionProps = {
    group: MonthGroup;
};
// One month: heading with its total, then that month's receipts
function MonthSection({ group }: MonthSectionProps) {
    return (
        <section className='month'>
            <div className='month__title'>
                <span>{group.label}</span>
                <span className='month__total'>{formatCents(group.totalCents)}</span>
            </div>
            {group.receipts.map((receipt) => (
                <ReceiptCard key={receipt.id} receipt={receipt} />
            ))}
        </section>
    );
}
export default MonthSection;