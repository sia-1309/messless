import React from 'react';
import { Bell, Search, Menu as MenuIcon } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  // Create a page title based on path
  const path = location.pathname.split('/')[1] || 'dashboard';
  const pageTitle = path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ');

  return (
    <header 
      className="glass-panel"
      style={{
        height: 'var(--header-height)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 var(--spacing-xl)',
        borderLeft: 'none',
        borderRight: 'none',
        borderTop: 'none',
        borderRadius: 0
      }}
    >
      <div className="flex items-center gap-md">
        <button className="mobile-only" style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)' }}>
          <MenuIcon size={24} />
        </button>
        <h2 style={{ margin: 0 }}>{pageTitle}</h2>
      </div>

      <div className="flex items-center gap-lg">
        {/* Search */}
        <div className="desktop-only relative" style={{ display: 'flex', alignItems: 'center' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search..." 
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-full)',
              padding: '0.5rem 1rem 0.5rem 2.5rem',
              color: 'var(--text-primary)',
              outline: 'none',
              width: '250px'
            }}
          />
        </div>

        {/* Notifications */}
        <button style={{ position: 'relative', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)', cursor: 'pointer' }}>
          <Bell size={20} />
          <span style={{ position: 'absolute', top: '8px', right: '10px', width: '8px', height: '8px', background: 'var(--hot-pink)', borderRadius: '50%' }}></span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
