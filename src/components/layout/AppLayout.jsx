/**
 * AppLayout.jsx — Root layout wrapper with auth guard.
 */
import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './TopBar';
import { useStore } from '../../context/StoreContext';

const AppLayout = () => {
  const { currentUser } = useStore();

  // Redirect to login if not authenticated
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Sidebar />
      <div style={{ marginLeft: '256px' }} className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        <Topbar />
        <main className="flex-1 page-enter">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
