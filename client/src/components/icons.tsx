import type { ReactNode } from 'react';
// Shared wrapper: 24×24 outline icons that take the text colour (currentColor)
function Icon({ children }: { children: ReactNode }) {
    return (
        <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'
            strokeLinecap='round' strokeLinejoin='round' aria-hidden='true'>
            {children}
        </svg>
    );
}
export function PlusIcon() {
    return <Icon><path d='M12 5v14M5 12h14' /></Icon>;
}
export function ExportIcon() {
    return (
        <Icon>
            <path d='M12 15V3' />
            <path d='M7 8l5-5 5 5' />
            <path d='M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4' />
        </Icon>
    );
}
export function PencilIcon() {
    return (
        <Icon>
            <path d='M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z' />
            <path d='M13.5 6.5l4 4' />
        </Icon>
    );
}
export function EyeIcon() {
    return (
        <Icon>
            <path d='M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z' />
            <circle cx='12' cy='12' r='3' />
        </Icon>
    );
}
export function MailIcon() {
    return (
        <Icon>
            <rect x='3' y='5' width='18' height='14' rx='2' />
            <path d='M3 7l9 6 9-6' />
        </Icon>
    );
}
export function LockIcon() {
    return (
        <Icon>
            <rect x='5' y='11' width='14' height='10' rx='2' />
            <path d='M8 11V7a4 4 0 0 1 8 0v4' />
        </Icon>
    );
}
