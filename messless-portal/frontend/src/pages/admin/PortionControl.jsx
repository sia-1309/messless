import React, { useState } from 'react';
import { Camera, Scale, AlertTriangle, Settings, Check, ChevronRight } from 'lucide-react';

const PortionControl = () => {
  const [portionSettings, setPortionSettings] = useState({
    rice: 150,
    dal: 120,
    sabzi: 100,
    roti: 2
  });

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-end mb-lg">
        <div>
          <h1 className="hero-text" style={{ fontSize: '2.5rem' }}>Portion <span className="text-lime">Control</span></h1>
          <p className="text-secondary">Smart weight tracking and computer vision to standardize meals.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-xl mb-xl">
        {/* Computer Vision Mockup */}
        <div className="glass-card animate-slide-up p-0 overflow-hidden relative">
          <div className="p-md border-b flex justify-between items-center" style={{ borderBottom: '1px solid var(--border)', background: 'rgba(0,0,0,0.5)' }}>
            <h3 className="flex items-center gap-xs text-lime"><Camera size={18}/> Serving Line Camera Feed</h3>
            <span className="badge badge-green animate-pulse">Live</span>
          </div>
          
          <div style={{ height: '300px', background: 'url(https://images.unsplash.com/photo-1628191139360-4083564d03fd?auto=format&fit=crop&w=800&q=80) center/cover', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.4)' }}></div>
            
            {/* Bounding Box Mockup */}
            <div style={{ position: 'absolute', top: '20%', left: '30%', width: '40%', height: '50%', border: '2px solid var(--lime)', borderRadius: '8px', boxShadow: '0 0 10px var(--lime)' }}>
              <div style={{ position: 'absolute', top: '-25px', left: '-2px', background: 'var(--lime)', color: 'var(--darker)', padding: '2px 8px', fontSize: '0.75rem', fontWeight: 'bold', borderRadius: '4px 4px 0 0' }}>
                Plate Detected
              </div>
              
              {/* Overlay elements */}
              <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: '10px', height: '10px', background: 'var(--cyan)', borderRadius: '50%' }}></div>
              <div style={{ position: 'absolute', bottom: '10%', left: '25%', color: 'var(--cyan)', fontSize: '0.75rem', fontWeight: 'bold', textShadow: '1px 1px 2px black' }}>Rice: 152g (OK)</div>
              
              <div style={{ position: 'absolute', top: '20%', right: '10%', width: '10px', height: '10px', background: 'var(--red)', borderRadius: '50%' }}></div>
              <div style={{ position: 'absolute', top: '20%', right: '25%', color: 'var(--red)', fontSize: '0.75rem', fontWeight: 'bold', textShadow: '1px 1px 2px black' }}>Dal: 160g (OVER)</div>
            </div>
          </div>
        </div>

        {/* Live Weight Tracking */}
        <div className="flex-col gap-md">
          <div className="glass-card animate-slide-up delay-100" style={{ background: 'linear-gradient(135deg, rgba(200, 241, 53, 0.1), rgba(10, 10, 15, 0.8))', borderColor: 'rgba(200, 241, 53, 0.3)' }}>
            <div className="flex justify-between items-center mb-md">
              <h3 className="flex items-center gap-sm text-lime"><Scale size={20}/> Live Kitchen Scale</h3>
              <span className="text-secondary text-small">ID: SCALE_01</span>
            </div>
            <div className="text-center p-md bg-darker rounded-md border border-white/10 mb-md">
              <h2 className="text-white" style={{ fontSize: '3.5rem', fontFamily: 'monospace' }}>152<span className="text-muted" style={{ fontSize: '1.5rem' }}>g</span></h2>
              <p className="text-lime font-bold">Target: 150g ± 5g <Check size={16} className="inline" /></p>
            </div>
            <p className="text-small text-secondary text-center">Every student gets exactly the same amount. Options for 2nd helping available if requested.</p>
          </div>

          <div className="glass-card animate-slide-up delay-200" style={{ background: 'rgba(248, 113, 113, 0.05)', borderColor: 'rgba(248, 113, 113, 0.2)' }}>
            <h4 className="text-red flex items-center gap-xs mb-sm"><AlertTriangle size={16}/> Staff Alert</h4>
            <p className="text-small mb-xs text-white">Scale #2 is serving portions 20% larger than standard.</p>
            <button className="btn w-full mt-sm text-xs" style={{ background: 'rgba(248, 113, 113, 0.2)', border: '1px solid var(--red)', color: 'var(--red)' }}>Ping Staff Station</button>
          </div>
        </div>
      </div>

      {/* Adjust Portions */}
      <div className="glass-card animate-slide-up delay-300">
        <div className="flex justify-between items-center mb-lg">
          <div>
            <h3 className="text-large">Standardized Portion Settings</h3>
            <p className="text-small text-secondary">Adjust based on waste tracking AI recommendations.</p>
          </div>
          <button className="btn btn-outline flex items-center gap-xs"><Settings size={16}/> Save Configuration</button>
        </div>

        <div className="bg-cyan/10 p-sm rounded-md mb-lg border border-cyan/20 flex items-start gap-sm" style={{ background: 'rgba(0, 245, 255, 0.05)', border: '1px solid rgba(0, 245, 255, 0.2)' }}>
          <div style={{ fontSize: '1.5rem' }}>💡</div>
          <div>
            <p className="text-cyan font-bold mb-xs">AI Recommendation: Reduce Rice Portion</p>
            <p className="text-small text-secondary">Students waste 30% of rice on average during Lunch. Reducing standard portion from 180g to 150g will save 12kg of waste daily. They can still ask for more.</p>
            <button className="btn btn-primary mt-sm" style={{ padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>Apply Recommendation</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-xl">
          {[
            { id: 'rice', label: 'Steamed Rice', target: 150, unit: 'g' },
            { id: 'dal', label: 'Dal / Lentils', target: 120, unit: 'ml' },
            { id: 'sabzi', label: 'Dry Vegetable', target: 100, unit: 'g' },
            { id: 'roti', label: 'Chapati / Roti', target: 2, unit: 'pcs' },
          ].map(item => (
            <div key={item.id} className="flex items-center gap-md p-md" style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
              <div style={{ flex: 1 }}>
                <h4 className="mb-xs">{item.label}</h4>
                <div className="flex items-center gap-sm">
                  <input type="range" min="50" max="300" defaultValue={item.target} className="w-full" style={{ accentColor: 'var(--lime)' }} />
                </div>
              </div>
              <div className="text-right" style={{ minWidth: '60px' }}>
                <div className="bg-darker py-xs px-sm rounded-md border border-white/10 text-lime font-bold">
                  {item.target}{item.unit}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PortionControl;
