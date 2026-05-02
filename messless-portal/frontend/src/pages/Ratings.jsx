import React from 'react';
import { Star, Filter, Heart, MessageCircle, MoreVertical } from 'lucide-react';

const Ratings = () => {
  const history = [
    {
      id: 1,
      meal: 'Rajma Masala & Rice',
      type: 'Lunch',
      date: '14 Apr 2026',
      rating: 4,
      feedback: 'The rajma was excellent today, but the rice was a bit cold.',
      tags: ['Delicious', 'Cold'],
      likes: 12,
      comments: 1,
      reply: 'Thanks Vansh! We will make sure the rice warmers are turned up.'
    },
    {
      id: 2,
      meal: 'Idli & Sambar',
      type: 'Breakfast',
      date: '13 Apr 2026',
      rating: 5,
      feedback: 'Coconut chutney was perfectly made. Keep it up!',
      tags: ['Perfect', 'Delicious'],
      likes: 5,
      comments: 0
    },
    {
      id: 3,
      meal: 'Aloo Paratha',
      type: 'Breakfast',
      date: '11 Apr 2026',
      rating: 2,
      feedback: 'Way too oily today, could barely eat it.',
      tags: ['Too much oil'],
      likes: 45,
      comments: 2
    }
  ];

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-end mb-lg">
        <div>
          <h1 className="hero-text" style={{ fontSize: '2.5rem' }}>My <span className="text-cyan">Ratings</span></h1>
          <p className="text-secondary">Your feedback history and impact.</p>
        </div>
        
        <button className="btn btn-outline">
          <Filter size={16} /> Filter
        </button>
      </div>

      <div className="grid grid-cols-4 gap-md mb-xl">
        <div className="glass-card text-center animate-slide-up delay-100">
          <p className="text-sm font-bold text-muted text-uppercase mb-xs">Meals Rated</p>
          <h2 className="text-primary" style={{ fontSize: '2.5rem' }}>45</h2>
        </div>
        <div className="glass-card text-center animate-slide-up delay-200">
          <p className="text-sm font-bold text-muted text-uppercase mb-xs">Avg Given</p>
          <h2 className="text-cyan" style={{ fontSize: '2.5rem' }}>4.1 <span style={{ fontSize: '1.25rem' }}>⭐</span></h2>
        </div>
        <div className="glass-card text-center animate-slide-up delay-300">
          <p className="text-sm font-bold text-muted text-uppercase mb-xs">Helpful Votes</p>
          <h2 className="text-pink" style={{ fontSize: '2.5rem' }}>128 <span style={{ fontSize: '1.25rem' }}>❤️</span></h2>
        </div>
        <div className="glass-card text-center animate-slide-up delay-400" style={{ background: 'rgba(200, 241, 53, 0.1)', borderColor: 'rgba(200, 241, 53, 0.3)' }}>
          <p className="text-sm font-bold text-lime text-uppercase mb-xs">Status</p>
          <h2 className="text-lime mt-sm" style={{ fontSize: '1.5rem' }}>Top 10% Rater</h2>
        </div>
      </div>

      <div className="flex-col gap-md">
        {history.map((item, idx) => (
          <div key={item.id} className={`glass-card animate-slide-up delay-${(idx+1)*100}`}>
            <div className="flex justify-between items-start mb-md">
              <div>
                <div className="flex items-center gap-sm mb-xs">
                  <h3 style={{ fontSize: '1.25rem' }}>{item.meal}</h3>
                  <span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>{item.type}</span>
                </div>
                <p className="text-small text-secondary">{item.date}</p>
              </div>
              
              <div className="flex items-center gap-sm">
                <div className="flex">
                  {[1,2,3,4,5].map(star => (
                    <Star key={star} size={18} fill={star <= item.rating ? 'var(--cyan)' : 'transparent'} color={star <= item.rating ? 'var(--cyan)' : 'var(--border)'} />
                  ))}
                </div>
                <button style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><MoreVertical size={18}/></button>
              </div>
            </div>

            <p className="mb-md" style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>"{item.feedback}"</p>
            
            <div className="flex gap-sm mb-md">
              {item.tags.map(tag => (
                <span key={tag} className="text-xs text-muted" style={{ fontSize: '0.75rem', border: '1px solid rgba(255,255,255,0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px', background: 'rgba(0,0,0,0.3)' }}>
                  {tag}
                </span>
              ))}
            </div>

            {item.reply && (
              <div className="p-sm mb-md" style={{ background: 'rgba(0, 245, 255, 0.05)', borderLeft: '3px solid var(--cyan)', borderRadius: '0 var(--radius-sm) var(--radius-sm) 0' }}>
                <p className="text-small text-cyan font-bold mb-xs">Staff Reply</p>
                <p className="text-small text-secondary">{item.reply}</p>
              </div>
            )}

            <div className="flex items-center gap-lg mt-md pt-sm text-small text-muted" style={{ borderTop: '1px solid var(--border)' }}>
              <button className="flex items-center gap-xs" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', transition: 'color 0.2s' }} onMouseOver={e=>e.currentTarget.style.color='var(--pink)'} onMouseOut={e=>e.currentTarget.style.color='var(--text-muted)'}>
                <Heart size={16} /> {item.likes} Helpful
              </button>
              <button className="flex items-center gap-xs" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <MessageCircle size={16} /> {item.comments} Comments
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ratings;
