import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Utensils, Star, Calendar, ChevronRight, Bell } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [menuData, setMenuData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Using hardcoded userId=1 for demo purposes
        const [userRes, menuRes] = await Promise.all([
          axios.get('http://localhost:5000/api/dashboard/1').catch(() => ({ data: null })),
          axios.get('http://localhost:5000/api/menu').catch(() => ({ data: null }))
        ]);

        if (userRes.data) setUserData(userRes.data);
        if (menuRes.data) setMenuData(menuRes.data);
        
        if (!userRes.data && !menuRes.data) {
          setError("Could not connect to the backend API. Please make sure the Node.js and MySQL servers are running.");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center" style={{ height: '60vh' }}><div className="text-lime" style={{ fontSize: '2rem', animation: 'pulse-glow 1.5s infinite' }}>Loading...</div></div>;
  }

  // Fallback to mock data if API fails so the UI doesn't break during dev
  const user = userData?.user || { name: 'Vansh Sharma', balance: 2450, streak: 3 };
  const stats = userData?.stats || { attendanceCount: 18, avgRating: 4.2 };
  
  const defaultMenu = [
    { type: 'Breakfast', status: 'past', items: { items: [{name: 'Idli & Sambar'}, {name: 'Coffee / Tea'}] } },
    { type: 'Lunch', status: 'active', items: { items: [{name: 'Rajma Masala'}, {name: 'Jeera Rice'}, {name: 'Aloo Gobi'}] } },
    { type: 'Dinner', status: 'upcoming', items: { items: [{name: 'Paneer Butter Masala'}, {name: 'Dal Tadka'}] } }
  ];
  const menu = menuData || defaultMenu;

  return (
    <div className="animate-fade-in">
      {error && (
        <div className="bg-red/10 p-sm rounded-md mb-md flex items-center gap-sm" style={{ background: 'rgba(248, 113, 113, 0.1)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(248, 113, 113, 0.2)' }}>
          <span className="text-red">⚠️ API Connection Error: {error} (Showing cached data)</span>
        </div>
      )}

      {/* Hero Section */}
      <div className="flex justify-between items-center mb-xl">
        <div>
          <h1 className="hero-text" style={{ fontSize: '3rem', marginBottom: 'var(--spacing-xs)' }}>
            Hey, <span className="text-lime">{user.name.split(' ')[0]}! 👋</span>
          </h1>
          <p className="text-secondary">Tuesday, April 14, 2026 • 12:45 PM</p>
        </div>
        
        {/* Mood Selector (Desktop) */}
        <div className="desktop-only glass-card p-sm flex items-center gap-sm">
          <span className="text-small text-muted">Feeling:</span>
          <button style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.2)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>🤤</button>
          <button style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', transition: 'transform 0.2s', opacity: 0.5 }}>😴</button>
          <button style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', transition: 'transform 0.2s', opacity: 0.5 }}>📚</button>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-4 mb-xl">
        {/* Card 1: Attendance */}
        <div className="glass-card interactive animate-slide-up delay-100">
          <div className="flex justify-between items-start mb-md">
            <div>
              <p className="text-sm font-bold text-muted text-uppercase">Attendance</p>
              <h2 className="text-lime" style={{ fontSize: '2.5rem' }}>{stats.attendanceCount}/25</h2>
            </div>
            <div className="badge badge-green">{Math.round((stats.attendanceCount/25)*100)}%</div>
          </div>
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginBottom: 'var(--spacing-sm)' }}>
            <div style={{ width: `${(stats.attendanceCount/25)*100}%`, height: '100%', background: 'var(--lime)', borderRadius: '3px' }}></div>
          </div>
          <div className="flex justify-between items-center mt-md text-small">
            <span className="text-orange">🔥 {user.streak} day streak</span>
            <Link to="/attendance" className="text-cyan font-bold" style={{ textDecoration: 'none' }}>History →</Link>
          </div>
        </div>

        {/* Card 2: Balance */}
        <div className="glass-card interactive animate-slide-up delay-200">
          <div className="flex justify-between items-start mb-md">
            <div>
              <p className="text-sm font-bold text-muted text-uppercase">Mess Balance</p>
              <h2 className="text-pink" style={{ fontSize: '2.5rem' }}>₹{user.balance}</h2>
            </div>
            <div className="badge badge-yellow">Pay Soon</div>
          </div>
          <p className="text-small text-secondary mb-md">Due on: 30 April 2026</p>
          <Link to="/payment" className="btn btn-outline" style={{ width: '100%', fontSize: '0.875rem' }}>Pay Now</Link>
        </div>

        {/* Card 3: Ratings */}
        <div className="glass-card interactive animate-slide-up delay-300">
          <div className="flex justify-between items-start mb-md">
            <div>
              <p className="text-sm font-bold text-muted text-uppercase">Avg Rating</p>
              <h2 className="text-cyan" style={{ fontSize: '2.5rem' }}>{stats.avgRating}/5 <span style={{ fontSize: '1.5rem' }}>⭐</span></h2>
            </div>
          </div>
          <p className="text-small text-secondary mb-md">Meals rated this month: 12</p>
          <Link to="/rate" className="btn btn-primary" style={{ width: '100%', fontSize: '0.875rem' }}>Rate Today's Meal</Link>
        </div>

        {/* Card 4: Favorite */}
        <div className="glass-card interactive animate-slide-up delay-400" style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, width: '100px', height: '100px', background: 'radial-gradient(circle, var(--orange) 0%, transparent 70%)', opacity: 0.2, borderRadius: '50%' }}></div>
          <p className="text-sm font-bold text-muted text-uppercase mb-md">Your Favorite</p>
          <h3 className="text-orange mb-xs" style={{ fontSize: '1.25rem' }}>Butter Paneer Masala</h3>
          <p className="text-small text-secondary mb-md">Had 5 times • 4.8/5 avg</p>
          <div className="flex items-center gap-sm mt-auto">
            <span className="badge badge-cyan">Coming Friday!</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3">
        {/* Main Content Area */}
        <div className="col-span-2" style={{ gridColumn: 'span 2' }}>
          <div className="flex justify-between items-center mb-md">
            <h2 style={{ fontSize: '1.5rem' }}>Today's Menu</h2>
            <Link to="/menu" className="text-cyan font-bold" style={{ textDecoration: 'none', fontSize: '0.875rem' }}>View Full Menu →</Link>
          </div>

          {menu.map((meal, index) => {
            const isPast = meal.status === 'past';
            const isActive = meal.status === 'active';
            
            // Handle JSON parsing if it comes as string from DB
            let mealItems = [];
            try {
              const parsed = typeof meal.items === 'string' ? JSON.parse(meal.items) : meal.items;
              mealItems = parsed.items || [];
            } catch (e) { mealItems = []; }

            if (isPast) {
              return (
                <div key={index} className="glass-card mb-lg animate-slide-up delay-200" style={{ borderLeft: '4px solid var(--text-muted)', opacity: 0.7 }}>
                  <div className="flex justify-between items-center mb-md">
                    <h3 className="flex items-center gap-sm"><span className="text-muted">☀️ {meal.type}</span></h3>
                    <span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>Closed</span>
                  </div>
                  <p className="text-secondary">{mealItems.map(i => i.name).join(', ')}</p>
                </div>
              );
            }

            if (isActive) {
              return (
                <div key={index} className="glass-card mb-lg animate-slide-up delay-300" style={{ borderLeft: '4px solid var(--green)', transform: 'scale(1.02)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
                  <div className="flex justify-between items-center mb-md">
                    <h3 className="flex items-center gap-sm text-lime"><span>🍽️ {meal.type}</span></h3>
                    <span className="badge badge-green" style={{ animation: 'pulse-glow 2s infinite' }}>Live Now</span>
                  </div>
                  <div className="flex gap-md mb-md">
                    <div style={{ flex: 1 }}>
                      <ul style={{ listStyle: 'none', color: 'var(--text-primary)' }}>
                        {mealItems.map((item, i) => (
                          <li key={i} style={{ marginBottom: '4px' }}>• {item.name}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-md" style={{ borderTop: '1px solid var(--border)', paddingTop: 'var(--spacing-md)' }}>
                    <Link to="/rate" className="btn btn-primary" style={{ padding: '0.25rem 1rem', height: 'auto', fontSize: '0.875rem' }}>Rate Now</Link>
                  </div>
                </div>
              );
            }

            return (
              <div key={index} className="glass-card animate-slide-up delay-400" style={{ borderLeft: '4px solid var(--border)' }}>
                <div className="flex justify-between items-center mb-md">
                  <h3 className="flex items-center gap-sm"><span className="text-muted">🌙 {meal.type}</span></h3>
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>Upcoming</span>
                </div>
                <p className="text-secondary">{mealItems.map(i => i.name).join(', ')}</p>
              </div>
            );
          })}
        </div>

        {/* Right Sidebar Widget Area */}
        <div className="flex-col gap-lg desktop-only">
          {/* Announcements */}
          <div className="glass-card animate-slide-up delay-200" style={{ padding: 'var(--spacing-md)' }}>
            <div className="flex justify-between items-center mb-md">
              <h3 style={{ fontSize: '1.125rem' }}>Announcements</h3>
              <Bell size={16} className="text-pink" />
            </div>
            <div style={{ marginBottom: 'var(--spacing-md)', paddingBottom: 'var(--spacing-sm)', borderBottom: '1px solid var(--border)' }}>
              <div className="flex justify-between items-start">
                <h4 style={{ fontSize: '0.875rem', marginBottom: '4px' }}>Special Dinner on Friday!</h4>
                <span style={{ width: '8px', height: '8px', background: 'var(--lime)', borderRadius: '50%', marginTop: '4px' }}></span>
              </div>
              <p className="text-small text-secondary">Join us for a grand feast celebrating the annual fest.</p>
            </div>
          </div>
          
          {/* Admin Access (Demo purpose) */}
          <div className="glass-card animate-slide-up delay-300" style={{ padding: 'var(--spacing-md)', background: 'rgba(0, 245, 255, 0.05)', borderColor: 'rgba(0, 245, 255, 0.2)' }}>
            <h3 className="text-cyan mb-sm" style={{ fontSize: '1.125rem' }}>Staff Portal</h3>
            <p className="text-small text-secondary mb-md">Access AI forecasting, feedback analytics, and waste tracking.</p>
            <Link to="/admin" className="btn btn-outline w-full" style={{ borderColor: 'var(--cyan)', color: 'var(--cyan)' }}>Open Admin Dashboard</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
