import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

export function Pagination({
    currentPage,
    totalItems,
    itemsPerPage,
    onPageChange,
    onItemsPerPageChange
}) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    if (totalItems === 0) return null;

    return (
        <div className="flex items-center justify-end gap-6 text-[11px] text-gray-500 font-medium">
            {onItemsPerPageChange && (
                <div className="flex items-center gap-1 border border-gray-200 rounded-md px-1 py-0.5">
                    <select
                        value={itemsPerPage}
                        onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
                        className="bg-transparent border-none focus:ring-0 text-[11px] pr-4 py-0"
                    >
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>
                </div>
            )}

            <div>
                {startItem}-{endItem} of {totalItems}
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={() => onPageChange(1)}
                    disabled={currentPage === 1}
                    className="disabled:opacity-30 hover:text-gray-800"
                >
                    <ChevronsLeft className="w-4 h-4" />
                </button>
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="disabled:opacity-30 hover:text-gray-800"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="disabled:opacity-30 hover:text-gray-800"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
                <button
                    onClick={() => onPageChange(totalPages)}
                    disabled={currentPage === totalPages}
                    className="disabled:opacity-30 hover:text-gray-800"
                >
                    <ChevronsRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
}
