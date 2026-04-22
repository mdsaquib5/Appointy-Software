'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '@/store/useAuthStore';
import { fetchUserBookings } from '@/api/bookingApi';
import { useRouter } from 'next/navigation';
import {
    FiArrowLeft,
    FiCalendar,
    FiClock,
    FiVideo,
    FiUser,
    FiCheckCircle,
} from 'react-icons/fi';

const AppointmentsPage = () => {
    const { isAuthenticated } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated) router.replace('/login');
    }, [isAuthenticated, router]);

    const { data: bookings = [], isLoading, error } = useQuery({
        queryKey: ['userBookings'],
        queryFn: fetchUserBookings,
        enabled: isAuthenticated,
    });

    if (!isAuthenticated) return null;

    if (isLoading) return (
        <div className="booking-container">
            <div className="container">
                <div className="booking-header">
                    <h1>My Appointments</h1>
                </div>
                <div className="apt-list">
                    {[1, 2, 3].map(n => (
                        <div key={n} className="apt-card apt-skeleton" />
                    ))}
                </div>
            </div>
        </div>
    );

    if (error) return (
        <div className="booking-container">
            <div className="container">
                <div className="error-boundary-container">
                    <h3 className="error-heading">Failed to load appointments</h3>
                    <p className="error-message">{error.message}</p>
                </div>
            </div>
        </div>
    );

    return (
        <div className="booking-container render-animation">
            <div className="container">
                <div className="booking-header">
                    <Link href="/" className="back-link">
                        <FiArrowLeft /> Back to Home
                    </Link>
                    <h1>My Appointments</h1>
                    <p>Track and manage all your scheduled appointments.</p>
                </div>

                {bookings.length > 0 ? (
                    <div className="apt-list">
                        {bookings.map((booking) => (
                            <div key={booking._id} className="apt-card">
                                {/* Left: Provider info */}
                                <div className="apt-provider">
                                    <div className="apt-icon-wrap">
                                        <FiCalendar size={20} />
                                    </div>
                                    <div className="apt-text">
                                        <p className="apt-title">
                                            Appointment with {booking.admin?.name || 'Specialist'}
                                        </p>
                                        <p className="apt-sub">
                                            {booking.admin?.specialization || 'Professional'}
                                        </p>
                                        <p className="apt-date">
                                            {format(new Date(booking.selectedDate), 'EEEE, MMMM do yyyy')}
                                        </p>
                                    </div>
                                </div>

                                {/* Middle: Time + Status */}
                                <div className="apt-meta">
                                    <div className="apt-time-row">
                                        <FiClock size={14} />
                                        <span>{booking.selectedSlot}</span>
                                    </div>
                                    <div className="apt-seats-row">
                                        <FiUser size={14} />
                                        <span>{booking.seats || 1} {booking.seats > 1 ? 'Seats' : 'Seat'}</span>
                                    </div>
                                    <span className={`apt-status-badge apt-status-${booking.status?.toLowerCase()}`}>
                                        <FiCheckCircle size={11} />
                                        {booking.status || 'Confirmed'}
                                    </span>
                                </div>

                                {/* Right: Action */}
                                <div className="apt-actions">
                                    {booking.meetingLink ? (
                                        <a
                                            href={booking.meetingLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="apt-join-btn"
                                        >
                                            <FiVideo size={15} />
                                            Join Meeting
                                        </a>
                                    ) : (
                                        <span className="apt-no-link">No meeting link yet</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="booking-card">
                        <div className="empty-state">
                            <FiCalendar className="empty-icon" size={48} />
                            <h2>No Appointments Found</h2>
                            <p>You haven&apos;t booked any appointments yet. Start exploring our specialists!</p>
                            <Link href="/" className="book-btn-full apt-explore-btn">
                                Explore Specialists
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AppointmentsPage;
