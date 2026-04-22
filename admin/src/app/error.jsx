'use client';

import { useEffect } from 'react';
import { FaExclamationCircle } from 'react-icons/fa';

export default function Error({ error, reset }) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="error-container">
            <div className="error-content">
                <FaExclamationCircle className="error-icon" />
                <h1>Dashboard Error</h1>
                <p>An unexpected error occurred while loading your dashboard data.</p>
                <div className="actions">
                    <button onClick={() => reset()}>Retry Loading</button>
                    <button className="btn-secondary" onClick={() => window.location.href = '/dashboard'}>Return to Overview</button>
                </div>
            </div>
        </div>
    );
}
