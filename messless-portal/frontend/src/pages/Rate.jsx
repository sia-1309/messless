import React, { useState } from 'react';
import { Star, ThumbsUp, ThumbsDown, Camera, MessageSquare } from 'lucide-react';

const Rate = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [submitted, setSubmitted] = useState(false);

  const tags = [
    { category: 'Quality', items: ['Under-cooked', 'Over-cooked', 'Perfect', 'Cold'] },
    { category: 'Quantity', items: ['Too little', 'Just right', 'Too much'] },
    { category: 'Taste', items: ['Too salty', 'Too bland', 'Too spicy', 'Delicious'] }
  ];

  const handleTagToggle = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const getEmoji = (r) => {
    switch(r) {
      case 1: return '🤢 Bad';
      case 2: return '😕 Okay-ish';
      case 3: return '😐 Good';
      case 4: return '🙂 Very Good';
      case 5: return '😍 Excellent';
      default: return 'Select rating';
    }
  };

  if (submitted) {
    return (
      <div className="animate-fade-in flex-col items-center justify-center text-center" style={{ minHeight: '60vh' }}>
        <div style={{ fontSize: '5rem', animation: 'slideUp 0.5s ease-out, float 3s ease-in-out infinite' }}>🎉</div>
        <h1 className="text-lime mt-md mb-sm" style={{ fontSize: '2.5rem' }}>Feedback Submitted!</h1>
        <p className="text-secondary max-w-md mx-auto mb-xl">Thank you! Your feedback goes directly to the kitchen staff and helps us improve the food quality for everyone.</p>
        <div className="flex gap-md">
          <button className="btn btn-outline" onClick={() => setSubmitted(false)}>Rate Another Meal</button>
          <button className="btn btn-primary" onClick={() => window.location.href='/ratings'}>View My Ratings</button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-3xl mx-auto" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="hero-text mb-lg" style={{ fontSize: '2.5rem' }}>Rate <span className="text-orange">Today's Lunch</span></h1>
      
      <div className="glass-card animate-slide-up p-0 overflow-hidden mb-lg">
        {/* Meal Header */}
        <div className="flex items-center gap-md p-md" style={{ background: 'rgba(255, 107, 53, 0.1)', borderBottom: '1px solid var(--border)' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-sm)', background: 'url(https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=200&q=80) center/cover' }}></div>
          <div>
            <h3 className="text-orange mb-xs" style={{ fontSize: '1.5rem' }}>Rajma Masala & Rice</h3>
            <p className="text-secondary text-small">Tuesday, April 14 • 12:30 PM</p>
          </div>
        </div>

        <div className="p-xl text-center">
          <h4 className="mb-md text-muted font-normal">How was your meal?</h4>
          
          {/* Star Rating */}
          <div className="flex justify-center gap-sm mb-sm" style={{ cursor: 'pointer' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star} 
                size={48} 
                fill={(hoverRating || rating) >= star ? 'var(--orange)' : 'transparent'} 
                color={(hoverRating || rating) >= star ? 'var(--orange)' : 'var(--text-muted)'}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                style={{ transition: 'all 0.2s', transform: hoverRating === star ? 'scale(1.2)' : 'scale(1)' }}
              />
            ))}
          </div>
          <p className="text-large text-orange font-bold" style={{ minHeight: '30px' }}>
            {(hoverRating || rating) > 0 ? getEmoji(hoverRating || rating) : ''}
          </p>
        </div>

        {/* Feedback Details (Shows after rating selected) */}
        <div style={{ padding: '0 var(--spacing-xl) var(--spacing-xl)', opacity: rating > 0 ? 1 : 0.5, pointerEvents: rating > 0 ? 'auto' : 'none', transition: 'opacity 0.3s' }}>
          
          <div className="mb-lg">
            <h4 className="mb-sm text-small text-muted text-uppercase">What stood out? (Select all that apply)</h4>
            {tags.map((group, idx) => (
              <div key={idx} className="mb-sm">
                <span className="text-small text-secondary inline-block mb-xs w-full">{group.category}:</span>
                <div className="flex flex-wrap gap-sm">
                  {group.items.map(tag => (
                    <button 
                      key={tag}
                      onClick={() => handleTagToggle(tag)}
                      className="badge"
                      style={{ 
                        background: selectedTags.includes(tag) ? 'rgba(255, 107, 53, 0.2)' : 'rgba(255,255,255,0.05)', 
                        color: selectedTags.includes(tag) ? 'var(--orange)' : 'var(--text-secondary)',
                        border: selectedTags.includes(tag) ? '1px solid var(--orange)' : '1px solid var(--border)',
                        padding: '0.5rem 1rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mb-lg">
            <h4 className="mb-sm text-small text-muted text-uppercase">Additional Comments</h4>
            <div className="relative">
              <MessageSquare size={18} style={{ position: 'absolute', top: '12px', left: '12px', color: 'var(--text-muted)' }} />
              <textarea 
                className="w-full" 
                placeholder="The rajma was excellent today, but the rice was a bit cold..."
                style={{ 
                  background: 'rgba(255,255,255,0.03)', 
                  border: '1px solid var(--border)', 
                  borderRadius: 'var(--radius-md)', 
                  padding: '0.75rem 1rem 0.75rem 2.5rem', 
                  color: 'var(--text-primary)',
                  minHeight: '100px',
                  resize: 'vertical',
                  fontFamily: 'var(--font-body)'
                }}
              ></textarea>
            </div>
          </div>

          <button 
            className="btn btn-primary w-full animate-pulse" 
            style={{ height: '56px', fontSize: '1.125rem' }}
            disabled={rating === 0}
            onClick={() => setSubmitted(true)}
          >
            Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

export default Rate;
