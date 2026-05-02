import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Utensils, Calendar, Star, LineChart, Receipt, CreditCard, AlertTriangle, Settings, LogOut, User } from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: Home },
  { path: '/profile', label: 'My Profile', icon: User },
  { path: '/menu', label: 'Today\'s Menu', icon: Utensils },
  { path: '/attendance', label: 'Attendance', icon: Calendar },
  { path: '/rate', label: 'Rate Meals', icon: Star },
  { path: '/ratings', label: 'My Ratings', icon: LineChart },
  { path: '/bill', label: 'Mess Bill', icon: Receipt },
  { path: '/payment', label: 'Payment', icon: CreditCard },
  { path: '/complaints', label: 'Complaints', icon: AlertTriangle },
  { path: '/settings', label: 'Settings', icon: Settings },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside 
      className="desktop-only flex-col glass-panel" 
      style={{ 
        width: 'var(--sidebar-width)', 
        height: '100vh', 
        position: 'fixed', 
        top: 0, 
        left: 0, 
        padding: 'var(--spacing-lg) 0',
        zIndex: 50,
        overflowY: 'auto'
      }}
    >
      <div className="px-lg" style={{ padding: '0 var(--spacing-lg)', marginBottom: 'var(--spacing-xl)' }}>
        <h1 className="hero-text text-lime" style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-md)' }}>MESSLESS</h1>
        
        <div className="flex items-center gap-md">
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--hot-pink), var(--orange))', overflow: 'hidden' }}>
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=transparent" alt="User" style={{ width: '100%', height: '100%' }} />
          </div>
          <div>
            <h4 style={{ margin: 0 }}>Vansh Sharma</h4>
            <p className="text-secondary" style={{ fontSize: '0.875rem', margin: 0 }}>Roll No: 2026 CS</p>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '0 var(--spacing-md)' }}>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <li key={item.path} style={{ marginBottom: 'var(--spacing-xs)' }}>
                <Link 
                  to={item.path} 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-md)',
                    padding: 'var(--spacing-sm) var(--spacing-md)',
                    borderRadius: 'var(--radius-sm)',
                    textDecoration: 'none',
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    background: isActive ? 'rgba(200, 241, 53, 0.1)' : 'transparent',
                    borderLeft: isActive ? '3px solid var(--lime)' : '3px solid transparent',
                    transition: 'all 0.2s',
                    fontWeight: isActive ? 600 : 400
                  }}
                  onMouseOver={(e) => {
                    if(!isActive) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                      e.currentTarget.style.color = 'var(--text-primary)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if(!isActive) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }
                  }}
                >
                  <Icon size={20} color={isActive ? 'var(--lime)' : 'currentColor'} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div style={{ padding: 'var(--spacing-lg) var(--spacing-md) 0' }}>
        <div className="glass-card" style={{ padding: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
          <p className="text-secondary" style={{ fontSize: '0.75rem', marginBottom: 'var(--spacing-xs)' }}>Current Balance</p>
          <h3 className="text-pink">₹2,450</h3>
        </div>
        <button 
          className="flex items-center gap-md w-full"
          style={{
            padding: 'var(--spacing-sm) var(--spacing-md)',
            background: 'transparent',
            border: 'none',
            color: 'var(--red)',
            cursor: 'pointer',
            fontFamily: 'var(--font-heading)',
            fontWeight: 600
          }}
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
