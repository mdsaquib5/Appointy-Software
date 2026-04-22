import axios from 'axios';
import { ENV } from '@/config/env';

const apiClient = axios.create({
    baseURL: ENV.API_URL,
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.message || 'An unexpected error occurred';
        return Promise.reject(new Error(message));
    }
);

export default apiClient;
