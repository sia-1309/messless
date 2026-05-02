import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TrendingUp, PieChart, Scale, Trash2, LogOut, Users } from 'lucide-react';

const navItems = [
  { path: '/admin/forecasting', label: 'Demand Forecast', icon: TrendingUp, color: 'var(--cyan)' },
  { path: '/admin/feedback', label: 'AI Feedback', icon: PieChart, color: 'var(--hot-pink)' },
  { path: '/admin/portions', label: 'Portion Control', icon: Scale, color: 'var(--lime)' },
  { path: '/admin/waste', label: 'Waste Tracking', icon: Trash2, color: 'var(--orange)' },
];

const AdminSidebar = () => {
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
        overflowY: 'auto',
        background: 'linear-gradient(180deg, rgba(10, 10, 15, 0.95), rgba(10, 10, 15, 0.98))',
        borderRight: '1px solid rgba(0, 245, 255, 0.2)'
      }}
    >
      <div className="px-lg" style={{ padding: '0 var(--spacing-lg)', marginBottom: 'var(--spacing-xl)' }}>
        <div className="flex items-center gap-xs mb-sm">
          <span className="badge badge-cyan" style={{ fontSize: '0.65rem' }}>ADMIN PANEL</span>
        </div>
        <h1 className="hero-text text-white" style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-md)', letterSpacing: '2px' }}>
          MESS<span className="text-cyan">LESS</span>
        </h1>
        
        <div className="flex items-center gap-md p-sm" style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--cyan), var(--purple))', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
             <span style={{ margin: 'auto' }}>A</span>
          </div>
          <div>
            <h4 style={{ margin: 0, fontSize: '0.875rem' }}>Chief Warden</h4>
            <p className="text-cyan" style={{ fontSize: '0.75rem', margin: 0 }}>Management</p>
          </div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '0 var(--spacing-md)' }}>
        <p className="text-xs text-muted text-uppercase font-bold mb-sm" style={{ paddingLeft: 'var(--spacing-md)' }}>AI & Analytics</p>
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
                    background: isActive ? `rgba(${item.color === 'var(--cyan)' ? '0, 245, 255' : item.color === 'var(--hot-pink)' ? '255, 60, 172' : item.color === 'var(--lime)' ? '200, 241, 53' : '255, 107, 53'}, 0.1)` : 'transparent',
                    borderLeft: isActive ? `3px solid ${item.color}` : '3px solid transparent',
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
                  <Icon size={20} color={isActive ? item.color : 'currentColor'} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        
        <p className="text-xs text-muted text-uppercase font-bold mb-sm mt-lg" style={{ paddingLeft: 'var(--spacing-md)' }}>System</p>
        <Link 
            to="/dashboard" 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-md)',
              padding: 'var(--spacing-sm) var(--spacing-md)',
              borderRadius: 'var(--radius-sm)',
              textDecoration: 'none',
              color: 'var(--text-secondary)',
              transition: 'all 0.2s',
            }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
          >
            <Users size={20} />
            Student View
        </Link>
      </nav>

      <div style={{ padding: 'var(--spacing-lg) var(--spacing-md) 0' }}>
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

export default AdminSidebar;
