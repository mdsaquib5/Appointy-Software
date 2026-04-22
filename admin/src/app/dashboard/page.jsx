'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import Header from '@/components/dashboard/Header.jsx';
import Sidebar from '@/components/dashboard/Sidebar.jsx';

const Overview = dynamic(() => import('@/components/dashboard/Overview.jsx'), {
  loading: () => <div className="p-10 text-center opacity-50 animate-pulse">Loading Overview...</div>
});
const Appointment = dynamic(() => import('@/components/dashboard/Appointment.jsx'), {
  loading: () => <div className="p-10 text-center opacity-50 animate-pulse">Loading Appointments...</div>
});
const Availability = dynamic(() => import('@/components/dashboard/Availability.jsx'), {
  loading: () => <div className="p-10 text-center opacity-50 animate-pulse">Loading Availability...</div>
});
const Settings = dynamic(() => import('@/components/dashboard/Settings.jsx'), {
  loading: () => <div className="p-10 text-center opacity-50 animate-pulse">Loading Settings...</div>
});

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />;
      case 'appointments':
        return <Appointment />;
      case 'availability':
        return <Availability />;
      case 'settings':
        return <Settings />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-wrapper">
        <Header />
        <main className="dashboard-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
