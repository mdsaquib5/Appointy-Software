import apiClient from '@/lib/apiClient';

export const getAdminBookings = () =>
    apiClient.get('/bookings/admin/all').then(r => r.data);

export const getAdminStats = () =>
    apiClient.get('/bookings/admin/stats').then(r => r.data);
