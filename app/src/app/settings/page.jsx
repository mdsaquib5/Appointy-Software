'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { FiEdit2, FiArrowLeft, FiUser, FiMail, FiPhone } from 'react-icons/fi';
import Link from 'next/link';
import { getUserProfile, updateUserProfile } from '@/api/userAuth';
import { toast } from 'sonner';

export default function Settings() {
    const [loading, setLoading] = useState(true);
    const [isPending, setIsPending] = useState(false);
    const [user, setUser] = useState(null);
    const [avatarFile, setAvatarFile] = useState(null);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        number: '',
        profilePic: ''
    });

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await getUserProfile();
                if (response.success) {
                    setUser(response.user);
                    setFormData({
                        name: response.user.name || '',
                        email: response.user.email || '',
                        number: response.user.number || response.user.mobile || '',
                        profilePic: response.user.profilePic || ''
                    });
                }
            } catch (error) {
                toast.error("Failed to load profile");
            } finally {
                setLoading(false);
            }
        };
        fetchUser();
    }, []);

    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setAvatarFile(file);

        // Preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData(prev => ({ ...prev, profilePic: reader.result }));
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsPending(true);
        try {
            const data = new FormData();
            data.append('name', formData.name);
            data.append('number', formData.number);
            if (avatarFile) {
                data.append('profilePic', avatarFile);
            }

            const response = await updateUserProfile(data);
            if (response.success) {
                toast.success("Profile updated successfully!");
                setUser(response.user);
                setAvatarFile(null);
            }
        } catch (error) {
            toast.error(error.message || "Failed to update profile");
        } finally {
            setIsPending(false);
        }
    };



    if (loading) return <div className="loading-message">Loading your profile...</div>;

    if (!user) {
        return (
            <div className="booking-container render-animation">
                <div className="container text-center py-20">
                    <h2 className="text-xl font-bold mb-4">Please login to view settings</h2>
                    <Link href="/login" className="confirm-btn inline-block">Go to Login</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="booking-container render-animation">
            <div className="container">
                <div className="booking-header">
                    <Link href="/" className="back-link">
                        <FiArrowLeft /> Back to Home
                    </Link>
                    <h1>Profile Settings</h1>
                    <p>Manage your personal information and preferences.</p>
                </div>

                <div className="settings-grid">
                    <div className="booking-card settings-profile-card">
                        <div className="avatar-wrapper">
                            <label className="avatar-label">
                                <div className="avatar-circle">
                                    <Image
                                        src={formData.profilePic || "/avatar.webp"}
                                        alt="Profile"
                                        width={150}
                                        height={150}
                                        priority
                                        className="profile-avatar"
                                    />
                                    <div className="avatar-edit-overlay">
                                        <div className="edit-icon-content">
                                            <FiEdit2 size={24} />
                                            <span>Update Photo</span>
                                        </div>
                                    </div>
                                </div>
                                <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                            </label>
                        </div>
                        <h2 className="user-name-display">{user.name}</h2>
                        <p className="user-role-badge">{user.role}</p>
                    </div>

                    <div className="booking-card settings-form-card">
                        <form className="booking-form" onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label className="form-label-icon">
                                        <FiUser size={14} /> Full Name
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label-icon">
                                        <FiMail size={14} /> Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        readOnly
                                        className="read-only-input"
                                    />
                                </div>
                                <div className="form-group settings-full-col">
                                    <label className="form-label-icon">
                                        <FiPhone size={14} /> Mobile Number
                                    </label>
                                    <input
                                        type="text"
                                        name="number"
                                        value={formData.number}
                                        onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                                        placeholder="+91 xxxxx xxxxx"
                                    />
                                </div>
                            </div>

                            <div className="settings-submit-row">
                                <button type="submit" disabled={isPending} className="confirm-btn">
                                    {isPending ? 'Saving Changes...' : 'Update Profile Information'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
