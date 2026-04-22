'use client';

import Link from 'next/link';

export default function GlobalError({ error, reset }) {
    return (
        <div className="fullpage-status-container">
            <div className="status-card">
                <div className="status-emoji">⚠️</div>
                <h1 className="status-title">Something went wrong</h1>
                <p className="status-desc">
                    {error?.message || 'An unexpected error occurred. Please try again.'}
                </p>
                <div className="status-actions">
                    <button onClick={reset} className="book-btn-full">
                        Try Again
                    </button>
                    <Link href="/" className="book-btn-outline">
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
}
