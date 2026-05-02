import React, { useState } from 'react';
import { QrCode, Award, ChevronDown } from 'lucide-react';

const Attendance = () => {
  const [showQR, setShowQR] = useState(false);

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-end mb-lg">
        <div>
          <h1 className="hero-text" style={{ fontSize: '2.5rem' }}>Your <span className="text-lime">Attendance</span></h1>
          <p className="text-secondary">Track your meals and maintain your streak.</p>
        </div>
        
        <button 
          onClick={() => setShowQR(true)}
          className="btn btn-primary animate-pulse" 
          style={{ height: '56px', fontSize: '1.125rem' }}
        >
          <QrCode size={20} />
          Scan Check-in
        </button>
      </div>

      <div className="grid grid-cols-3 mb-xl">
        {/* Streak Counter */}
        <div className="glass-card col-span-1 animate-slide-up delay-100 flex-col justify-center items-center text-center" style={{ background: 'linear-gradient(145deg, rgba(255, 107, 53, 0.1), rgba(10, 10, 15, 0.8))', borderColor: 'rgba(255, 107, 53, 0.3)' }}>
          <div style={{ fontSize: '3.5rem', animation: 'float 3s ease-in-out infinite' }}>🔥</div>
          <h2 className="text-orange" style={{ fontSize: '3rem', margin: '0' }}>5 Days</h2>
          <p className="text-sm font-bold text-muted text-uppercase mb-md">Current Streak</p>
          <p className="text-small text-secondary">Keep it up! 25 days left for the "Monthly Master" badge.</p>
        </div>

        {/* Current Month Stats */}
        <div className="glass-card col-span-2 animate-slide-up delay-200" style={{ gridColumn: 'span 2' }}>
          <div className="flex justify-between items-center mb-md">
            <h3 style={{ fontSize: '1.25rem' }}>April 2026 Summary</h3>
            <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>
              April <ChevronDown size={14} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-md">
            <div>
              <div className="flex justify-between text-small mb-xs">
                <span>Breakfast</span>
                <span className="text-lime font-bold">18/25 (72%)</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                <div style={{ width: '72%', height: '100%', background: 'var(--lime)', borderRadius: '4px' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-small mb-xs">
                <span>Lunch</span>
                <span className="text-cyan font-bold">20/25 (80%)</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                <div style={{ width: '80%', height: '100%', background: 'var(--cyan)', borderRadius: '4px' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-small mb-xs">
                <span>Dinner</span>
                <span className="text-orange font-bold">15/25 (60%)</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>
                <div style={{ width: '60%', height: '100%', background: 'var(--orange)', borderRadius: '4px' }}></div>
              </div>
            </div>
          </div>

          <div className="mt-md pt-md" style={{ borderTop: '1px solid var(--border)' }}>
            <h4 className="mb-sm text-small text-muted text-uppercase">Achievements Earned</h4>
            <div className="flex gap-md">
              <div className="glass-panel px-sm py-xs flex items-center gap-xs" style={{ padding: '0.25rem 0.75rem' }}>
                <Award size={16} className="text-cyan" />
                <span className="text-small">Consistent Eater</span>
              </div>
              <div className="glass-panel px-sm py-xs flex items-center gap-xs" style={{ padding: '0.25rem 0.75rem', opacity: 0.5 }}>
                <Award size={16} className="text-muted" />
                <span className="text-small">Early Bird (80%)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calendar View Placeholder */}
      <div className="glass-card animate-slide-up delay-300">
        <h3 className="mb-md" style={{ fontSize: '1.25rem' }}>Detailed History</h3>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: '600px', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: 'var(--spacing-sm)', color: 'var(--text-muted)', fontWeight: 600 }}>Date</th>
                <th style={{ padding: 'var(--spacing-sm)', color: 'var(--text-muted)', fontWeight: 600 }}>Day</th>
                <th style={{ padding: 'var(--spacing-sm)', color: 'var(--text-muted)', fontWeight: 600 }}>Breakfast</th>
                <th style={{ padding: 'var(--spacing-sm)', color: 'var(--text-muted)', fontWeight: 600 }}>Lunch</th>
                <th style={{ padding: 'var(--spacing-sm)', color: 'var(--text-muted)', fontWeight: 600 }}>Dinner</th>
              </tr>
            </thead>
            <tbody>
              {[
                { d: '14 Apr', day: 'Tuesday', b: true, l: true, din: false },
                { d: '13 Apr', day: 'Monday', b: true, l: true, din: true },
                { d: '12 Apr', day: 'Sunday', b: false, l: true, din: true },
                { d: '11 Apr', day: 'Saturday', b: true, l: true, din: true },
                { d: '10 Apr', day: 'Friday', b: true, l: false, din: true }
              ].map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: 'var(--spacing-md) var(--spacing-sm)' }}>{row.d}</td>
                  <td style={{ padding: 'var(--spacing-md) var(--spacing-sm)' }}>{row.day}</td>
                  <td style={{ padding: 'var(--spacing-md) var(--spacing-sm)' }}>{row.b ? <span className="text-green">✓</span> : <span className="text-red">✗</span>}</td>
                  <td style={{ padding: 'var(--spacing-md) var(--spacing-sm)' }}>{row.l ? <span className="text-green">✓</span> : <span className="text-red">✗</span>}</td>
                  <td style={{ padding: 'var(--spacing-md) var(--spacing-sm)' }}>{row.din ? <span className="text-green">✓</span> : <span className="text-red">✗</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQR && (
        <div 
          style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setShowQR(false)}
        >
          <div 
            className="glass-card flex-col items-center animate-slide-up" 
            style={{ width: '90%', maxWidth: '400px', background: 'var(--darker)', borderColor: 'var(--lime)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="mb-md text-center text-lime">Scan QR Code</h3>
            <div style={{ width: '250px', height: '250px', background: 'white', padding: '10px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-lg)' }}>
              {/* Fake QR code generation using a free api */}
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=messless-checkin-12345" alt="QR Code" style={{ width: '100%', height: '100%' }} />
            </div>
            <p className="text-center text-small text-secondary mb-lg">Hold this up to the scanner at the mess entrance to check in automatically.</p>
            <button className="btn btn-outline w-full" onClick={() => setShowQR(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;
