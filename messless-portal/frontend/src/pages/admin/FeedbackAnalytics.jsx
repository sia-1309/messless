import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { AlertOctagon, TrendingDown, MessageSquare, CheckCircle } from 'lucide-react';

const sentimentData = [
  { name: 'Loved it', value: 60, color: 'var(--lime)' },
  { name: 'Cold Food', value: 25, color: 'var(--cyan)' },
  { name: 'Too Salty', value: 15, color: 'var(--orange)' },
];

const wasteCulpritData = [
  { name: 'Bitter Gourd', complaints: 40, wasteKg: 18 },
  { name: 'Plain Dal', complaints: 25, wasteKg: 12 },
  { name: 'Cabbage', complaints: 15, wasteKg: 8 },
  { name: 'Rice', complaints: 5, wasteKg: 3 },
];

const FeedbackAnalytics = () => {
  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-end mb-lg">
        <div>
          <h1 className="hero-text" style={{ fontSize: '2.5rem' }}>Feedback <span className="text-pink">Analytics</span></h1>
          <p className="text-secondary">AI sentiment analysis to fix quality issues and reduce waste.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-xl mb-xl">
        {/* Sentiment Analysis */}
        <div className="glass-card animate-slide-up col-span-1">
          <h3 className="mb-md text-large">Overall Sentiment (Today)</h3>
          
          <div style={{ height: '200px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sentimentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {sentimentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip contentStyle={{ background: 'var(--darker)', border: '1px solid var(--border)' }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
              <span className="text-lime font-bold" style={{ fontSize: '1.5rem' }}>60%</span>
              <br/><span className="text-xs text-muted">Positive</span>
            </div>
          </div>

          <div className="mt-md flex-col gap-xs">
            {sentimentData.map(item => (
              <div key={item.name} className="flex justify-between text-small">
                <span className="flex items-center gap-xs"><div style={{ width: '10px', height: '10px', borderRadius: '50%', background: item.color }}></div> {item.name}</span>
                <span className="font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Waste Culprit Identifier */}
        <div className="glass-card animate-slide-up delay-100 col-span-2" style={{ borderLeft: '4px solid var(--red)' }}>
          <div className="flex justify-between items-center mb-md">
            <h3 className="text-large flex items-center gap-sm text-red"><AlertOctagon size={20} /> Top Waste Culprit Detected</h3>
            <span className="badge badge-red">Requires Action</span>
          </div>
          
          <div className="flex gap-lg items-center">
            <div style={{ flex: 1 }}>
              <h2 className="text-white" style={{ fontSize: '2.5rem' }}>Bitter Gourd (Karela)</h2>
              <p className="text-secondary mb-md">AI Analysis shows <strong className="text-pink">40% of all complaints</strong> today were related to this dish being too bitter. This correlates directly with an 18kg spike in plate waste.</p>
              
              <div className="bg-darker p-sm rounded-md border border-white/10 mb-sm">
                <p className="text-small text-cyan flex items-center gap-xs mb-xs"><MessageSquare size={14}/> Top Student Comments:</p>
                <p className="text-xs text-muted italic">"Karela was unedible today, way too bitter." (12 upvotes)</p>
                <p className="text-xs text-muted italic">"Couldn't eat the vegetable at all." (8 upvotes)</p>
              </div>
            </div>

            <div className="glass-panel p-md text-center flex-col gap-sm" style={{ minWidth: '200px' }}>
              <h4 className="text-muted text-sm text-uppercase">Recommended Action</h4>
              <button className="btn btn-primary w-full text-small">Change Recipe / Boil Longer</button>
              <button className="btn btn-outline w-full text-small">Replace Menu Item</button>
            </div>
          </div>
        </div>
      </div>

      {/* Improvement Tracking */}
      <div className="glass-card animate-slide-up delay-200">
        <div className="flex justify-between items-center mb-md">
          <h3 className="text-large">Improvement Tracking (After Recipe Fix)</h3>
          <span className="badge badge-green flex items-center gap-xs"><TrendingDown size={14}/> 20% Total Waste Savings</span>
        </div>
        
        <div className="grid grid-cols-2 gap-xl">
          <div>
            <p className="text-secondary mb-sm">Bitter Gourd Complaints Tracking</p>
            <div className="flex items-center gap-md mb-xs">
              <span className="text-muted w-16">Before:</span>
              <div style={{ flex: 1, height: '24px', background: 'rgba(248, 113, 113, 0.2)', borderRadius: '4px', position: 'relative' }}>
                <div style={{ width: '40%', height: '100%', background: 'var(--red)', borderRadius: '4px', display: 'flex', alignItems: 'center', paddingLeft: '8px', color: 'white', fontSize: '0.8rem', fontWeight: 'bold' }}>40% Complaints</div>
              </div>
            </div>
            <div className="flex items-center gap-md">
              <span className="text-muted w-16">After:</span>
              <div style={{ flex: 1, height: '24px', background: 'rgba(74, 222, 128, 0.2)', borderRadius: '4px', position: 'relative' }}>
                <div style={{ width: '10%', height: '100%', background: 'var(--green)', borderRadius: '4px', display: 'flex', alignItems: 'center', paddingLeft: '8px', color: 'var(--darker)', fontSize: '0.8rem', fontWeight: 'bold' }}>10% Complaints</div>
              </div>
            </div>
            <p className="text-xs text-cyan mt-sm flex items-center gap-xs"><CheckCircle size={14}/> Fix successful. Recipe updated in standard operating procedures.</p>
          </div>

          <div style={{ height: '150px' }}>
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={wasteCulpritData} layout="vertical" margin={{ top: 0, right: 0, left: 40, bottom: 0 }}>
                 <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.1)" />
                 <XAxis type="number" stroke="rgba(255,255,255,0.5)" hide />
                 <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.8)" width={80} tick={{ fontSize: 12 }} />
                 <RechartsTooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ background: 'var(--darker)', border: '1px solid var(--border)' }} />
                 <Bar dataKey="wasteKg" name="Waste (KG)" fill="var(--orange)" radius={[0, 4, 4, 0]} />
               </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedbackAnalytics;
