import { AspirationStatus } from '@/types';

interface StatusBadgeProps {
    status: AspirationStatus | string;
    className?: string;
}

const statusConfig: Record<string, { label: string; className: string }> = {
    menunggu: {
        label: 'Menunggu',
        className: 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800',
    },
    diproses: {
        label: 'Diproses',
        className: 'bg-blue-50 text-blue-800 border-blue-300 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800',
    },
    ditindaklanjuti: {
        label: 'Ditindaklanjuti',
        className: 'bg-indigo-50 text-indigo-800 border-indigo-300 dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800',
    },
    selesai: {
        label: 'Selesai',
        className: 'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
    },
    ditolak: {
        label: 'Ditolak',
        className: 'bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800',
    },
};

export default function StatusBadge({ status, className = '' }: StatusBadgeProps) {
    const config = statusConfig[status.toLowerCase()] || {
        label: status,
        className: 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    };

    return (
        <span
            className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${config.className} ${className}`}
        >
            {config.label}
        </span>
    );
}
