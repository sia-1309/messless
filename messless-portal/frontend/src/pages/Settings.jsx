import React, { useState } from 'react';
import { Bell, Shield, Smartphone, Globe, Save } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('notifications');

  const Toggle = ({ active }) => (
    <div style={{ width: '40px', height: '24px', background: active ? 'var(--lime)' : 'rgba(255,255,255,0.1)', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background 0.3s' }}>
      <div style={{ position: 'absolute', top: '2px', left: active ? '18px' : '2px', width: '20px', height: '20px', background: active ? 'var(--darker)' : 'white', borderRadius: '50%', transition: 'left 0.3s' }}></div>
    </div>
  );

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-xl flex-wrap gap-md">
        <div>
          <h1 className="hero-text" style={{ fontSize: '2.5rem' }}>Account <span className="text-purple">Settings</span></h1>
          <p className="text-secondary">Manage your preferences and security.</p>
        </div>
        <button className="btn btn-primary"><Save size={18} /> Save Changes</button>
      </div>

      <div className="grid grid-cols-4 gap-xl">
        {/* Left Sidebar Nav */}
        <div className="glass-card p-0 flex-col overflow-hidden" style={{ height: 'fit-content' }}>
          <button 
            className="flex items-center gap-sm p-md text-left w-full"
            style={{ background: activeTab === 'notifications' ? 'rgba(200, 241, 53, 0.1)' : 'transparent', border: 'none', color: activeTab === 'notifications' ? 'var(--lime)' : 'var(--text-secondary)', cursor: 'pointer', borderLeft: activeTab === 'notifications' ? '3px solid var(--lime)' : '3px solid transparent' }}
            onClick={() => setActiveTab('notifications')}
          >
            <Bell size={18} /> Notifications
          </button>
          <button 
            className="flex items-center gap-sm p-md text-left w-full"
            style={{ background: activeTab === 'preferences' ? 'rgba(0, 245, 255, 0.1)' : 'transparent', border: 'none', color: activeTab === 'preferences' ? 'var(--cyan)' : 'var(--text-secondary)', cursor: 'pointer', borderLeft: activeTab === 'preferences' ? '3px solid var(--cyan)' : '3px solid transparent' }}
            onClick={() => setActiveTab('preferences')}
          >
            <Smartphone size={18} /> Dietary Preferences
          </button>
          <button 
            className="flex items-center gap-sm p-md text-left w-full"
            style={{ background: activeTab === 'security' ? 'rgba(255, 60, 172, 0.1)' : 'transparent', border: 'none', color: activeTab === 'security' ? 'var(--pink)' : 'var(--text-secondary)', cursor: 'pointer', borderLeft: activeTab === 'security' ? '3px solid var(--pink)' : '3px solid transparent' }}
            onClick={() => setActiveTab('security')}
          >
            <Shield size={18} /> Security
          </button>
          <button 
            className="flex items-center gap-sm p-md text-left w-full"
            style={{ background: activeTab === 'appearance' ? 'rgba(255, 107, 53, 0.1)' : 'transparent', border: 'none', color: activeTab === 'appearance' ? 'var(--orange)' : 'var(--text-secondary)', cursor: 'pointer', borderLeft: activeTab === 'appearance' ? '3px solid var(--orange)' : '3px solid transparent' }}
            onClick={() => setActiveTab('appearance')}
          >
            <Globe size={18} /> Appearance & Language
          </button>
        </div>

        {/* Right Content Area */}
        <div className="glass-card col-span-3 animate-slide-up" style={{ gridColumn: 'span 3', minHeight: '400px' }}>
          
          {activeTab === 'notifications' && (
            <div>
              <h3 className="mb-lg border-b pb-sm text-lime" style={{ borderBottom: '1px solid var(--border)' }}>Email & Push Notifications</h3>
              
              <div className="flex-col gap-md">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-normal mb-xs">Daily Menu Updates</h4>
                    <p className="text-small text-muted">Receive tomorrow's menu every evening at 8 PM.</p>
                  </div>
                  <Toggle active={true} />
                </div>
                
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-normal mb-xs">Feedback Requests</h4>
                    <p className="text-small text-muted">Remind me to rate my meals 30 mins after meal time ends.</p>
                  </div>
                  <Toggle active={true} />
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-normal mb-xs">Payment Reminders</h4>
                    <p className="text-small text-muted">Alerts when mess bill is generated or due soon.</p>
                  </div>
                  <Toggle active={true} />
                </div>

                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-normal mb-xs">Marketing & Newsletter</h4>
                    <p className="text-small text-muted">Occasional tips, offers, and MESSLESS news.</p>
                  </div>
                  <Toggle active={false} />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div>
              <h3 className="mb-lg border-b pb-sm text-cyan" style={{ borderBottom: '1px solid var(--border)' }}>Dietary Restrictions & Allergies</h3>
              
              <div className="mb-md">
                <label className="text-small text-muted block mb-sm">Spice Level Preference</label>
                <div className="flex gap-sm">
                  {['Mild', 'Medium', 'Hot', 'Extra Hot'].map(lvl => (
                    <button key={lvl} className="btn" style={{ padding: '0.5rem 1rem', background: lvl === 'Medium' ? 'rgba(0, 245, 255, 0.2)' : 'rgba(255,255,255,0.05)', border: lvl === 'Medium' ? '1px solid var(--cyan)' : '1px solid var(--border)', color: lvl === 'Medium' ? 'var(--cyan)' : 'var(--text-secondary)' }}>{lvl}</button>
                  ))}
                </div>
              </div>

              <div className="mb-md mt-lg">
                <label className="text-small text-muted block mb-sm">Known Allergies</label>
                <div className="flex gap-sm flex-wrap">
                  <span className="badge" style={{ background: 'rgba(248, 113, 113, 0.2)', color: 'var(--red)', border: '1px solid var(--red)', padding: '0.5rem 1rem' }}>Peanuts ✕</span>
                  <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', borderStyle: 'dashed' }}>+ Add Allergy</button>
                </div>
              </div>

              <div className="mt-lg p-md" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-md)' }}>
                <p className="text-small text-secondary"><AlertCircle size={14} className="inline mr-xs" /> These preferences are shared anonymously with the kitchen staff to help plan better meals. Changing your base plan (Veg/Non-Veg) must be done via the Profile page request system.</p>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div>
              <h3 className="mb-lg border-b pb-sm text-pink" style={{ borderBottom: '1px solid var(--border)' }}>Security Settings</h3>
              
              <div className="mb-xl">
                <h4 className="font-normal mb-md">Change Password</h4>
                <div className="grid grid-cols-2 gap-md mb-md">
                  <input type="password" placeholder="Current Password" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'white' }} />
                  <div></div>
                  <input type="password" placeholder="New Password" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'white' }} />
                  <input type="password" placeholder="Confirm New Password" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'white' }} />
                </div>
                <button className="btn btn-outline text-pink border-pink">Update Password</button>
              </div>

              <div className="mt-xl pt-lg" style={{ borderTop: '1px solid var(--border)' }}>
                <div className="flex justify-between items-center mb-md">
                  <div>
                    <h4 className="font-normal mb-xs text-red">Delete Account</h4>
                    <p className="text-small text-muted">Permanently remove your account and all data.</p>
                  </div>
                  <button className="btn" style={{ background: 'rgba(248, 113, 113, 0.1)', color: 'var(--red)', border: '1px solid var(--red)' }}>Delete Account</button>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'appearance' && (
             <div>
               <h3 className="mb-lg border-b pb-sm text-orange" style={{ borderBottom: '1px solid var(--border)' }}>Appearance</h3>
               <p className="text-secondary mb-md">Theme and UI settings.</p>
               <div className="flex gap-md">
                 <div className="glass-card" style={{ border: '2px solid var(--orange)', cursor: 'pointer', textAlign: 'center' }}>Dark Mode (Active)</div>
                 <div className="glass-card" style={{ opacity: 0.5, cursor: 'not-allowed', textAlign: 'center' }}>Light Mode</div>
               </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
