import Link from 'next/link';

export default function NotFound() {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100vh',
            textAlign: 'center',
            gap: '16px'
        }}>
            <div style={{ fontSize: '72px' }}>🔍</div>
            <h1 style={{ fontSize: '28px', fontWeight: 700 }}>Page Not Found</h1>
            <p style={{ opacity: 0.5 }}>This page doesn&apos;t exist in the dashboard.</p>
            <Link
                href="/dashboard"
                style={{
                    padding: '10px 24px',
                    background: '#2563eb',
                    color: '#fff',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontWeight: 600
                }}
            >
                Back to Dashboard
            </Link>
        </div>
    );
}
