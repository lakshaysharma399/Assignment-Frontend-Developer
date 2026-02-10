import { useState, useMemo } from 'react';
import { CameraTable } from './components/CameraTable';
import { Filters } from './components/Filters';
import { Pagination } from './components/Pagination';
import { useCameras } from './hooks/useCameras';
import { Search } from 'lucide-react';
import logo from './assets/wobot-logo.png';

function App() {
  const { cameras, loading, error, updateStatus, deleteCamera, deleteMultiple } = useCameras();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedIds, setSelectedIds] = useState([]);

  const handleToggleSelect = (id) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedIds(paginatedCameras.map(c => c.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this camera?')) {
      deleteCamera(id);
    }
  };

  const handleDeleteSelected = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedIds.length} cameras?`)) {
      deleteMultiple(selectedIds);
      setSelectedIds([]);
    }
  };

  // Derive unique locations for filter
  const locations = useMemo(() => {
    const locs = new Set(cameras.map(c => c.location));
    return Array.from(locs).sort();
  }, [cameras]);

  // Filter and Search Logic
  const filteredCameras = useMemo(() => {
    return cameras.filter(camera => {
      const matchesSearch =
        camera.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        camera.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        camera.id.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === 'All' || camera.status.toLowerCase() === statusFilter.toLowerCase();
      const matchesLocation = locationFilter === 'All' || camera.location === locationFilter;

      return matchesSearch && matchesStatus && matchesLocation;
    });
  }, [cameras, searchQuery, statusFilter, locationFilter]);

  // Pagination Logic
  const totalItems = filteredCameras.length;
  const paginatedCameras = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredCameras.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredCameras, currentPage, itemsPerPage]);

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      {/* Header with Centered Logo */}
      <header className="flex flex-col items-center pt-6 pb-12">
        <div className="w-full flex justify-center mb-10">
          <div className="flex items-center">
            <img src={logo} alt="Wobot.ai Logo" className="h-18 w-auto" />
          </div>
        </div>

        <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Cameras</h1>
              <p className="text-sm text-gray-500 mt-1">Manage your cameras here.</p>
            </div>

            <div className="relative w-64">
              <input
                type="text"
                className="block w-full px-4 py-2 bg-[#F5F5F5] border-none rounded-sm text-sm focus:ring-0 placeholder-gray-400"
                placeholder="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="flex justify-between items-center">
            <Filters
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              locationFilter={locationFilter}
              onLocationChange={setLocationFilter}
              locations={locations}
            />

            {selectedIds.length > 0 && (
              <button
                onClick={handleDeleteSelected}
                className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-1.5 rounded-md text-sm font-medium hover:bg-red-100 transition-colors"
              >
                Delete Selected ({selectedIds.length})
              </button>
            )}
          </div>

          {error && (
            <div className="mb-4 bg-red-50 border border-red-100 text-red-600 px-4 py-2 rounded text-sm">
              {error}
            </div>
          )}

          <CameraTable
            cameras={paginatedCameras}
            loading={loading}
            onStatusChange={updateStatus}
            onDelete={handleDelete}
            selectedIds={selectedIds}
            onSelect={handleToggleSelect}
            onSelectAll={handleSelectAll}
          />

          <div className="mt-4">
            <Pagination
              currentPage={currentPage}
              totalItems={totalItems}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={setItemsPerPage}
            />
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
