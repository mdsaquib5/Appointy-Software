import { useQuery } from '@tanstack/react-query';
import { fetchAllProviders } from '@/api/providerApi';

export const useProviders = () => {
    const { data: providers = [], isLoading, error } = useQuery({
        queryKey: ['providers'],
        queryFn: fetchAllProviders,
        staleTime: 5 * 60 * 1000,
    });

    return { providers, isLoading, error: error?.message || null };
};
