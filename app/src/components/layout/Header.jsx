'use client';
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiCalendar, FiSettings, FiLogOut, FiChevronDown } from "react-icons/fi";
import { getUserProfile, logoutUser } from "@/api/userAuth";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";
import { useRouter, usePathname } from "next/navigation";

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [hasFetched, setHasFetched] = useState(false);

    const { user, isAuthenticated, setUser, clearAuth } = useAuthStore();
    const router = useRouter();
    const pathname = usePathname();

    // Fetch once on mount — Zustand persist handles subsequent renders
    useEffect(() => {
        if (hasFetched) return;
        setHasFetched(true);
        if (!isAuthenticated) {
            getUserProfile()
                .then(r => { if (r.success) setUser(r.user); })
                .catch(() => clearAuth());
        }
    }, []);

    // Close dropdown on route change
    useEffect(() => {
        setIsDropdownOpen(false);
    }, [pathname]);

    const handleLogout = useCallback(async () => {
        try {
            await logoutUser();
            clearAuth();
            toast.success("Logged out successfully");
            router.push('/login');
        } catch {
            toast.error("Logout failed");
        }
    }, [clearAuth, router]);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
            <div className="container header-inner">
                <Link href="/" className="logo-text">
                    Appoint<span>y</span>
                </Link>

                <nav className="nav-links">
                    {isAuthenticated ? (
                        <div className="dropdown-relative">
                            <button
                                className="profile"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                                <div className="avatar">
                                    <Image
                                        src={user?.profilePic || "/avatar.webp"}
                                        alt={user?.name || "User"}
                                        width={40}
                                        height={40}
                                        priority
                                    />
                                </div>
                                <div className="name">{user?.name}</div>
                                <FiChevronDown className={`chevron-dynamic ${isDropdownOpen ? 'chevron-rotated' : ''}`} />
                            </button>

                            {isDropdownOpen && (
                                <>
                                    <div className="dropdown-overlay" onClick={() => setIsDropdownOpen(false)} />
                                    <div className="user-dropdown-menu render-animation">
                                        <div className="dropdown-label">Account</div>
                                        <Link href="/appointments" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                                            <FiCalendar /> My Appointments
                                        </Link>
                                        <Link href="/settings" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                                            <FiSettings /> Profile Settings
                                        </Link>
                                        <div className="dropdown-divider" />
                                        <button
                                            onClick={() => { handleLogout(); setIsDropdownOpen(false); }}
                                            className="dropdown-item logout"
                                        >
                                            <FiLogOut /> Logout
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ) : (
                        pathname !== '/login' && (
                            <Link href="/login" className="book-btn-full">Login</Link>
                        )
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;