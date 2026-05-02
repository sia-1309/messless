import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Trash2, DollarSign, TrendingDown, Clock, AlertTriangle } from 'lucide-react';

const wasteTrendData = [
  { day: 'Mon', waste: 22, cost: 2200 },
  { day: 'Tue', waste: 20, cost: 2000 },
  { day: 'Wed', waste: 18, cost: 1800 },
  { day: 'Thu', waste: 25, cost: 2500 },
  { day: 'Fri', waste: 15, cost: 1500 }, // Today (down 25%)
];

const mealBreakdownData = [
  { name: 'Breakfast', wasteKg: 3, fill: 'var(--cyan)' },
  { name: 'Lunch', wasteKg: 7, fill: 'var(--lime)' },
  { name: 'Dinner', wasteKg: 5, fill: 'var(--orange)' },
];

const WasteTracking = () => {
  const [logValue, setLogValue] = useState('');
  const [showLogSuccess, setShowLogSuccess] = useState(false);

  const handleLog = () => {
    if(!logValue) return;
    setLogValue('');
    setShowLogSuccess(true);
    setTimeout(() => setShowLogSuccess(false), 3000);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-end mb-lg">
        <div>
          <h1 className="hero-text" style={{ fontSize: '2.5rem' }}>Waste <span className="text-orange">Tracking</span></h1>
          <p className="text-secondary">Measure daily food waste and financial impact.</p>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-xl mb-xl">
        {/* Daily Summary */}
        <div className="glass-card col-span-3 flex-col gap-md animate-slide-up" style={{ background: 'linear-gradient(135deg, rgba(255, 107, 53, 0.1), rgba(10, 10, 15, 0.8))', borderColor: 'rgba(255, 107, 53, 0.3)' }}>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-bold text-orange text-uppercase mb-xs flex items-center gap-xs"><Trash2 size={16}/> Total Waste Today</p>
              <h2 className="text-white" style={{ fontSize: '3.5rem', lineHeight: 1 }}>15<span style={{ fontSize: '1.5rem', color: 'var(--text-muted)' }}>kg</span></h2>
              <div className="flex items-center gap-md mt-sm">
                <span className="badge badge-green flex items-center gap-xs"><TrendingDown size={14}/> Down 25% from week avg</span>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-sm font-bold text-red text-uppercase mb-xs flex items-center justify-end gap-xs"><DollarSign size={16}/> Financial Loss</p>
              <h2 className="text-red" style={{ fontSize: '2.5rem', lineHeight: 1 }}>₹1,500</h2>
              <p className="text-small text-muted mt-xs">Calculated at ₹100/kg avg cost</p>
            </div>
          </div>

          {/* Trend Chart */}
          <div style={{ height: '150px', marginTop: 'var(--spacing-md)' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={wasteTrendData}>
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <YAxis hide />
                <RechartsTooltip contentStyle={{ background: 'var(--darker)', border: '1px solid var(--border)' }} />
                <Line type="monotone" dataKey="waste" stroke="var(--orange)" strokeWidth={3} dot={{ fill: 'var(--darker)', stroke: 'var(--orange)', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Manual Logger */}
        <div className="glass-card animate-slide-up delay-100 flex-col">
          <h3 className="mb-md text-large">Daily Waste Log</h3>
          <p className="text-small text-secondary mb-md">Kitchen staff must log the physical weight of bin waste after every meal.</p>
          
          <div className="flex-col gap-sm mb-auto">
            <select className="w-full bg-darker border-white/10 rounded-md p-sm text-white" style={{ border: '1px solid var(--border)' }}>
              <option>Dinner</option>
              <option>Lunch</option>
              <option>Breakfast</option>
            </select>
            <div className="flex gap-sm">
              <input 
                type="number" 
                placeholder="0.0" 
                value={logValue}
                onChange={e => setLogValue(e.target.value)}
                className="w-full bg-darker border-white/10 rounded-md p-sm text-white" 
                style={{ border: '1px solid var(--border)' }} 
              />
              <span className="flex items-center text-muted px-xs">KG</span>
            </div>
            <button className="btn btn-outline text-orange border-orange w-full mt-sm" onClick={handleLog}>Log Waste</button>
            {showLogSuccess && <p className="text-xs text-green text-center mt-xs">Logged successfully!</p>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-xl">
        {/* Meal Breakdown */}
        <div className="glass-card animate-slide-up delay-200">
          <h3 className="mb-md text-large">Waste by Meal Type (Today)</h3>
          <div style={{ height: '250px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mealBreakdownData} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" tickLine={false} axisLine={false} />
                <RechartsTooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ background: 'var(--darker)', border: '1px solid var(--border)' }} />
                <Bar dataKey="wasteKg" name="Waste (KG)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Alerts & Insights */}
        <div className="glass-card animate-slide-up delay-300">
          <h3 className="mb-md text-large flex items-center gap-sm"><AlertTriangle size={20} className="text-yellow"/> System Alerts</h3>
          
          <div className="flex-col gap-md">
            <div className="bg-red/10 p-md rounded-md border border-red/20" style={{ background: 'rgba(248, 113, 113, 0.05)', border: '1px solid rgba(248, 113, 113, 0.2)' }}>
              <div className="flex justify-between items-start mb-sm">
                <h4 className="text-red">Waste Spike Detected</h4>
                <span className="text-xs text-muted"><Clock size={12} className="inline"/> 2 hrs ago (Lunch)</span>
              </div>
              <p className="text-small text-secondary mb-sm">Waste was up 20% today during Lunch compared to the weekly average.</p>
              <button className="btn btn-outline text-xs" style={{ padding: '0.25rem 0.5rem' }}>View AI Analysis</button>
            </div>

            <div className="bg-green/10 p-md rounded-md border border-green/20" style={{ background: 'rgba(74, 222, 128, 0.05)', border: '1px solid rgba(74, 222, 128, 0.2)' }}>
              <div className="flex justify-between items-start mb-sm">
                <h4 className="text-green">Weekly Goal Reached!</h4>
                <span className="text-xs text-muted"><Clock size={12} className="inline"/> 1 day ago</span>
              </div>
              <p className="text-small text-secondary">You kept average daily waste under 20kg for 7 consecutive days. Excellent work!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WasteTracking;
