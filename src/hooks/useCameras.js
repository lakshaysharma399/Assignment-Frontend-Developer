import { useState, useEffect } from 'react';
import { fetchCameras, updateCameraStatus } from '../api/api';

export function useCameras() {
    const [cameras, setCameras] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadCameras();
    }, []);

    const loadCameras = async () => {
        try {
            setLoading(true);
            const data = await fetchCameras();
            // Normalize status to "Active" or "Inactive"
            const normalizedData = data.map(cam => ({
                ...cam,
                status: cam.status.toLowerCase() === 'active' ? 'Active' : 'Inactive'
            }));
            setCameras(normalizedData);
            setError(null);
        } catch (err) {
            setError('Failed to load cameras. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, newStatus) => {
        // Optimistic update
        const previousCameras = [...cameras];
        setCameras(cameras.map(cam =>
            cam.id === id ? { ...cam, status: newStatus } : cam
        ));

        try {
            await updateCameraStatus(id, newStatus);
        } catch (err) {
            // Revert on failure
            setCameras(previousCameras);
            alert('Failed to update status');
        }
    };

    const deleteCamera = (id) => {
        // Frontend only delete as per plan
        setCameras(cameras.filter(cam => cam.id !== id));
    };

    const deleteMultiple = (ids) => {
        // Frontend only delete as per plan
        setCameras(cameras.filter(cam => !ids.includes(cam.id)));
    };

    return { cameras, loading, error, updateStatus, deleteCamera, deleteMultiple, refreshCameras: loadCameras };
}
