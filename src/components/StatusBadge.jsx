import clsx from 'clsx';

export function StatusBadge({ status, className }) {
    const normalizedStatus = status.toLowerCase();

    const styles = clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize',
        {
            'bg-green-100 text-green-800': normalizedStatus === 'active',
            'bg-gray-100 text-gray-800': normalizedStatus === 'inactive',
            'bg-orange-100 text-orange-800': normalizedStatus === 'maintenance' || normalizedStatus === 'warning',
            'bg-red-100 text-red-800': normalizedStatus === 'error' || normalizedStatus === 'offline',
        },
        className
    );

    return (
        <span className={styles}>
            <span className={clsx("w-1.5 h-1.5 mr-1.5 rounded-full", {
                'bg-green-400': normalizedStatus === 'active',
                'bg-gray-400': normalizedStatus === 'inactive',
                'bg-orange-400': normalizedStatus === 'maintenance' || normalizedStatus === 'warning',
                'bg-red-400': normalizedStatus === 'error' || normalizedStatus === 'offline',
            })}></span>
            {status}
        </span>
    );
}
