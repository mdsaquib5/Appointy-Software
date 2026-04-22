'use client';
import {
  FiGrid,
  FiCalendar,
  FiSettings,
  FiClock
} from 'react-icons/fi';
import { CiLogout } from "react-icons/ci";
import { logoutAdmin } from '@/api/auth';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const router = useRouter();

  const menuItems = [
    { id: 'overview', name: 'Overview', icon: <FiGrid /> },
    { id: 'appointments', name: 'Appointments', icon: <FiCalendar /> },
    { id: 'availability', name: 'Availability', icon: <FiClock /> },
    { id: 'settings', name: 'Settings', icon: <FiSettings /> }
  ];

  const handleLogout = async () => {
    try {
      const response = await logoutAdmin();
      if (response.success) {
        toast.success("Logged out successfully");
        router.push('/');
      }
    } catch (error) {
      console.error("Logout error:", error);
      toast.error("Failed to logout");
    }
  };


  return (
    <div className="sidebar">
      <div className="sidebar-logo">Appointy.</div>

      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`menu-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            {item.icon}
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      <button className="logout-btn btn-hover" onClick={handleLogout}>
        <span>Logout</span>
        <CiLogout />
      </button>
    </div >
  );
};

export default Sidebar;
