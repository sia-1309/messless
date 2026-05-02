import React, { useState } from 'react';
import { Download, ChevronDown, ChevronUp, FileText, CheckCircle2, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const Bill = () => {
  const [openMonth, setOpenMonth] = useState('april');

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <div className="flex justify-between items-end mb-lg flex-wrap gap-md">
        <div>
          <h1 className="hero-text" style={{ fontSize: '2.5rem' }}>Mess <span className="text-pink">Bill</span></h1>
          <p className="text-secondary">View invoices and payment history.</p>
        </div>
      </div>

      {/* Account Summary */}
      <div className="glass-card mb-xl animate-slide-up delay-100" style={{ background: 'linear-gradient(135deg, rgba(255, 60, 172, 0.1), rgba(10, 10, 15, 0.9))', borderColor: 'rgba(255, 60, 172, 0.3)' }}>
        <div className="flex justify-between items-start flex-wrap gap-md">
          <div>
            <p className="text-sm font-bold text-muted text-uppercase mb-xs">Amount Due</p>
            <h2 className="text-pink" style={{ fontSize: '3.5rem', lineHeight: 1 }}>₹2,450</h2>
            <div className="flex items-center gap-sm mt-sm">
              <span className="badge badge-yellow">Due in 15 days</span>
              <span className="text-small text-secondary">Due by 30 April 2026</span>
            </div>
          </div>
          <div>
            <Link to="/payment" className="btn btn-primary animate-pulse" style={{ height: '56px', fontSize: '1.125rem' }}>Pay Now</Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-xl">
        {/* Bill Breakdown */}
        <div className="col-span-2 flex-col gap-md" style={{ gridColumn: 'span 2' }}>
          <h3 className="mb-sm text-large">Billing History</h3>
          
          {/* April Accordion (Open) */}
          <div className="glass-card p-0 animate-slide-up delay-200 overflow-hidden" style={{ borderLeft: openMonth === 'april' ? '4px solid var(--pink)' : '1px solid var(--border)' }}>
            <div 
              className="p-md flex justify-between items-center" 
              style={{ cursor: 'pointer', background: openMonth === 'april' ? 'rgba(255,255,255,0.02)' : 'transparent' }}
              onClick={() => setOpenMonth(openMonth === 'april' ? '' : 'april')}
            >
              <div>
                <h4 style={{ fontSize: '1.25rem' }}>April 2026</h4>
                <p className="text-small text-muted">1 Apr - 30 Apr</p>
              </div>
              <div className="flex items-center gap-md">
                <span className="text-pink font-bold">₹2,450</span>
                {openMonth === 'april' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>

            {openMonth === 'april' && (
              <div className="p-md pt-0" style={{ borderTop: '1px solid var(--border)' }}>
                <div className="mt-md flex-col gap-sm">
                  <div className="flex justify-between text-secondary">
                    <span>Veg Mess Plan (1 month)</span>
                    <span>₹3,500</span>
                  </div>
                  <div className="flex justify-between text-lime">
                    <span>Early Payment Discount</span>
                    <span>-₹1,050</span>
                  </div>
                  <div className="flex justify-between text-secondary" style={{ borderBottom: '1px dashed var(--border)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
                    <span>GST (5%)</span>
                    <span>₹0</span>
                  </div>
                  <div className="flex justify-between font-bold" style={{ fontSize: '1.125rem' }}>
                    <span>Total Due</span>
                    <span className="text-pink">₹2,450</span>
                  </div>
                </div>
                <div className="mt-md pt-md flex justify-end" style={{ borderTop: '1px solid var(--border)' }}>
                  <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}><Download size={16} /> Download Invoice</button>
                </div>
              </div>
            )}
          </div>

          {/* March Accordion (Closed) */}
          <div className="glass-card p-0 animate-slide-up delay-300 overflow-hidden" style={{ borderLeft: openMonth === 'march' ? '4px solid var(--green)' : '1px solid var(--border)' }}>
            <div 
              className="p-md flex justify-between items-center" 
              style={{ cursor: 'pointer', background: openMonth === 'march' ? 'rgba(255,255,255,0.02)' : 'transparent' }}
              onClick={() => setOpenMonth(openMonth === 'march' ? '' : 'march')}
            >
              <div>
                <h4 style={{ fontSize: '1.25rem' }}>March 2026</h4>
                <p className="text-small text-muted">1 Mar - 31 Mar</p>
              </div>
              <div className="flex items-center gap-md">
                <div className="flex flex-col items-end">
                  <span className="text-line-through text-muted text-small">₹3,500</span>
                  <span className="text-green font-bold flex items-center gap-xs"><CheckCircle2 size={14}/> Paid</span>
                </div>
                {openMonth === 'march' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="flex-col gap-md">
          {/* Recent Payments */}
          <div className="glass-card animate-slide-up delay-200">
            <h4 className="mb-md border-b pb-sm text-muted text-uppercase text-sm" style={{ borderBottom: '1px solid var(--border)' }}>Recent Transactions</h4>
            
            <div className="flex items-start gap-sm mb-md">
              <div className="bg-lime" style={{ padding: '8px', borderRadius: '50%', color: 'var(--darker)' }}><FileText size={16} /></div>
              <div>
                <p className="font-bold">₹3,500</p>
                <p className="text-small text-secondary">Paid via UPI (Google Pay)</p>
                <p className="text-xs text-muted">Mar 28, 2026</p>
              </div>
            </div>

            <div className="flex items-start gap-sm">
              <div style={{ padding: '8px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', color: 'var(--text-primary)' }}><Clock size={16} /></div>
              <div>
                <p className="font-bold">₹3,500</p>
                <p className="text-small text-secondary">Paid via Credit Card</p>
                <p className="text-xs text-muted">Feb 25, 2026</p>
              </div>
            </div>
            
            <button className="btn btn-outline w-full mt-lg" style={{ fontSize: '0.875rem', padding: '0.5rem' }}>View All History</button>
          </div>

          {/* Discount Widget */}
          <div className="glass-card animate-slide-up delay-300" style={{ background: 'rgba(0, 245, 255, 0.05)', borderColor: 'rgba(0, 245, 255, 0.2)' }}>
            <h4 className="text-cyan mb-sm">Active Offers</h4>
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: 'var(--spacing-sm)', borderRadius: 'var(--radius-sm)', marginBottom: 'var(--spacing-sm)' }}>
              <p className="text-small font-bold text-lime">Early Bird Discount</p>
              <p className="text-xs text-secondary">Pay before 20th of the month and get 30% off.</p>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: 'var(--spacing-sm)', borderRadius: 'var(--radius-sm)' }}>
              <p className="text-small font-bold text-cyan">Refer a Friend</p>
              <p className="text-xs text-secondary">Get ₹500 credit when a friend joins MESSLESS.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bill;
