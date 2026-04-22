import apiClient from '@/lib/apiClient';

export const loginUser = (email, password) =>
    apiClient.post('/user/login', { email, password }).then(r => r.data);

export const registerUser = (userData) =>
    apiClient.post('/user/register', userData).then(r => r.data);

export const logoutUser = () =>
    apiClient.get('/user/logout').then(r => r.data);

export const getUserProfile = () =>
    apiClient.get('/user/profile').then(r => r.data);

export const updateUserProfile = (userData) =>
    apiClient.put('/user/update-profile', userData).then(r => r.data);
