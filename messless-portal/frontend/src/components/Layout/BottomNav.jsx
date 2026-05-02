import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Utensils, Calendar, Star, User } from 'lucide-react';

const BottomNav = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/dashboard', label: 'Home', icon: Home },
    { path: '/menu', label: 'Menu', icon: Utensils },
    { path: '/attendance', label: 'Scan', icon: Calendar },
    { path: '/rate', label: 'Rate', icon: Star },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <div 
      className="mobile-only glass-panel"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        height: 'var(--bottom-nav-height)',
        zIndex: 50,
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderLeft: 'none',
        borderRight: 'none',
        borderBottom: 'none',
        borderRadius: 0,
        paddingBottom: 'env(safe-area-inset-bottom)' // For iOS
      }}
    >
      {navItems.map(item => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;
        
        return (
          <Link 
            key={item.path}
            to={item.path}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              color: isActive ? 'var(--lime)' : 'var(--text-secondary)',
              textDecoration: 'none',
              flex: 1,
              height: '100%',
              position: 'relative'
            }}
          >
            {isActive && (
              <div style={{ position: 'absolute', top: 0, width: '40%', height: '3px', background: 'var(--lime)', borderBottomLeftRadius: '3px', borderBottomRightRadius: '3px' }}></div>
            )}
            <Icon size={20} />
            <span style={{ fontSize: '0.65rem', fontWeight: isActive ? 600 : 400 }}>{item.label}</span>
          </Link>
        )
      })}
    </div>
  );
};

export default BottomNav;
