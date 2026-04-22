'use client';
import Link from "next/link";
import Image from "next/image";

import { useProviders } from "@/hooks/useProviders";

const Providers = () => {
    const { providers: specialists, isLoading, error } = useProviders();

    if (isLoading) return (
        <section className="providers-section">
            <div className="container">
                <div className="providers-grid">
                    {[1, 2, 3].map((n) => (
                        <div key={n} className="doctor-card animate-pulse">
                            <div className="skeleton-box skeleton-img"></div>
                            <div className="skeleton-info">
                                <div className="skeleton-box skeleton-title"></div>
                                <div className="skeleton-box skeleton-subtitle"></div>
                                <div className="skeleton-box skeleton-text"></div>
                                <div className="skeleton-box skeleton-text-short"></div>
                                <div className="skeleton-box skeleton-btn"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );

    if (error) return (
        <div className="error-boundary-container">
            <h3 className="error-heading">Communication Error</h3>
            <p className="error-message">Could not retrieve specialist data. Please check your connection.</p>
        </div>
    );

    return (
        <section className="providers-section render-animation">
            <div className="container">
                <div className="providers-grid">
                    {specialists?.map((specialist, index) => (
                        <div key={specialist._id} className="doctor-card">
                            <div className="doctor-image">
                                <Image
                                    src={specialist.profilePic || "/avatar.webp"}
                                    alt={`Portrait of ${specialist.name}`}
                                    width={300}
                                    height={350}
                                    className="doctor-img"
                                    priority={index < 3}
                                />
                            </div>

                            <div className="doctor-content">
                                <h3 className="doctor-name">{specialist.name}</h3>
                                <p className="specialty-text">{specialist.specialization || 'Professional Specialist'}</p>
                                <p className="doctor-bio-hint">{specialist.bio || 'Experienced specialist providing professional consultation services.'}</p>

                                <div className="card-footer">
                                    <Link href={`/booking/${specialist._id}`} className="book-btn-full" aria-label={`Book appointment with ${specialist.name}`}>
                                        View & Book
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                {(!specialists || specialists.length === 0) && <div className="empty-providers-msg">No active specialists are available for booking at the moment.</div>}
            </div>
        </section>
    );
};

export default Providers;
