import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Adjust base URL if needed
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor to add JWT token if it exists and is valid JSON
api.interceptors.request.use(
    (config) => {
        const userStr = localStorage.getItem('user');

        if (userStr) {
            try {
                const user = JSON.parse(userStr);
                if (user && user.token) {
                    config.headers.Authorization = `Bearer ${user.token}`;
                }
            } catch {
                // If parsing fails, clear the bad value so it doesn't break requests
                localStorage.removeItem('user');
            }
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
