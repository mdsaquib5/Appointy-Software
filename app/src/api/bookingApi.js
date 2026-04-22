import apiClient from '@/lib/apiClient';

export const fetchSlotAvailabilityCount = (adminId, date) =>
    apiClient.get('/bookings/availability-count', {
        params: { adminId, date: date instanceof Date ? date.toISOString() : date }
    }).then(r => r.data.data);

export const createNewBooking = (bookingData) =>
    apiClient.post('/bookings/create', bookingData).then(r => r.data);

export const fetchUserBookings = () =>
    apiClient.get('/bookings/user/all').then(r => r.data.data);
