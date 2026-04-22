'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAdminProfile } from '@/api/auth';

export default function DashboardLayout({ children }) {
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        getAdminProfile()
            .then(r => {
                if (!r.success) router.replace('/');
            })
            .catch(() => router.replace('/'))
            .finally(() => setIsChecking(false));
    }, [router]);

    if (isChecking) {
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100vh',
                fontSize: '16px',
                opacity: 0.5
            }}>
                Authenticating...
            </div>
        );
    }

    return children;
}
