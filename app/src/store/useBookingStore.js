import { create } from 'zustand';

export const useBookingStore = create((set) => ({
    selectedSlot: null,
    selectedDate: null,
    seatCount: 1,
    setSelectedSlot: (slot) => set({ selectedSlot: slot }),
    setSelectedDate: (date) => set({ selectedDate: date }),
    setSeatCount: (count) => set({ seatCount: count }),
    reset: () => set({ selectedSlot: null, selectedDate: null, seatCount: 1 }),
}));
