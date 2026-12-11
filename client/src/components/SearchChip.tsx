type SearchChipProps = {
    searchText: string;
    onEdit: () => void;
    onClear: () => void;
};
// Shows a search is still filtering the list after the pop-up closes
function SearchChip({ searchText, onEdit, onClear }: SearchChipProps) {
    const query = searchText.trim();
    if (query === '') return null;

    return (
        <div className='search-chip'>
            <button
                type='button'
                className='search-chip__label'
                onClick={onEdit}
                aria-label={`Edit search: ${query}`}
            >
                Searching: {query}
            </button>
            <button
                type='button'
                className='search-chip__clear'
                onClick={onClear}
                aria-label='Clear search'
            >
                ×
            </button>
        </div>
    );
}
export default SearchChip;