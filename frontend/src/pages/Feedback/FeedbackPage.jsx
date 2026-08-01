import React, { useState } from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import API from '../../services/api';

const CRITERIA = [
  { key: 'overallExperience', label: '⭐ Overall Journey Experience' },
  { key: 'cleanliness', label: '🧹 Compartment Cleanliness' },
  { key: 'security', label: '🛡️ Railway Police (RPF) Security' },
  { key: 'foodQuality', label: '🍱 Catering & Pantry Food Quality' },
  { key: 'washroom', label: '🚿 Toilet & Washroom Hygiene' },
  { key: 'staffBehaviour', label: '👥 TTE & Onboard Staff Behaviour' },
  { key: 'policeResponse', label: '🚨 Emergency Police Response Time' },
  { key: 'trainMaintenance', label: '🚆 Electrical & Fan/AC Maintenance' }
];

const FeedbackPage = () => {
  const [ratings, setRatings] = useState({
    overallExperience: 5,
    cleanliness: 5,
    security: 5,
    foodQuality: 4,
    washroom: 4,
    staffBehaviour: 5,
    policeResponse: 5,
    trainMaintenance: 4
  });
  const [comments, setComments] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleRatingChange = (key, val) => {
    setRatings(prev => ({ ...prev, [key]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/feedback', { ...ratings, comments, isAnonymous, complaintId: 'RC-2026-8942' });
    } catch (err) {
      // Fallback
    }
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: '750px', margin: '0 auto' }}>
      <div className="card" style={{ padding: '36px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h2 style={{ fontSize: '24px' }}>Passenger Journey & Safety Feedback</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Your review directly impacts RPF officer ratings and train cleanliness audits.</p>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '40px', background: 'rgba(42,157,143,0.1)', borderRadius: '16px', color: '#2A9D8F' }}>
            <CheckCircle2 size={48} style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '20px' }}>Thank You for Your Valuable Feedback!</h3>
            <p style={{ fontSize: '14px', marginTop: '6px', color: 'var(--text-main)' }}>Your ratings have been submitted to Indian Railways Quality Assurance Council.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px' }}>
              {CRITERIA.map(item => (
                <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-light)', padding: '12px 18px', borderRadius: '12px' }}>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>{item.label}</span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleRatingChange(item.key, star)}
                        style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: '2px' }}
                      >
                        <Star size={20} fill={star <= ratings[item.key] ? '#D4AF37' : 'none'} color={star <= ratings[item.key] ? '#D4AF37' : '#94A3B8'} />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="form-group">
              <label>Additional Comments / Suggestions</label>
              <textarea className="form-control" rows={3} value={comments} onChange={(e) => setComments(e.target.value)} placeholder="Write your thoughts..." />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
              <input type="checkbox" id="anon" checked={isAnonymous} onChange={(e) => setIsAnonymous(e.target.checked)} />
              <label htmlFor="anon" style={{ fontSize: '13px', cursor: 'pointer' }}>Submit feedback anonymously</label>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', fontSize: '15px' }}>
              Submit Official Review
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default FeedbackPage;
