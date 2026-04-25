import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';

const AppLayout = () => {
  return (
    <div className="bg-background text-on-background min-h-screen font-body w-full">
      <Sidebar />
      <TopBar />
      <main className="pl-64 pt-16 min-h-screen">
        {/* Outlet renders the active nested route (Dashboard, Inventory, etc.) */}
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
