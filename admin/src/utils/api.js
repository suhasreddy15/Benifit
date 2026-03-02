import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Connects directly to main Benifit Backend
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const adminStr = localStorage.getItem('adminUser');
        if (adminStr) {
            const adminData = JSON.parse(adminStr);
            config.headers.Authorization = `Bearer ${adminData.token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
