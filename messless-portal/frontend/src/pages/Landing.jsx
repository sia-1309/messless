import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Shield } from 'lucide-react';

const Landing = () => {
  return (
    <div className="flex-col items-center justify-center animate-fade-in" style={{ minHeight: '100vh', background: 'var(--darker)', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background blobs */}
      <div style={{ position: 'absolute', top: '-20%', left: '-10%', width: '600px', height: '600px', background: 'var(--lime)', opacity: 0.1, filter: 'blur(150px)', borderRadius: '50%' }}></div>
      <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '600px', height: '600px', background: 'var(--cyan)', opacity: 0.1, filter: 'blur(150px)', borderRadius: '50%' }}></div>

      <div className="text-center mb-xl relative z-10">
        <h1 className="hero-text text-white" style={{ fontSize: '4rem', letterSpacing: '4px' }}>
          MESS<span className="text-lime">LESS</span>
        </h1>
        <p className="text-secondary mt-sm" style={{ fontSize: '1.25rem' }}>Select your portal to continue</p>
      </div>

      <div className="flex gap-xl relative z-10 flex-wrap justify-center p-md">
        
        {/* Student Portal Option */}
        <Link 
          to="/dashboard" 
          className="glass-card flex-col items-center justify-center text-center interactive"
          style={{ width: '300px', height: '350px', textDecoration: 'none', borderTop: '4px solid var(--lime)' }}
        >
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(200, 241, 53, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-lg)' }}>
            <Users size={40} className="text-lime" />
          </div>
          <h2 className="text-white mb-sm" style={{ fontSize: '2rem' }}>Student</h2>
          <p className="text-secondary mb-lg">View daily menus, track attendance, and rate meals.</p>
          <div className="badge badge-green">Demo Available</div>
        </Link>

        {/* Admin Portal Option */}
        <Link 
          to="/admin" 
          className="glass-card flex-col items-center justify-center text-center interactive"
          style={{ width: '300px', height: '350px', textDecoration: 'none', borderTop: '4px solid var(--cyan)' }}
        >
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(0, 245, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-lg)' }}>
            <Shield size={40} className="text-cyan" />
          </div>
          <h2 className="text-white mb-sm" style={{ fontSize: '2rem' }}>Admin / Staff</h2>
          <p className="text-secondary mb-lg">AI demand forecasting, feedback analytics, and waste tracking.</p>
          <div className="badge badge-cyan">Demo Available</div>
        </Link>

      </div>
    </div>
  );
};

export default Landing;
