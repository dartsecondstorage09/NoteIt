import { useState,useEffect } from "react";
import { formatCents, sumCents } from '../utils/money';
import { RECEIPT_FILTERS, filterReceipts } from '../utils/filterReceipts';
import { groupByMonth } from '../utils/groupByMonth';
import magnifier from '../assets/search-1024.webp';
import SearchChip from './SearchChip';
import SearchDialog from './SearchDialog';
import MonthSection from './MonthSection';
import EmptyState from './emptyState';
import BottomNav from './BottomNav';
import ManualEntryForm, { type NewReceipt } from './manualEntryForm';
import { downloadCsv, receiptsToCsv } from '../utils/exportCsv';
import type { Receipt } from '../types/receipt';
import {logout,addReceipt,getReceipts,} from '../utils/api';

function ReceiptList() {
    const [receipts, setReceipts] = useState<Receipt[]>([]);
    const [isLoading,setIsLoading] = useState(true);
    const [loadError,setLoadError] = useState<string | null>(null);
    const [isEntryOpen, setIsEntryOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedTime, setSelectedTime] = useState({
        year: new Date().getFullYear(),
        month: new Date().getMonth() + 1,
    });
    const [searchText,setSearchText] = useState('');
    const [isSearchOpen,setIsSearchOpen] = useState(false);
    const closeSearch = () =>{setIsSearchOpen(false);}
    const handleFilterChange = (filter:string) =>{setActiveFilter(filter);}
    // Give the new receipt the next id, then show it: jump to its year
    // and clear the filter and search so it isn't hidden
    const handleAdd = async (newReceipt: NewReceipt) => {
        const saved = await addReceipt(newReceipt);
        setReceipts((current) => [saved, ...current]);
        setSelectedTime((time) => ({ ...time, year: Number(saved.purchaseDate.slice(0, 4)) }));
        setActiveFilter('All');
        setSearchText('');
    };
    // Every receipt in the year on screen, ignoring the filter and search
    const exportYear = () => {
        const yearReceipts = receipts.filter((r) => r.purchaseDate.startsWith(String(selectedTime.year)));
        downloadCsv(`receipts-${selectedTime.year}.csv`, receiptsToCsv(yearReceipts));
    };
    const filteredReceipts = filterReceipts(receipts, selectedTime.year, activeFilter, searchText);
    const monthGroups = groupByMonth(filteredReceipts);
    // "$161.24" -> "$161" and "24", so the cents can be drawn smaller
    const [dollars, cents] = formatCents(sumCents(filteredReceipts)).split('.');


    useEffect(() =>{
        getReceipts().then(setReceipts).catch(setLoadError).finally(() => setIsLoading(false));
    },[])
    let emptyMessage = 'No receipts match ths filter.';
    if(isLoading) emptyMessage = 'Loading your receipts...';
    else if(loadError) emptyMessage = loadError;
    else if(receipts.length === 0) emptyMessage = 'No receipts yet.';   
    return(
        <div className="receipt-list">
            <button type='button' className='logout-button' onClick={logout}>Log out</button>
            {/* shows the total spent for the year and the year itself */}
            <div className='year-title'>{selectedTime.year}</div>
            <div className='year-spent-label'>Total spent</div>
            <div className='year-spent'>
                {dollars}<span className='year-spent__cents'>.{cents}</span>
            </div>
            <div className='receipt-list-container'>
                <div className='search-container'>
                    <button type='button' className='search-button' onClick={() => setIsSearchOpen(true)} aria-haspopup='dialog' aria-label='Search receipts'>
                        <img src={magnifier} alt='' />
                    </button>
                    {/* Shows a search is still filtering the list after the pop-up closes */}
                    <SearchChip searchText={searchText} onEdit={() => setIsSearchOpen(true)} onClear={() => setSearchText('')} />
                    <SearchDialog open={isSearchOpen} searchText={searchText} onSearchChange={setSearchText} onClose={closeSearch} />
                </div>
                <div className='pill-container'>
                    {RECEIPT_FILTERS.map((item) => (
                        <button key={item} className={`pill ${item === activeFilter ? 'pill--active' : ''}`} aria-pressed={item === activeFilter} onClick={() => handleFilterChange(item)}>
                            {item}
                        </button>
                    ))}
                </div>
                <div className='date-container'>
                    {monthGroups.length === 0 && <EmptyState message='No receipts match this filter.' />}
                    {monthGroups.map((group) => (
                        <MonthSection key={group.key} group={group} />
                    ))}
                </div>
            </div>
            <BottomNav onExport={exportYear} onManualEntry={() => setIsEntryOpen(true)} />
            <ManualEntryForm open={isEntryOpen} onClose={() => setIsEntryOpen(false)} onSubmit={handleAdd} />
        </div>
    )
}
export default ReceiptList;