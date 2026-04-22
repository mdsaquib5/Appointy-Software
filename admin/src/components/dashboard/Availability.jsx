'use client';
import { useState, useEffect } from 'react';
import { IoTimeOutline, IoAddOutline, IoTrashOutline, IoCashOutline, IoPeopleOutline, IoCheckmarkOutline } from 'react-icons/io5';
import { getAvailability, addSlot, deleteSlot, updateSlot } from '@/api/availability';
import { toast } from 'sonner';

const Availability = () => {
    const [selectedDay, setSelectedDay] = useState('monday');
    const [loading, setLoading] = useState(true);
    const [availability, setAvailability] = useState(null);
    const [localSlots, setLocalSlots] = useState([]); // Local state for immediate typing
    const [isPending, setIsPending] = useState(false);

    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

    useEffect(() => {
        fetchSchedule();
    }, []);

    useEffect(() => {
        // Sync local slots when selected day or availability data changes
        if (availability) {
            const dayData = availability.days?.find(d => d.day === selectedDay);
            setLocalSlots(dayData?.slots || []);
        }
    }, [selectedDay, availability]);

    const fetchSchedule = async () => {
        try {
            const response = await getAvailability();
            if (response.success) {
                setAvailability(response.availability);
            }
        } catch (error) {
            toast.error("Failed to load schedule");
        } finally {
            setLoading(false);
        }
    };

    const handleAddSlot = async () => {
        setIsPending(true);
        try {
            const newSlot = {
                day: selectedDay,
                time: "00:00",
                price: 0,
                maxSeats: 1
            };
            const response = await addSlot(newSlot);
            if (response.success) {
                toast.success("New slot added (Initial)");
                setAvailability(response.availability);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Slot time already exists");
        } finally {
            setIsPending(false);
        }
    };

    const handleLocalChange = (slotId, key, value) => {
        setLocalSlots(prev => prev.map(s => s._id === slotId ? { ...s, [key]: value } : s));
    };

    const handleSaveSlot = async (slotId) => {
        const slotToSave = localSlots.find(s => s._id === slotId);
        if (!slotToSave) return;

        try {
            const response = await updateSlot({ 
                day: selectedDay, 
                slotId, 
                time: slotToSave.time,
                price: slotToSave.price,
                maxSeats: slotToSave.maxSeats,
                isActive: slotToSave.isActive
            });
            if (response.success) {
                toast.success("Slot updated successfully");
                setAvailability(response.availability); // Refresh global data
            }
        } catch (error) {
            toast.error("Failed to update slot");
        }
    };

    const handleDeleteSlot = async (slotId) => {
        try {
            const response = await deleteSlot(selectedDay, slotId);
            if (response.success) {
                toast.success("Slot removed");
                setAvailability(response.availability);
            }
        } catch (error) {
            toast.error("Error deleting slot");
        }
    };

    if (loading) return <div className="loading-text">Loading Schedule...</div>;

    return (
        <div className="availability-section render-animation">
            <div className="header-with-action">
                <h1 className="section-title">Schedule Management</h1>
                <button className="btn-primary-neon" onClick={handleAddSlot} disabled={isPending}>
                    <IoAddOutline size={20} /> Add New Slot
                </button>
            </div>

            <div className="availability-card-main">
                <div className="day-selector-strip">
                    {days.map((day) => (
                        <button
                            key={day}
                            className={`day-btn ${selectedDay === day ? 'active' : ''}`}
                            onClick={() => setSelectedDay(day)}
                        >
                            {day.charAt(0).toUpperCase() + day.slice(1)}
                        </button>
                    ))}
                </div>

                <div className="slots-container">
                    {localSlots.length > 0 ? (
                        localSlots.map((slot) => (
                            <div key={slot._id} className="slot-editor-card">
                                <div className="slot-field-group">
                                    <label><IoTimeOutline /> Time (24h)</label>
                                    <input 
                                        type="time" 
                                        value={slot.time} 
                                        onChange={(e) => handleLocalChange(slot._id, 'time', e.target.value)}
                                    />
                                </div>
                                
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                                    <div className="slot-field-group">
                                        <label><IoCashOutline /> Fees (₹)</label>
                                        <input 
                                            type="number" 
                                            value={slot.price} 
                                            onChange={(e) => handleLocalChange(slot._id, 'price', e.target.value)}
                                        />
                                    </div>
                                    <div className="slot-field-group">
                                        <label><IoPeopleOutline /> Seats</label>
                                        <input 
                                            type="number" 
                                            value={slot.maxSeats} 
                                            onChange={(e) => handleLocalChange(slot._id, 'maxSeats', e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="slot-card-actions">
                                    <div 
                                        className={`pill-switch ${slot.isActive ? 'active' : ''}`}
                                        onClick={() => handleLocalChange(slot._id, 'isActive', !slot.isActive)}
                                    >
                                        <div className="switch-dot"></div>
                                        <span style={{ fontSize: '11px', fontWeight: '700' }}>
                                            {slot.isActive ? 'ACTIVE' : 'DISABLED'}
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '10px' }}>
                                        <button className="btn-icon-save" onClick={() => handleSaveSlot(slot._id)}>
                                            <IoCheckmarkOutline size={18} />
                                        </button>
                                        <button className="btn-icon-delete" onClick={() => handleDeleteSlot(slot._id)}>
                                            <IoTrashOutline size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="empty-state-slots">
                            <p style={{ opacity: 0.6 }}>No slots scheduled for this day yet.</p>
                            <p style={{ fontSize: '13px', marginTop: '10px', color: '#3b82f6' }}>Click "Add New Slot" to begin building your availability.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Availability;
