'use client';
import { useEffect, useState } from "react";
import Image from "next/image";
import { getAdminProfile } from "@/api/auth";

const Header = () => {
    const [admin, setAdmin] = useState(null);

    useEffect(() => {
        getAdminProfile()
            .then(r => { if (r.success) setAdmin(r.user); })
            .catch(() => {});
    }, []);

    return (
        <div className="header">
            <div className="profile">
                <div className="avatar">
                    <Image
                        src={admin?.profilePic || "/avatar.webp"}
                        alt={admin?.name || "Admin"}
                        width={50}
                        height={50}
                        priority
                    />
                </div>
                <div className="name">
                    {admin ? admin.name : 'Admin'}
                </div>
            </div>
        </div>
    );
};

export default Header;
