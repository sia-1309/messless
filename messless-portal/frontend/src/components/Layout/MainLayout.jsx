import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import BottomNav from './BottomNav';

const MainLayout = () => {
  return (
    <div className="flex" style={{ minHeight: '100vh', background: 'var(--dark)' }}>
      {/* Background Effect */}
      <div style={{ position: 'fixed', top: '-10%', right: '-5%', width: '400px', height: '400px', background: 'var(--purple)', opacity: 0.15, filter: 'blur(100px)', zIndex: 0, pointerEvents: 'none' }}></div>
      <div style={{ position: 'fixed', bottom: '-10%', left: '-5%', width: '300px', height: '300px', background: 'var(--cyan)', opacity: 0.1, filter: 'blur(100px)', zIndex: 0, pointerEvents: 'none' }}></div>
      
      <Sidebar />
      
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
        
        <div style={{ padding: 'var(--spacing-xl)', flex: 1, paddingBottom: 'calc(var(--spacing-xl) + var(--bottom-nav-height))' }}>
          <Outlet />
        </div>
      </main>

      <BottomNav />
      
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

export default MainLayout;
