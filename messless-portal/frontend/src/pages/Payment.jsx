import React, { useState } from 'react';
import { CreditCard, Wallet, Building, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Payment = () => {
  const [method, setMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="animate-fade-in flex-col items-center justify-center text-center" style={{ minHeight: '60vh' }}>
        <div style={{ display: 'inline-block', background: 'rgba(74, 222, 128, 0.1)', padding: '2rem', borderRadius: '50%', marginBottom: 'var(--spacing-lg)' }}>
          <CheckCircle2 size={64} className="text-lime" style={{ animation: 'slideUp 0.5s ease-out' }} />
        </div>
        <h1 className="text-lime mt-md mb-sm" style={{ fontSize: '2.5rem' }}>Payment Successful!</h1>
        <p className="text-secondary max-w-md mx-auto mb-md">Your payment of ₹2,450 for the April 2026 mess bill has been processed.</p>
        <div className="glass-panel p-md mb-xl text-left" style={{ display: 'inline-block', minWidth: '300px' }}>
          <div className="flex justify-between mb-sm"><span className="text-muted">Transaction ID:</span> <span>TXN-84729482</span></div>
          <div className="flex justify-between mb-sm"><span className="text-muted">Date:</span> <span>14 Apr 2026, 12:45 PM</span></div>
          <div className="flex justify-between font-bold"><span className="text-muted">Amount:</span> <span className="text-lime">₹2,450</span></div>
        </div>
        <div className="flex justify-center gap-md">
          <button className="btn btn-outline">Download Receipt</button>
          <Link to="/dashboard" className="btn btn-primary">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      <h1 className="hero-text mb-lg" style={{ fontSize: '2.5rem' }}>Complete <span className="text-lime">Payment</span></h1>

      <div className="grid grid-cols-2 gap-xl">
        {/* Left Col: Payment Methods */}
        <div className="flex-col gap-md">
          <h3 className="mb-sm text-large">Select Payment Method</h3>
          
          <div 
            className={`glass-card p-md flex items-center justify-between cursor-pointer transition-all ${method === 'upi' ? 'border-lime bg-lime-10' : ''}`}
            style={{ borderColor: method === 'upi' ? 'var(--lime)' : 'var(--border)', background: method === 'upi' ? 'rgba(200, 241, 53, 0.05)' : 'var(--card-bg)' }}
            onClick={() => setMethod('upi')}
          >
            <div className="flex items-center gap-md">
              <div className="icon-wrap m-0 text-lime" style={{ background: 'rgba(200, 241, 53, 0.1)' }}><Wallet size={20} /></div>
              <div>
                <h4 className="m-0">UPI</h4>
                <p className="text-xs text-secondary m-0">Google Pay, PhonePe, Paytm</p>
              </div>
            </div>
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: `2px solid ${method === 'upi' ? 'var(--lime)' : 'var(--text-muted)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {method === 'upi' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--lime)' }}></div>}
            </div>
          </div>

          <div 
            className={`glass-card p-md flex items-center justify-between cursor-pointer transition-all ${method === 'card' ? 'border-lime bg-lime-10' : ''}`}
            style={{ borderColor: method === 'card' ? 'var(--lime)' : 'var(--border)', background: method === 'card' ? 'rgba(200, 241, 53, 0.05)' : 'var(--card-bg)' }}
            onClick={() => setMethod('card')}
          >
            <div className="flex items-center gap-md">
              <div className="icon-wrap m-0 text-cyan" style={{ background: 'rgba(0, 245, 255, 0.1)' }}><CreditCard size={20} /></div>
              <div>
                <h4 className="m-0">Credit / Debit Card</h4>
                <p className="text-xs text-secondary m-0">Visa, Mastercard, RuPay</p>
              </div>
            </div>
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: `2px solid ${method === 'card' ? 'var(--lime)' : 'var(--text-muted)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {method === 'card' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--lime)' }}></div>}
            </div>
          </div>

          <div 
            className={`glass-card p-md flex items-center justify-between cursor-pointer transition-all ${method === 'net' ? 'border-lime bg-lime-10' : ''}`}
            style={{ borderColor: method === 'net' ? 'var(--lime)' : 'var(--border)', background: method === 'net' ? 'rgba(200, 241, 53, 0.05)' : 'var(--card-bg)' }}
            onClick={() => setMethod('net')}
          >
            <div className="flex items-center gap-md">
              <div className="icon-wrap m-0 text-orange" style={{ background: 'rgba(255, 107, 53, 0.1)' }}><Building size={20} /></div>
              <div>
                <h4 className="m-0">Net Banking</h4>
                <p className="text-xs text-secondary m-0">All Indian Banks supported</p>
              </div>
            </div>
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: `2px solid ${method === 'net' ? 'var(--lime)' : 'var(--text-muted)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {method === 'net' && <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--lime)' }}></div>}
            </div>
          </div>
        </div>

        {/* Right Col: Payment Details */}
        <div>
          <div className="glass-card mb-md p-lg">
            <h3 className="mb-md">Payment Summary</h3>
            
            <div className="flex-col gap-sm mb-lg border-b pb-md" style={{ borderBottom: '1px solid var(--border)' }}>
              <div className="flex justify-between text-secondary">
                <span>Mess Bill - April 2026</span>
                <span>₹3,500</span>
              </div>
              <div className="flex justify-between text-lime">
                <span>Early Bird Discount</span>
                <span>-₹1,050</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-xl">
              <span className="font-bold" style={{ fontSize: '1.25rem' }}>Total Amount</span>
              <span className="font-bold text-pink" style={{ fontSize: '2rem' }}>₹2,450</span>
            </div>

            {method === 'upi' && (
              <div className="mb-xl animate-fade-in">
                <label className="text-small text-muted block mb-xs">Enter UPI ID</label>
                <div className="flex gap-sm">
                  <input type="text" placeholder="username@upi" className="w-full" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)' }} />
                  <button className="btn btn-outline" style={{ padding: '0 1rem' }}>Verify</button>
                </div>
              </div>
            )}

            {method === 'card' && (
              <div className="mb-xl animate-fade-in">
                <label className="text-small text-muted block mb-xs">Card Number</label>
                <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full mb-md" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)' }} />
                
                <div className="grid grid-cols-2 gap-md">
                  <div>
                    <label className="text-small text-muted block mb-xs">Expiry</label>
                    <input type="text" placeholder="MM/YY" className="w-full" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)' }} />
                  </div>
                  <div>
                    <label className="text-small text-muted block mb-xs">CVV</label>
                    <input type="password" placeholder="•••" className="w-full" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)' }} />
                  </div>
                </div>
              </div>
            )}

            <button 
              className="btn w-full flex items-center justify-center gap-sm"
              style={{ 
                height: '56px', 
                fontSize: '1.125rem', 
                background: isProcessing ? 'var(--border)' : 'linear-gradient(90deg, var(--lime), #b4db2d)',
                color: 'var(--darker)',
                cursor: isProcessing ? 'not-allowed' : 'pointer',
                borderRadius: 'var(--radius-full)'
              }}
              onClick={handlePay}
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : `Pay ₹2,450 Now`} {!isProcessing && <ArrowRight size={20} />}
            </button>
          </div>

          <div className="flex items-center justify-center gap-xs text-small text-muted">
            <ShieldCheck size={16} className="text-lime" />
            <span>Secure 256-bit encrypted payment</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
