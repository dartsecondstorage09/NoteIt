type EmptyStateProps = {
    message: string;
};
// Shown in place of a list when there's nothing to show
function EmptyState({ message }: EmptyStateProps) {
    return <div className='empty-state'>{message}</div>;
}
export default EmptyState;