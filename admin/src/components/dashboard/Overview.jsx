'use client';
import { format } from 'date-fns';
import Image from "next/image";
import {
    FiBriefcase,
    FiClock,
    FiUsers,
    FiVideo
} from 'react-icons/fi';

import { useState, useEffect } from 'react';
import { getAdminStats } from '@/api/booking.js';

const Overview = () => {
    const [analytics, setAnalytics] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await getAdminStats();
                if (response.success) {
                    setAnalytics(response.data);
                }
            } catch (err) {
                console.error("Failed to fetch dashboard stats:", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (isLoading || !analytics) {
        return <div className="p-10 text-center opacity-50 animate-pulse">Loading Overview...</div>;
    }

    const stats = [
        { label: 'Total Bookings', value: analytics.totalBookings, icon: <FiBriefcase /> },
        { label: 'Total Clients', value: analytics.totalClients, icon: <FiUsers /> },
        { label: 'Platform Users', value: analytics.totalPlatformUsers, icon: <FiClock /> },
        { label: 'Status', value: 'Active', icon: <FiVideo /> },
    ];

    const recentMeetings = analytics.recentBookings;
    const upcoming = recentMeetings.find(m => new Date(m.selectedDate) >= new Date()) || recentMeetings[0];

    return (
        <div className="overview-container">
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div className="stat-card" key={index}>
                        <div className="stat-info">
                            <div className="stat-label">{stat.label}</div>
                            <div className="stat-value">{stat.value}</div>
                        </div>
                        <div className="stat-icon">{stat.icon}</div>
                    </div>
                ))}
            </div>
            
            {upcoming && (
                <div className="upcoming-card">
                    <div className="upcoming-header">Upcoming Appointment</div>
                    <div className="upcoming-body">
                        <div className="patient-info">
                            <div className="patient-avatar">
                                <Image src="/avatar.webp" alt="Avatar" width={60} height={60} />
                            </div>
                            <div className="patient-detail">
                                <div className="patient-id">#{upcoming._id.slice(-6).toUpperCase()}</div>
                                <div className="patient-name">{upcoming.userName}</div>
                            </div>
                        </div>
                        <div className="visit-info">
                            <div className="visit-time">{format(new Date(upcoming.selectedDate), 'p')}</div>
                        </div>
                    </div>
                    <div className="upcoming-actions">
                        <div className="video-label">
                            <FiVideo /> Video Appointment
                        </div>
                        <div className="action-btns">
                            {upcoming.meetingLink ? (
                                <a 
                                    href={upcoming.meetingLink} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="btn-join-meeting-dashboard"
                                >
                                    Join Meeting
                                </a>
                            ) : (
                                <button className="btn-secondary disabled" disabled>Join Meeting</button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <div className="recent-section">
                <h3 className="section-title">Recent Meetings</h3>
                <div className="meeting-list">
                    {recentMeetings.map((meeting) => (
                        <div className="meeting-item" key={meeting._id}>
                            <div className="meeting-user">
                                <div className="user-init">
                                    {meeting.userName?.charAt(0) || '?'}
                                </div>
                                <div className="user-info">
                                    <div className="user-name">{meeting.userName}</div>
                                    <div className="user-role">#{meeting._id.slice(-6).toUpperCase()}</div>
                                </div>
                            </div>
                            <div className="meeting-right">
                                <div className="meeting-time-text">
                                    {format(new Date(meeting.selectedDate), 'MMM d, p')}
                                </div>
                                <div className={`meeting-status ${meeting.status === 'completed' ? 'status-completed' : 'status-upcoming'}`}>
                                    {meeting.status}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Overview;
