'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getUserRole, isAuthenticated } from './utils/auth';
import styles from './dashboard.module.css';

export default function DashboardPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check authentication and redirect based on role
        const checkAuthAndRedirect = () => {
            const authenticated = isAuthenticated();
            const role = getUserRole();

            if (!authenticated) {
                router.replace('/login?redirect=%2Fdashboard');
                return;
            }

            // Redirect to appropriate dashboard based on role
            switch (role) {
                case 'admin':
                    router.replace('/dashboard/admin');
                    break;
                case 'instructor':
                    router.replace('/dashboard/instractor-dashboard');
                    break;
                case 'user':
                case 'student':
                        router.replace('/dashboard/overview');
                    break;
                default:
                    // If role is not recognized, redirect to login
                    router.replace('/login?redirect=%2Fdashboard');
            }
        };

        checkAuthAndRedirect();
    }, [router]);

    return (
        <div className={styles.dashboardContainer}>
            <div className={`${styles.flexCenter}`} style={{ minHeight: '100vh' }}>
                <div className={styles.card} style={{ textAlign: 'center', minWidth: '300px' }}>
                    <div className={styles.loading} style={{ margin: '0 auto' }}></div>
                    <p className={`${styles.textSecondary} ${styles.mt2}`}>
                        Loading dashboard...
                    </p>
                </div>
            </div>
        </div>
    );
}
