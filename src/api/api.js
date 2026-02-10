import axios from 'axios';

const API_BASE_URL = 'https://hiring-assignment.wobot.ai/api/v1';
const AUTH_TOKEN = '4ApVMIn5sTxeW7GQ5VWeWiy';

// Create an axios instance with default headers
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        Authorization: `Bearer ${AUTH_TOKEN}`,
        'Content-Type': 'application/json',
    },
});

export const fetchCameras = async () => {
    try {
        const response = await api.get('/fetch/cameras');
        return response.data.data.cameras;
    } catch (error) {
        console.error('Error fetching cameras:', error);
        throw error;
    }
};

export const updateCameraStatus = async (id, status) => {
    try {
        await api.post('/update/camera/status', { id, status });
    } catch (error) {
        console.error('Error updating camera status:', error);
        throw error;
    }
};
