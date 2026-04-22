import apiClient from '@/lib/apiClient';

export const fetchAllProviders = () =>
    apiClient.get('/providers').then(r => r.data.data);

export const fetchProviderById = (id) =>
    apiClient.get(`/providers/${id}`).then(r => r.data.data);

export const fetchProviderAvailability = (id) =>
    apiClient.get(`/providers/${id}/availability`).then(r => r.data.availability);
