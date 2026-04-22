import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { fetchProviderAvailability } from '@/api/providerApi';
import { fetchSlotAvailabilityCount } from '@/api/bookingApi';

export const useProviderAvailability = (adminId, selectedDate) => {
    const dateStr = selectedDate?.toDateString();

    const { data: availability, isLoading: isAvailabilityLoading } = useQuery({
        queryKey: ['availability', adminId],
        queryFn: () => fetchProviderAvailability(adminId),
        enabled: !!adminId,
        staleTime: 10 * 60 * 1000,
    });

    const { data: bookingCounts = {}, isLoading: isCountsLoading } = useQuery({
        queryKey: ['bookingCounts', adminId, dateStr],
        queryFn: () => fetchSlotAvailabilityCount(adminId, selectedDate),
        enabled: !!adminId && !!selectedDate,
        staleTime: 30 * 1000,
    });

    const dailySlots = useMemo(() => {
        if (!availability || !selectedDate) return [];
        const dayName = selectedDate.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
        const dayData = availability.days?.find(d => {
            const cleanDb = (d.day || '').toLowerCase().replace(/[^a-z]/g, '');
            return cleanDb === dayName.replace(/[^a-z]/g, '');
        });
        if (!dayData?.isWorking) return [];
        return (dayData.slots || [])
            .filter(s => s.isActive)
            .map(slot => ({
                ...slot,
                seatsRemaining: Math.max(0, (slot.maxSeats || 1) - (bookingCounts[slot.time] || 0)),
            }));
    }, [availability, selectedDate, bookingCounts]);

    return {
        dailySlots,
        isLoading: isAvailabilityLoading || isCountsLoading,
        fees: availability?.fees || 0,
    };
};
