'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FaCheckCircle, FaHome, FaCalendarAlt, FaArrowRight } from 'react-icons/fa';

function SuccessContent() {
    const searchParams = useSearchParams();
    const confirmationId = searchParams.get('id') || 'N/A';

    return (
        <div className="success-container">
            <div className="container">
                <div className="success-card">
                    <div className="success-icon-wrapper">
                        <FaCheckCircle />
                    </div>

                    <h1>Booking Confirmed!</h1>
                    <p className="success-lead">
                        Your appointment has been successfully scheduled. We&apos;ve sent a confirmation email with all the details and a calendar invite.
                    </p>

                    <div className="success-details-box">
                        <div className="detail-item">
                            <span>Status</span>
                            <span className="status-badge">Confirmed</span>
                        </div>
                        <div className="detail-item">
                            <span>Confirmation ID</span>
                            <span className="id-value">#{confirmationId}</span>
                        </div>
                    </div>

                    <div className="success-actions">
                        <Link href="/" className="btn-secondary">
                            <FaHome /> Go to Home
                        </Link>
                        <Link href="/appointments" className="btn-primary">
                            <FaCalendarAlt /> My Appointments <FaArrowRight className="arrow-icon" />
                        </Link>
                    </div>

                    <div className="success-footer">
                        <p>Need to reschedule? You can manage your bookings in the <Link href="/appointments">Appointments</Link> section.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

const Success = () => {
    return (
        <Suspense fallback={<div className="success-container"><div className="container"><div className="success-card">Loading...</div></div></div>}>
            <SuccessContent />
        </Suspense>
    );
};

export default Success;