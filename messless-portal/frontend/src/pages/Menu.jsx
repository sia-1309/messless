import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Info, Star } from 'lucide-react';
import axios from 'axios';

const Menu = () => {
  const [selectedDay, setSelectedDay] = useState('Today');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const days = ['Yesterday', 'Today', 'Tomorrow', 'Thursday', 'Friday'];

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://localhost:5000/api/menu').catch(() => ({ data: null }));
        
        if (response.data && response.data.length > 0) {
          // Format DB data
          const formattedMeals = response.data.map(m => {
            let items = [];
            try {
              const parsed = typeof m.items === 'string' ? JSON.parse(m.items) : m.items;
              items = parsed.items || [];
            } catch (e) { items = []; }
            
            return {
              id: m.id,
              type: m.type,
              time: m.type === 'Breakfast' ? '7:00 AM - 9:00 AM' : m.type === 'Lunch' ? '12:30 PM - 2:00 PM' : '7:00 PM - 9:00 PM',
              status: m.status,
              items: items.map(i => ({ name: i.name, tags: i.tags || [], cal: i.cal || 200, rating: i.rating }))
            };
          });
          setMeals(formattedMeals);
        } else {
          // Fallback if API fails
          setError("API Connection Error: Showing cached fallback menu.");
          setMeals(fallbackMeals);
        }
      } catch (err) {
        setError(err.message);
        setMeals(fallbackMeals);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [selectedDay]);

  const fallbackMeals = [
    {
      id: 1, type: 'Breakfast', time: '7:00 AM - 9:00 AM', status: 'past',
      items: [
        { name: 'Idli & Sambar', tags: ['Veg'], cal: 320, rating: 4.1 },
        { name: 'Coconut Chutney', tags: ['Nuts'], cal: 120 },
        { name: 'Coffee / Tea', tags: [], cal: 80 }
      ]
    },
    {
      id: 2, type: 'Lunch', time: '12:30 PM - 2:00 PM', status: 'active',
      items: [
        { name: 'Rajma Masala', tags: ['Veg', 'Spicy'], cal: 450, rating: 4.5 },
        { name: 'Jeera Rice', tags: ['Veg'], cal: 210 },
        { name: 'Aloo Gobi', tags: ['Veg'], cal: 180, rating: 3.8 }
      ]
    },
    {
      id: 3, type: 'Dinner', time: '7:00 PM - 9:00 PM', status: 'upcoming',
      items: [
        { name: 'Paneer Butter Masala', tags: ['Veg', 'Dairy'], cal: 520, rating: 4.8 },
        { name: 'Dal Tadka', tags: ['Veg'], cal: 240, rating: 4.2 }
      ]
    }
  ];

  if (loading) {
    return <div className="flex justify-center items-center" style={{ height: '60vh' }}><div className="text-lime" style={{ fontSize: '2rem', animation: 'pulse-glow 1.5s infinite' }}>Loading Menu...</div></div>;
  }

  return (
    <div className="animate-fade-in">
      {error && (
        <div className="bg-red/10 p-sm rounded-md mb-md flex items-center gap-sm" style={{ background: 'rgba(248, 113, 113, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(248, 113, 113, 0.2)' }}>
          <span className="text-red">⚠️ {error}</span>
        </div>
      )}

      <div className="flex justify-between items-center mb-lg flex-wrap gap-md">
        <h1 className="hero-text" style={{ fontSize: '2.5rem' }}>Daily <span className="text-cyan">Menu</span></h1>
        
        {/* Date Selector */}
        <div className="glass-card p-xs flex items-center gap-sm" style={{ padding: '0.25rem', borderRadius: 'var(--radius-full)' }}>
          <button className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}><ChevronLeft size={16} /></button>
          <div className="flex gap-xs overflow-x-auto hide-scrollbar" style={{ maxWidth: '300px' }}>
            {days.map(day => (
              <button 
                key={day}
                onClick={() => setSelectedDay(day)}
                style={{ 
                  background: selectedDay === day ? 'var(--cyan)' : 'transparent',
                  color: selectedDay === day ? 'var(--darker)' : 'var(--text-secondary)',
                  border: 'none',
                  padding: '0.25rem 1rem',
                  borderRadius: 'var(--radius-full)',
                  fontWeight: selectedDay === day ? 600 : 400,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s'
                }}
              >
                {day}
              </button>
            ))}
          </div>
          <button className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}><ChevronRight size={16} /></button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-xl">
        {meals.map((meal, idx) => (
          <div 
            key={meal.id} 
            className={`glass-card animate-slide-up delay-${(idx+1)*100} flex-col`}
            style={{
              borderColor: meal.status === 'active' ? 'var(--cyan)' : 'var(--border)',
              boxShadow: meal.status === 'active' ? '0 0 20px rgba(0, 245, 255, 0.1)' : 'none',
              opacity: meal.status === 'past' ? 0.7 : 1,
              transform: meal.status === 'active' ? 'scale(1.02)' : 'scale(1)'
            }}
          >
            <div className="flex justify-between items-center mb-md pb-sm" style={{ borderBottom: '1px solid var(--border)' }}>
              <div>
                <h2 style={{ fontSize: '1.5rem', color: meal.status === 'active' ? 'var(--cyan)' : 'var(--text-primary)' }}>{meal.type}</h2>
                <p className="text-small text-secondary">{meal.time}</p>
              </div>
              {meal.status === 'active' && <span className="badge badge-cyan" style={{ animation: 'pulse-glow 2s infinite' }}>Live Now</span>}
              {meal.status === 'upcoming' && <span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>Starts in 6h</span>}
            </div>

            <div className="flex-col gap-md flex-1">
              {meal.items.map((item, i) => (
                <div key={i} className="flex gap-md" style={{ padding: 'var(--spacing-sm) 0' }}>
                  <div style={{ flex: 1 }}>
                    <div className="flex justify-between items-start">
                      <h4 style={{ fontSize: '1.125rem', marginBottom: '4px' }}>{item.name}</h4>
                      {item.rating && (
                        <div className="flex items-center gap-xs text-small">
                          <Star size={12} className="text-lime" fill="currentColor" />
                          <span>{item.rating}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-xs flex-wrap mt-xs">
                      {item.tags && item.tags.map(tag => (
                        <span key={tag} className="text-xs text-muted" style={{ fontSize: '0.7rem', border: '1px solid rgba(255,255,255,0.1)', padding: '0 4px', borderRadius: '4px' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-md pt-md flex justify-between items-center" style={{ borderTop: '1px solid var(--border)' }}>
              <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', fontSize: '0.875rem' }}>
                <Info size={16} /> Nutrition Info
              </button>
              
              {meal.status === 'past' && <button className="btn btn-outline" style={{ padding: '0.25rem 1rem', fontSize: '0.875rem' }}>Rate</button>}
              {meal.status === 'active' && <button className="btn btn-primary" style={{ padding: '0.25rem 1rem', fontSize: '0.875rem', background: 'linear-gradient(90deg, var(--cyan), #4fc3f7)' }}>Rate Meal</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
