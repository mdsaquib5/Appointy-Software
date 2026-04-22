import apiClient from '@/lib/apiClient';

export const loginAdmin = (email, password) =>
    apiClient.post('/auth/login', { email, password }).then(r => r.data);

export const registerAdmin = (adminData) =>
    apiClient.post('/auth/register', adminData).then(r => r.data);

export const logoutAdmin = () =>
    apiClient.get('/auth/logout').then(r => r.data);

export const getAdminProfile = () =>
    apiClient.get('/auth/profile').then(r => r.data);

export const updateAdminProfile = (formData) =>
    apiClient.put('/auth/update-profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    }).then(r => r.data);
