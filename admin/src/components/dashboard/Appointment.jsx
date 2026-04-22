'use client';
import { useState, useEffect, useMemo } from 'react';
import Image from "next/image";
import { format } from 'date-fns';
import { FiSearch, FiMail, FiClock } from 'react-icons/fi';
import { getAdminBookings } from '@/api/booking.js';

const TABS = ['All Bookings', 'Upcoming', 'History'];

const Appointment = () => {
    const [activeTab, setActiveTab] = useState('All Bookings');
    const [search, setSearch] = useState('');
    const [appointments, setAppointments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                setIsLoading(true);
                const response = await getAdminBookings();
                if (response.success) setAppointments(response.data);
            } catch (err) {
                setError('Failed to load appointments');
            } finally {
                setIsLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const now = new Date();

    const filteredApts = useMemo(() => {
        return appointments
            .filter(apt => {
                const aptDate = new Date(apt.selectedDate);
                if (activeTab === 'Upcoming') return aptDate >= now;
                if (activeTab === 'History') return aptDate < now;
                return true;
            })
            .filter(apt =>
                (apt.userName || '').toLowerCase().includes(search.toLowerCase()) ||
                (apt.userEmail || '').toLowerCase().includes(search.toLowerCase())
            );
    }, [appointments, activeTab, search]);

    if (isLoading) return <div className="p-10 text-center opacity-50 animate-pulse">Loading Appointments...</div>;
    if (error) return <div className="p-10 text-center" style={{ color: 'red' }}>{error}</div>;

    return (
        <div className="appointment-container render-animation">
            <div className="filters-row">
                <div className="tabs-list">
                    {TABS.map((tab) => (
                        <div
                            key={tab}
                            className={`tab-item ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                            style={{ cursor: 'pointer' }}
                        >
                            {tab}
                            {tab === 'All Bookings' && (
                                <span className="tab-count">{appointments.length}</span>
                            )}
                        </div>
                    ))}
                </div>
                <div className="search-bar">
                    <FiSearch />
                    <input
                        type="text"
                        placeholder="Search patient name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="appointment-list">
                {filteredApts.map((apt) => (
                    <div className="appointment-card" key={apt._id}>
                        <div className="card-patient">
                            <div className="avatar-container">
                                <Image
                                    src={apt.user?.profilePic || "/avatar.webp"}
                                    alt={apt.userName}
                                    width={50}
                                    height={50}
                                    className="patient-img"
                                />
                                <div className={`status-dot ${apt.status}`} />
                            </div>
                            <div className="patient-meta">
                                <div className="apt-id">#{apt._id.slice(-6).toUpperCase()}</div>
                                <div className="apt-name">{apt.userName}</div>
                                <div className="apt-email"><FiMail /> {apt.userEmail}</div>
                            </div>
                        </div>

                        <div className="card-schedule">
                            <div className="schedule-info">
                                <FiClock />
                                <div>
                                    <div className="schedule-date">{format(new Date(apt.selectedDate), 'MMM d, yyyy')}</div>
                                    <div className="schedule-time">{apt.selectedSlot}</div>
                                </div>
                            </div>
                            <div className="seats-badge">
                                <span>{apt.seats || 1}</span> Seats
                            </div>
                        </div>

                        <div className="card-purpose">
                            <label>Purpose</label>
                            <p>{apt.purpose || 'General Consultation'}</p>
                        </div>

                        <div className="card-actions">
                            <div className={`status-badge-premium ${apt.status}`}>
                                {apt.status}
                            </div>
                            {apt.meetingLink && (
                                <a
                                    href={apt.meetingLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-join-meeting"
                                >
                                    Join Meeting
                                </a>
                            )}
                            <div className="price-info">₹{apt.totalAmount || 0}</div>
                        </div>
                    </div>
                ))}

                {filteredApts.length === 0 && (
                    <div className="no-data empty-state">
                        <div className="empty-icon">📅</div>
                        <h3>No bookings found</h3>
                        <p>
                            {activeTab === 'Upcoming'
                                ? 'No upcoming appointments scheduled.'
                                : activeTab === 'History'
                                    ? 'No past appointments found.'
                                    : 'When you have appointments, they will appear here.'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Appointment;
