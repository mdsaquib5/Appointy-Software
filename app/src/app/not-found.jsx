import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="fullpage-status-container">
            <div className="status-card">
                <div className="status-emoji">🔍</div>
                <h1 className="status-title">Page Not Found</h1>
                <p className="status-desc">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved.
                </p>
                <Link href="/" className="book-btn-full status-action-btn">
                    Back to Home
                </Link>
            </div>
        </div>
    );
}
