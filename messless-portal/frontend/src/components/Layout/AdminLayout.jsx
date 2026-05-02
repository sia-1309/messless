import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import Navbar from './Navbar';

const AdminLayout = () => {
  return (
    <div className="flex" style={{ minHeight: '100vh', background: 'var(--darker)' }}>
      {/* Background Effect for Admin (Different vibe) */}
      <div style={{ position: 'fixed', top: '-10%', right: '-5%', width: '400px', height: '400px', background: 'var(--cyan)', opacity: 0.1, filter: 'blur(120px)', zIndex: 0, pointerEvents: 'none' }}></div>
      <div style={{ position: 'fixed', bottom: '-10%', left: '-5%', width: '300px', height: '300px', background: 'var(--hot-pink)', opacity: 0.05, filter: 'blur(120px)', zIndex: 0, pointerEvents: 'none' }}></div>
      
      <AdminSidebar />
      
      <main 
        style={{ 
          flex: 1, 
          marginLeft: 'var(--sidebar-width)', 
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          zIndex: 1
        }}
        className="main-content"
      >
        <Navbar />
        
        <div style={{ padding: 'var(--spacing-xl)', flex: 1 }}>
          <Outlet />
        </div>
      </main>

      <style>{`
        @media (max-width: 768px) {
          .main-content {
            marginLeft: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminLayout;
