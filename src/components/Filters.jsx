import { MapPin, Radio } from 'lucide-react';

export function Filters({
    statusFilter,
    onStatusChange,
    locationFilter,
    onLocationChange,
    locations
}) {
    return (
        <div className="flex gap-2 mb-4 border-t border-gray-100 pt-6">
            <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <MapPin className="h-4 w-4 text-gray-400" />
                </div>
                <select
                    value={locationFilter}
                    onChange={(e) => onLocationChange(e.target.value)}
                    className="block w-full pl-9 pr-8 py-1.5 text-sm border border-gray-200 rounded-md bg-white text-gray-600 focus:outline-none focus:ring-0 focus:border-gray-300 appearance-none min-w-[140px]"
                >
                    <option value="All">Location</option>
                    {locations.map((loc) => (
                        <option key={loc} value={loc}>{loc}</option>
                    ))}
                </select>
                <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            <div className="relative">
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Radio className="h-4 w-4 text-gray-400" />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => onStatusChange(e.target.value)}
                    className="block w-full pl-9 pr-8 py-1.5 text-sm border border-gray-200 rounded-md bg-white text-gray-600 focus:outline-none focus:ring-0 focus:border-gray-300 appearance-none min-w-[120px]"
                >
                    <option value="All">Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
                <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
                    <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>
        </div>
    );
}
