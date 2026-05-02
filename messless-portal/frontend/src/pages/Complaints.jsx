import React, { useState } from 'react';
import { AlertCircle, FileText, Send, CheckCircle2 } from 'lucide-react';

const Complaints = () => {
  const [activeTab, setActiveTab] = useState('new');
  const [submitted, setSubmitted] = useState(false);

  const history = [
    {
      id: 'C-2026-0012',
      date: '10 Apr 2026',
      category: 'Food Quality',
      status: 'Resolved',
      statusColor: 'var(--green)',
      desc: 'The chapati was very hard during dinner.'
    },
    {
      id: 'C-2026-0008',
      date: '02 Mar 2026',
      category: 'Hygiene',
      status: 'In Progress',
      statusColor: 'var(--cyan)',
      desc: 'Tables were not wiped properly after lunch.'
    }
  ];

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <h1 className="hero-text mb-lg" style={{ fontSize: '2.5rem' }}>Complaints <span className="text-red">Support</span></h1>

      <div className="flex border-b border-white/10 mb-lg">
        <button 
          className="pb-sm px-md" 
          style={{ background: 'none', border: 'none', borderBottom: activeTab === 'new' ? '2px solid var(--lime)' : '2px solid transparent', color: activeTab === 'new' ? 'var(--text-primary)' : 'var(--text-muted)', cursor: 'pointer', fontSize: '1.125rem' }}
          onClick={() => setActiveTab('new')}
        >
          New Complaint
        </button>
        <button 
          className="pb-sm px-md" 
          style={{ background: 'none', border: 'none', borderBottom: activeTab === 'history' ? '2px solid var(--lime)' : '2px solid transparent', color: activeTab === 'history' ? 'var(--text-primary)' : 'var(--text-muted)', cursor: 'pointer', fontSize: '1.125rem' }}
          onClick={() => setActiveTab('history')}
        >
          History & Status
        </button>
      </div>

      {activeTab === 'new' && (
        <div className="glass-card animate-slide-up">
          {submitted ? (
             <div className="flex-col items-center justify-center text-center py-xl">
              <CheckCircle2 size={64} className="text-lime mb-md" style={{ animation: 'slideUp 0.5s ease-out' }} />
              <h2 className="text-lime mb-sm">Complaint Registered</h2>
              <p className="text-secondary max-w-md mx-auto mb-md">Your issue has been logged successfully (Ticket #C-2026-0045). Our team will review and resolve this within 24 hours.</p>
              <button className="btn btn-outline" onClick={() => {setSubmitted(false); setActiveTab('history');}}>View Status</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-lg">
              <div className="flex-col gap-md" style={{ gridColumn: 'span 2' }}>
                <div className="bg-red/10 p-sm rounded-md flex items-start gap-sm mb-sm" style={{ background: 'rgba(248, 113, 113, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(248, 113, 113, 0.2)' }}>
                  <AlertCircle size={20} className="text-red mt-xs flex-shrink-0" />
                  <p className="text-small text-red">Please use this form only for serious issues. For meal specific feedback, use the Rate Meals section instead.</p>
                </div>
              </div>

              <div className="flex-col gap-sm">
                <label className="text-small text-muted">Category *</label>
                <select className="w-full" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)' }}>
                  <option value="quality">Food Quality</option>
                  <option value="hygiene">Hygiene & Cleanliness</option>
                  <option value="staff">Staff Behavior</option>
                  <option value="timing">Meal Timings</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="flex-col gap-sm">
                <label className="text-small text-muted">Severity Level *</label>
                <select className="w-full" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)' }}>
                  <option value="low">Low (Minor inconvenience)</option>
                  <option value="medium">Medium (Affects experience)</option>
                  <option value="high">High (Health/Safety concern)</option>
                </select>
              </div>

              <div className="flex-col gap-sm" style={{ gridColumn: 'span 2' }}>
                <label className="text-small text-muted">Description *</label>
                <textarea 
                  className="w-full" 
                  placeholder="Describe the issue in detail..."
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)', minHeight: '120px', resize: 'vertical' }}
                ></textarea>
              </div>

              <div className="flex-col gap-sm" style={{ gridColumn: 'span 2' }}>
                <label className="text-small text-muted">Attach Photo Evidence (Optional)</label>
                <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius-md)', padding: '2rem', textAlign: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.02)' }}>
                  <Camera size={24} className="text-muted mx-auto mb-sm" />
                  <p className="text-small text-secondary">Click to upload or drag & drop an image</p>
                  <p className="text-xs text-muted mt-xs">PNG, JPG up to 5MB</p>
                </div>
              </div>

              <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--spacing-md)' }}>
                <button 
                  className="btn btn-primary animate-pulse" 
                  onClick={() => setSubmitted(true)}
                >
                  <Send size={18} /> Submit Complaint
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="flex-col gap-md animate-slide-up">
          {history.map((item, idx) => (
            <div key={idx} className="glass-card">
              <div className="flex justify-between items-start mb-md">
                <div>
                  <h3 style={{ fontSize: '1.25rem' }}>{item.category}</h3>
                  <div className="flex items-center gap-sm mt-xs">
                    <span className="text-small text-muted">{item.id}</span>
                    <span className="text-small text-muted">•</span>
                    <span className="text-small text-muted">{item.date}</span>
                  </div>
                </div>
                <span className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: item.statusColor, border: `1px solid ${item.statusColor}` }}>
                  {item.status}
                </span>
              </div>
              <p className="text-secondary">{item.desc}</p>
              
              <div className="mt-md pt-md flex justify-end" style={{ borderTop: '1px solid var(--border)' }}>
                <button className="btn btn-outline" style={{ padding: '0.25rem 1rem', fontSize: '0.875rem' }}><FileText size={14}/> View Details</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Complaints;
