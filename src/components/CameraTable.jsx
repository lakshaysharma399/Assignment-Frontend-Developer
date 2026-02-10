import { Ban, Cloud, AlertCircle, MoreHorizontal } from 'lucide-react';

export function CameraTable({ cameras, loading, onStatusChange, onDelete, selectedIds = [], onSelect, onSelectAll }) {
    if (loading) {
        return (
            <div className="w-full h-64 flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (cameras.length === 0) {
        return (
            <div className="w-full h-64 flex flex-col items-center justify-center text-gray-400">
                <p className="text-sm">No cameras found.</p>
            </div>
        );
    }

    const isAllSelected = cameras.length > 0 && selectedIds.length === cameras.length;
    const isIndeterminate = selectedIds.length > 0 && selectedIds.length < cameras.length;

    return (
        <div className="w-full bg-white">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-100">
                    <thead>
                        <tr>
                            <th className="px-4 py-3 bg-[#FDFDFD]">
                                <input
                                    type="checkbox"
                                    className="rounded-sm border-gray-300 text-blue-600 focus:ring-0 h-4 w-4 cursor-pointer"
                                    checked={isAllSelected}
                                    ref={(input) => {
                                        if (input) input.indeterminate = isIndeterminate;
                                    }}
                                    onChange={(e) => onSelectAll(e.target.checked)}
                                />
                            </th>
                            <th className="px-3 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-[#FDFDFD]">
                                NAME
                            </th>
                            <th className="px-3 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-[#FDFDFD]">
                                HEALTH
                            </th>
                            <th className="px-3 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-[#FDFDFD]">
                                LOCATION
                            </th>
                            <th className="px-3 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-[#FDFDFD]">
                                RECORDER
                            </th>
                            <th className="px-3 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-[#FDFDFD]">
                                TASKS
                            </th>
                            <th className="px-3 py-3 text-left text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-[#FDFDFD]">
                                STATUS
                            </th>
                            <th className="px-3 py-3 text-center text-[11px] font-bold text-gray-500 uppercase tracking-wider bg-[#FDFDFD]">
                                ACTIONS
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {cameras.map((camera) => (
                            <tr key={camera.id} className="group hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-4 whitespace-nowrap">
                                    <input
                                        type="checkbox"
                                        className="rounded-sm border-gray-300 text-blue-600 focus:ring-0 h-4 w-4 cursor-pointer"
                                        checked={selectedIds.includes(camera.id)}
                                        onChange={() => onSelect(camera.id)}
                                    />
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className={`w-2 h-2 rounded-full mr-3 ${camera.status.toLowerCase() === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                        <div className="flex items-center gap-1">
                                            <span className="text-sm text-gray-900 font-medium">{camera.name}</span>
                                            {camera.id === 'cam_001' || camera.id === 'cam_008' ? <AlertCircle className="w-3.5 h-3.5 text-orange-400" /> : null}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center gap-1 text-gray-400">
                                            <Cloud className="w-4 h-4" />
                                            <div className="flex -space-x-1">
                                                <HealthCircle char="A" color="green" />
                                                <HealthCircle char="B" color="orange" />
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 text-gray-400">
                                            <MoreHorizontal className="w-4 h-4" />
                                            <HealthCircle char="A" color="green" />
                                        </div>
                                    </div>
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-600 font-normal">
                                    {camera.location}
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-600 font-normal">
                                    {camera.model || 'N/A'}
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap text-sm text-gray-600 font-normal">
                                    {camera.id === 'cam_004' || camera.id === 'cam_006' || camera.id === 'cam_009' ? 'N/A' : `${(parseInt(camera.id.split('_')[1]) % 5) + 2} Tasks`}
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap">
                                    <button
                                        onClick={() => onStatusChange(camera.id, camera.status === 'Active' ? 'Inactive' : 'Active')}
                                        className={`px-3 py-0.5 rounded-sm text-[11px] font-bold ${camera.status.toLowerCase() === 'active'
                                            ? 'bg-[#E6F6F1] text-[#027A48]'
                                            : 'bg-[#F2F4F7] text-[#344054]'
                                            }`}
                                    >
                                        {camera.status}
                                    </button>
                                </td>
                                <td className="px-3 py-4 whitespace-nowrap text-center">
                                    <button
                                        onClick={() => onDelete(camera.id)}
                                        className="text-red-600 hover:text-red-700 font-medium text-sm transition-colors"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function HealthCircle({ char, color }) {
    const colors = {
        green: 'border-green-500 text-green-500',
        orange: 'border-orange-400 text-orange-400',
        gray: 'border-gray-300 text-gray-300'
    };
    return (
        <div className={`w-4 h-4 rounded-full border flex items-center justify-center text-[8px] font-bold bg-white ${colors[color]}`}>
            {char}
        </div>
    );
}
