'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaChevronLeft, FaChevronRight, FaCheckCircle } from 'react-icons/fa';
import { FiClock, FiX, FiMinus, FiPlus } from 'react-icons/fi';
import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { useProviderAvailability } from '@/hooks/useProviderAvailability';
import { createNewBooking } from '@/api/bookingApi';

export default function Booking({ doctor }) {
    const router = useRouter();

    // Default specialist if none provided (for safety)
    const specialist = doctor || {
        name: "Specialist Name",
        profilePic: "/avatar.webp",
        specialization: "Professional",
        _id: null
    };

    const [selectedDate, setSelectedDate] = useState(() => {
        const d = new Date();
        d.setHours(12, 0, 0, 0);
        return d;
    });

    const {
        dailySlots: slots,
        isLoading: isSlotsLoading,
        error: availabilityError,
        fees
    } = useProviderAvailability(specialist._id, selectedDate);

    const [selectedSlot, setSelectedSlot] = useState(null);
    const [seatCount, setSeatCount] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const [isBooking, setIsBooking] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        purpose: ''
    });

    const selectedSlotData = useMemo(() => {
        return slots?.find(s => s.time === selectedSlot);
    }, [slots, selectedSlot]);

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!selectedSlot) return;

        try {
            setIsBooking(true);
            const bookingData = {
                adminId: specialist._id,
                userName: formData.name,
                userEmail: formData.email,
                selectedDate: selectedDate.toISOString(),
                selectedSlot: selectedSlot,
                purpose: formData.purpose,
                seats: seatCount
            };

            const result = await createNewBooking(bookingData);
            const bookingId = result?.data?._id
                ? result.data._id.slice(-8).toUpperCase()
                : 'N/A';
            setShowModal(false);
            router.push(`/success?id=${bookingId}`);
        } catch (err) {
            alert(err.message || 'Booking failed. Please try again.');
        } finally {
            setIsBooking(false);
        }
    };

    // Calendar helper
    const { days, monthName, currentYear, currentMonth } = useMemo(() => {
        const year = selectedDate.getFullYear();
        const month = selectedDate.getMonth();
        const numDays = new Date(year, month + 1, 0).getDate();
        const firstDay = new Date(year, month, 1).getDay();

        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];

        const daysArr = [];
        for (let i = 0; i < firstDay; i++) {
            daysArr.push(<div key={`empty-${i}`} className="calendar-day-empty"></div>);
        }

        const today = new Date();
        const isThisMonth = month === today.getMonth() && year === today.getFullYear();
        const todayDate = today.getDate();

        for (let i = 1; i <= numDays; i++) {
            const isToday = isThisMonth && i === todayDate;
            const isSelected = i === selectedDate.getDate();

            daysArr.push(
                <div
                    key={i}
                    className={`calendar-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''}`}
                    onClick={() => {
                        setSelectedDate(new Date(year, month, i, 12, 0, 0));
                        setSelectedSlot(null);
                        setSeatCount(1);
                    }}
                >
                    {i}
                </div>
            );
        }

        return { days: daysArr, monthName: monthNames[month], currentYear: year, currentMonth: month };
    }, [selectedDate]);

    const handlePrevMonth = () => {
        const targetYear = currentMonth === 0 ? currentYear - 1 : currentYear;
        const targetMonth = currentMonth === 0 ? 11 : currentMonth - 1;
        setSelectedDate(new Date(targetYear, targetMonth, 1, 12, 0, 0));
    };

    const handleNextMonth = () => {
        const targetYear = currentMonth === 11 ? currentYear + 1 : currentYear;
        const targetMonth = currentMonth === 11 ? 0 : currentMonth + 1;
        setSelectedDate(new Date(targetYear, targetMonth, 1, 12, 0, 0));
    };

    const incrementSeats = () => {
        if (selectedSlotData && seatCount < selectedSlotData.seatsRemaining) {
            setSeatCount(prev => prev + 1);
        }
    };

    const decrementSeats = () => {
        if (seatCount > 1) {
            setSeatCount(prev => prev - 1);
        }
    };

    return (
        <div className="booking-container render-animation">
            <div className="container">
                <div className="booking-header">
                    <Link href="/" className="back-link">
                        <FaChevronLeft /> Back to Specialists
                    </Link>
                </div>

                <div className="provider-info-card">
                    <div className="provider-main">
                        <div className="provider-portrait">
                            <Image
                                src={specialist.profilePic || "/avatar.webp"}
                                alt={`Specialist ${specialist.name}`}
                                width={400}
                                height={450}
                                priority
                            />
                        </div>
                        <div className="provider-details">
                            <div className="provider-tag">{specialist.specialization || 'Specialist'}</div>
                            <h1>{specialist.name}</h1>
                            <div className="provider-description">
                                <h3>About Specialist</h3>
                                <p>{specialist.bio || 'Highly skilled professional dedicated to providing the best service to clients.'}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="schedule-title">
                    <h2>Select Appointment Schedule</h2>
                </div>

                <div className="booking-grid">
                    <div className="booking-card calendar-section">
                        <div className="calendar-header">
                            <h2>{monthName} {currentYear}</h2>
                            <div className="calendar-nav">
                                <button onClick={handlePrevMonth}><FaChevronLeft /></button>
                                <button onClick={handleNextMonth}><FaChevronRight /></button>
                            </div>
                        </div>
                        <div className="calendar-weekdays">
                            <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
                        </div>
                        <div className="calendar-grid">
                            {days}
                        </div>
                    </div>

                    <div className="booking-card slots-section">
                        <div className="slots-header">
                            <h3><FiClock /> Available Slots</h3>
                            <p>{selectedDate.toDateString()}</p>
                        </div>
                        <div className="slots-grid">
                            {availabilityError ? (
                                <p className="error-text">{availabilityError}</p>
                            ) : isSlotsLoading ? (
                                <p className="loading-text">Checking available slots...</p>
                            ) : slots && slots.length > 0 ? (
                                slots.map((slot, index) => (
                                    <button
                                        key={index}
                                        className={`slot-item ${selectedSlot === slot.time ? 'active' : ''} ${slot.seatsRemaining <= 0 ? 'fully-booked' : ''}`}
                                        onClick={() => {
                                            if (slot.seatsRemaining > 0) {
                                                setSelectedSlot(slot.time);
                                                setSeatCount(1);
                                            }
                                        }}
                                        disabled={slot.seatsRemaining <= 0}
                                    >
                                        <span className="slot-time">{slot.time}</span>
                                        <span className={`slot-status ${slot.seatsRemaining < 3 ? 'low' : 'ok'}`}>
                                            {slot.seatsRemaining <= 0 ? 'Full' : `${slot.seatsRemaining} Left`}
                                        </span>
                                    </button>
                                ))
                            ) : (
                                <p className="no-slots-msg">No slots available for this date.</p>
                            )}
                        </div>

                        <div className="booking-summary">
                            {selectedSlot ? (
                                <div className="summary-content">
                                    <div className="summary-details">
                                        <FaCheckCircle className="success-icon" />
                                        <div>
                                            <p className="summary-date">{format(selectedDate, 'MMMM d, yyyy')}</p>
                                            <p className="summary-time">at {selectedSlot}</p>
                                        </div>
                                    </div>
                                    <button className="confirm-btn" onClick={() => setShowModal(true)}>Confirm Booking</button>
                                </div>
                            ) : (
                                <p className="selection-hint">Please select a time slot to continue</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="wide-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Complete Your Booking</h2>
                            <button className="close-modal" onClick={() => setShowModal(false)}>
                                <FiX size={22} />
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="booking-summary-grid">
                                <div className="summary-item">
                                    <label>Specialist</label>
                                    <p>{specialist.name}</p>
                                </div>
                                <div className="summary-item">
                                    <label>Date</label>
                                    <p>{selectedDate.toDateString()}</p>
                                </div>
                                <div className="summary-item">
                                    <label>Time</label>
                                    <p>{selectedSlot}</p>
                                </div>
                                <div className="summary-item">
                                    <label>Total Price</label>
                                    <p className="fees-amount">₹{(fees || 0) * seatCount}.00</p>
                                </div>
                            </div>

                            <div className="quantity-selector-container">
                                <span className="quantity-label">Number of Seats</span>
                                <div className="quantity-controls">
                                    <button
                                        type="button"
                                        className="qty-btn"
                                        onClick={decrementSeats}
                                        disabled={seatCount <= 1}
                                    >
                                        <FiMinus size={14} />
                                    </button>
                                    <span className="qty-value">{seatCount}</span>
                                    <button
                                        type="button"
                                        className="qty-btn"
                                        onClick={incrementSeats}
                                        disabled={selectedSlotData && seatCount >= selectedSlotData.seatsRemaining}
                                    >
                                        <FiPlus size={14} />
                                    </button>
                                </div>
                                {selectedSlotData && (
                                    <p className="max-seats-hint">Max {selectedSlotData.seatsRemaining} seats available</p>
                                )}
                            </div>

                            <form className="booking-form" onSubmit={handleFormSubmit}>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label>Your Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="john@example.com"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="form-group form-group-full">
                                    <label>Purpose of Appointment</label>
                                    <textarea
                                        placeholder="Describe your purpose briefly..."
                                        required
                                        rows={3}
                                        value={formData.purpose}
                                        onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                                    ></textarea>
                                </div>
                                <button type="submit" disabled={isBooking} className="submit-booking-btn">
                                    {isBooking ? 'Processing...' : `Confirm Booking for ${seatCount} ${seatCount > 1 ? 'Seats' : 'Seat'}`}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
