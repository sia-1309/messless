import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { CloudRain, Sun, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';

const data = [
  { date: '1 May', actual: 520, predicted: 510 },
  { date: '2 May', actual: 480, predicted: 490 },
  { date: '3 May', actual: 495, predicted: 500 },
  { date: '4 May', actual: 450, predicted: 440 },
  { date: '5 May', actual: 540, predicted: 535 },
  { date: '6 May', actual: 560, predicted: 550 },
  { date: '7 May (Tomorrow)', predicted: 485 }, // Target prediction
];

const Forecasting = () => {
  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-end mb-lg">
        <div>
          <h1 className="hero-text" style={{ fontSize: '2.5rem' }}>Demand <span className="text-cyan">Forecasting</span></h1>
          <p className="text-secondary">AI-powered meal predictions to eliminate overcooking.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-xl mb-xl">
        {/* Main Prediction Widget */}
        <div className="glass-card col-span-2 flex items-center justify-between animate-slide-up" style={{ background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.1), rgba(10, 10, 15, 0.8))', borderColor: 'rgba(0, 245, 255, 0.3)' }}>
          <div>
            <p className="text-sm font-bold text-cyan text-uppercase mb-xs flex items-center gap-xs"><TrendingUp size={16}/> AI Prediction for Tomorrow</p>
            <h2 className="text-white" style={{ fontSize: '4rem', lineHeight: 1 }}>485 <span style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>meals</span></h2>
            <p className="text-secondary mt-sm">Confidence Score: <span className="text-green font-bold">98% (±2% margin)</span></p>
          </div>
          <div className="text-right flex-col gap-sm">
            <div className="badge badge-cyan" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>💡 Cook exactly 485 meals</div>
            <p className="text-small text-muted mt-xs">Saves ~65 meals from being wasted</p>
          </div>
        </div>

        {/* Algorithm Factors */}
        <div className="glass-card animate-slide-up delay-100">
          <h3 className="mb-sm text-large border-b pb-xs" style={{ borderBottom: '1px solid var(--border)' }}>Prediction Factors</h3>
          
          <div className="flex justify-between items-center mb-sm">
            <span className="flex items-center gap-xs text-secondary"><CloudRain size={16} className="text-cyan" /> Weather (Rain expected)</span>
            <span className="text-red font-bold">-15%</span>
          </div>
          
          <div className="flex justify-between items-center mb-sm">
            <span className="flex items-center gap-xs text-secondary"><Calendar size={16} className="text-orange" /> Day of Week (Sunday)</span>
            <span className="text-red font-bold">-12%</span>
          </div>
          
          <div className="flex justify-between items-center mb-sm">
            <span className="flex items-center gap-xs text-secondary"><Sun size={16} className="text-yellow" /> Special Event (None)</span>
            <span className="text-muted">0%</span>
          </div>

          <div className="mt-md p-sm bg-cyan/10 rounded-md" style={{ background: 'rgba(0, 245, 255, 0.05)', borderRadius: 'var(--radius-sm)' }}>
            <p className="text-xs text-cyan"><AlertTriangle size={12} className="inline mr-xs" /> Historic data shows 70% attendance on rainy Sundays.</p>
          </div>
        </div>
      </div>

      {/* Accuracy Chart */}
      <div className="glass-card animate-slide-up delay-200">
        <div className="flex justify-between items-center mb-md">
          <h3 className="text-large">Prediction Accuracy Tracking (Past 7 Days)</h3>
          <span className="badge badge-green">94% Avg Accuracy</span>
        </div>
        
        <div style={{ width: '100%', height: '350px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" domain={[400, 600]} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', border: '1px solid var(--border)', borderRadius: '8px' }}
                itemStyle={{ color: 'white' }}
              />
              <ReferenceLine x="7 May (Tomorrow)" stroke="var(--cyan)" strokeDasharray="3 3" label={{ position: 'top', value: 'Prediction', fill: 'var(--cyan)' }} />
              <Line type="monotone" dataKey="actual" stroke="var(--lime)" strokeWidth={3} name="Actual Attendance" activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="predicted" stroke="var(--cyan)" strokeWidth={3} strokeDasharray="5 5" name="AI Predicted" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Forecasting;
