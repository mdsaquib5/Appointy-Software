import apiClient from '@/lib/apiClient';

export const getAvailability = () =>
    apiClient.get('/availability').then(r => r.data);

export const upsertSchedule = (scheduleData) =>
    apiClient.post('/availability', scheduleData).then(r => r.data);

export const addSlot = (slotData) =>
    apiClient.post('/availability/slot', slotData).then(r => r.data);

export const updateSlot = (slotData) =>
    apiClient.put('/availability/slot', slotData).then(r => r.data);

export const deleteSlot = (day, slotId) =>
    apiClient.delete('/availability/slot', { data: { day, slotId } }).then(r => r.data);
