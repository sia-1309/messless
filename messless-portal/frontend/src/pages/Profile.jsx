import React, { useState } from 'react';
import { Camera, Edit2, CheckCircle2, Shield, Bell } from 'lucide-react';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="animate-fade-in relative">
      <div className="flex justify-between items-end mb-xl">
        <h1 className="hero-text" style={{ fontSize: '2.5rem' }}>My <span className="text-pink">Profile</span></h1>
        <button 
          className={isEditing ? "btn btn-primary" : "btn btn-outline"}
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
        >
          {isEditing ? 'Save Changes' : <><Edit2 size={16} /> Edit Profile</>}
        </button>
      </div>

      {/* Header Card */}
      <div className="glass-card mb-xl animate-slide-up delay-100 relative overflow-hidden" style={{ borderTop: '4px solid var(--hot-pink)' }}>
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'var(--hot-pink)', opacity: 0.1, filter: 'blur(50px)', borderRadius: '50%' }}></div>
        
        <div className="flex items-center gap-xl flex-wrap">
          <div className="relative group" style={{ cursor: 'pointer' }}>
            <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--hot-pink), var(--orange))', padding: '4px' }}>
              <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--darker)', overflow: 'hidden' }}>
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=transparent" alt="Vansh Sharma" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'rgba(0,0,0,0.5)', borderRadius: '50%', top: '4px', left: '4px', right: '4px', bottom: '4px' }}>
              <Camera size={24} className="text-white" />
            </div>
          </div>
          
          <div>
            <div className="flex items-center gap-md mb-xs">
              <h2 style={{ fontSize: '2rem' }}>Vansh Sharma</h2>
              <span className="badge badge-green flex items-center gap-xs"><CheckCircle2 size={12} /> Active</span>
            </div>
            <p className="text-secondary text-large mb-sm">Roll No: 2026 CS • 3rd Year, Computer Science</p>
            <p className="text-muted flex items-center gap-xs">vansh.sharma@example.edu <span style={{ cursor: 'pointer', color: 'var(--cyan)', fontSize: '0.875rem', marginLeft: '8px' }}>Copy</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2">
        {/* Personal Info */}
        <div className="glass-card animate-slide-up delay-200">
          <h3 className="mb-lg border-b pb-sm" style={{ borderBottom: '1px solid var(--border)' }}>Personal Information</h3>
          
          <div className="grid grid-cols-2 gap-md mb-md">
            <div>
              <label className="text-small text-muted block mb-xs">First Name</label>
              <input type="text" defaultValue="Vansh" disabled={!isEditing} className="w-full" style={{ background: isEditing ? 'rgba(255,255,255,0.05)' : 'transparent', border: isEditing ? '1px solid var(--border)' : '1px solid transparent', padding: '0.5rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)' }} />
            </div>
            <div>
              <label className="text-small text-muted block mb-xs">Last Name</label>
              <input type="text" defaultValue="Sharma" disabled={!isEditing} className="w-full" style={{ background: isEditing ? 'rgba(255,255,255,0.05)' : 'transparent', border: isEditing ? '1px solid var(--border)' : '1px solid transparent', padding: '0.5rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)' }} />
            </div>
          </div>
          
          <div className="mb-md">
            <label className="text-small text-muted block mb-xs">Phone Number</label>
            <input type="tel" defaultValue="+91 98765 43210" disabled={!isEditing} className="w-full" style={{ background: isEditing ? 'rgba(255,255,255,0.05)' : 'transparent', border: isEditing ? '1px solid var(--border)' : '1px solid transparent', padding: '0.5rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)' }} />
          </div>

          <div className="grid grid-cols-2 gap-md">
            <div>
              <label className="text-small text-muted block mb-xs">Date of Birth</label>
              <input type="date" defaultValue="2003-05-14" disabled={!isEditing} className="w-full" style={{ background: isEditing ? 'rgba(255,255,255,0.05)' : 'transparent', border: isEditing ? '1px solid var(--border)' : '1px solid transparent', padding: '0.5rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-secondary)' }} />
            </div>
            <div>
              <label className="text-small text-muted block mb-xs">Gender</label>
              <select disabled={!isEditing} className="w-full" style={{ background: isEditing ? 'rgba(255,255,255,0.05)' : 'transparent', border: isEditing ? '1px solid var(--border)' : '1px solid transparent', padding: '0.5rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-secondary)' }}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Hostel Info */}
        <div className="glass-card animate-slide-up delay-300">
          <h3 className="mb-lg border-b pb-sm" style={{ borderBottom: '1px solid var(--border)' }}>Hostel Details</h3>
          
          <div className="mb-md">
            <label className="text-small text-muted block mb-xs">Hostel Name</label>
            <p className="text-large">Nilgiri Boys Hostel</p>
          </div>
          
          <div className="grid grid-cols-2 gap-md mb-md">
            <div>
              <label className="text-small text-muted block mb-xs">Block</label>
              <p>Block B (North Wing)</p>
            </div>
            <div>
              <label className="text-small text-muted block mb-xs">Room Number</label>
              <p className="text-lime font-bold">B-214</p>
            </div>
          </div>

          <div className="p-md mt-md" style={{ background: 'rgba(0, 245, 255, 0.05)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0, 245, 255, 0.2)' }}>
            <div className="flex justify-between items-center mb-sm">
              <h4 className="text-cyan">Current Meal Plan</h4>
              <span className="badge badge-cyan">Veg Standard</span>
            </div>
            <p className="text-small text-secondary mb-sm">Valid until: 30 June 2026</p>
            <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>Request Plan Change</button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div className="animate-slide-up" style={{ position: 'fixed', bottom: 'var(--spacing-xl)', right: 'var(--spacing-xl)', zIndex: 1000, background: 'var(--lime)', color: 'var(--darker)', padding: '1rem 2rem', borderRadius: 'var(--radius-full)', fontWeight: 'bold', boxShadow: '0 10px 30px rgba(200, 241, 53, 0.3)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle2 size={20} /> Profile Updated Successfully!
        </div>
      )}
    </div>
  );
};

export default Profile;
