'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FiEdit2 } from 'react-icons/fi';
import { getAdminProfile, updateAdminProfile } from '@/api/auth';
import { toast } from 'sonner';

const Settings = () => {
    const [loading, setLoading] = useState(true);
    const [isPending, setIsPending] = useState(false);
    const [user, setUser] = useState(null);
    const [avatarFile, setAvatarFile] = useState(null);

    const [profile, setProfile] = useState({
        name: '',
        email: '',
        number: '',
        specialization: '',
        bio: '',
        profilePic: ''
    });


    useEffect(() => {
        const fetchAdmin = async () => {
            try {
                const response = await getAdminProfile();
                if (response.success) {
                    setUser(response.user);
                    setProfile({
                        name: response.user.name || '',
                        email: response.user.email || '',
                        number: response.user.number || response.user.mobile || '',
                        specialization: response.user.specialization || '',
                        bio: response.user.bio || '',
                        profilePic: response.user.profilePic || ''
                    });
                }
            } catch (error) {
                toast.error("Failed to load profile");
            } finally {
                setLoading(false);
            }
        };
        fetchAdmin();
    }, []);

    const handleAvatarChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setAvatarFile(file);
        
        // Preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setProfile(prev => ({ ...prev, profilePic: reader.result }));
        };
        reader.readAsDataURL(file);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsPending(true);
        try {
            const data = new FormData();
            data.append('name', profile.name);
            data.append('number', profile.number);
            data.append('specialization', profile.specialization);
            data.append('bio', profile.bio);
            if (avatarFile) {
                data.append('profilePic', avatarFile);
            }

            const response = await updateAdminProfile(data);
            if (response.success) {
                toast.success("Settings updated successfully!");
                setUser(response.user);
                setAvatarFile(null); // Clear file after successful upload
            }
        } catch (error) {
            toast.error(error.message || "Failed to save settings");
        } finally {
            setIsPending(false);
        }
    };



    if (loading) return <div className="loading-message">Loading Settings...</div>;

    return (

        <div className="settings-container render-animation">
            <div className="settings-card">
                <div className="profile-upload-section">
                    <div className="avatar-wrapper">
                        <label className="avatar-label">
                            <div className="avatar-image-container">
                                <Image
                                    src={profile.profilePic || "/avatar.webp"}
                                    alt="Profile"
                                    width={120}
                                    height={120}
                                    priority
                                    className="profile-avatar"
                                />
                                <div className="avatar-overlay">
                                    <div className="overlay-content">
                                        <FiEdit2 size={18} />
                                        <span>Change</span>
                                    </div>
                                </div>
                            </div>
                            <input
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={handleAvatarChange}
                            />
                        </label>
                    </div>
                    <div className="profile-info-display">
                        <h2 className="profile-name">{profile.name}</h2>
                        <p className="profile-specialization">{profile.specialization || 'Professional Specialist'}</p>
                    </div>
                </div>

                <form className="profile-form" onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="name"
                                value={profile.name}
                                onChange={handleChange}
                                placeholder="Write your full name..."
                            />
                        </div>
                        <div className="form-group">
                            <label>Specialization</label>
                            <input
                                type="text"
                                name="specialization"
                                value={profile.specialization}
                                onChange={handleChange}
                                placeholder="E.g. Yoga Instructor, Therapist..."
                            />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={profile.email}
                                readOnly
                                className="readonly-input"
                            />
                        </div>
                        <div className="form-group">
                            <label>Mobile Number</label>
                            <input
                                type="text"
                                name="number"
                                value={profile.number}
                                onChange={handleChange}
                                placeholder="+1 (xxx) xxx-xxxx"
                            />
                        </div>
                    </div>


                    <div className="form-group-full">
                        <label>Professional Bio</label>
                        <textarea
                            name="bio"
                            value={profile.bio}
                            onChange={handleChange}
                            placeholder="Tell your clients more about your experience..."
                            rows={4}
                            className="form-textarea"
                        />
                    </div>

                    <button type="submit" disabled={isPending} className="update-profile-btn btn-hover">
                        Save Profile Changes
                    </button>
                </form>

                <div className="integrations-section">
                    <h3 className="section-title-dark">Integrations</h3>
                    <div className="integrations-card">
                        <div className="integration-info">
                            <div className="integration-icon-box">
                                <Image src="/google-cal.png" alt="Google Calendar" width={30} height={30} />
                            </div>
                            <div>
                                <p className="integration-name">Google Calendar</p>
                                <p className="integration-desc">Sync appointments and generate Google Meet links automatically.</p>
                            </div>
                        </div>
                        <button
                            className={`btn-connect ${false ? 'btn-connected' : ''}`}
                        >
                            {false ? '✓ Connected' : 'Connect Calendar'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
