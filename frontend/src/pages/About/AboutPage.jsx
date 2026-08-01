import React from 'react';
import { Shield, Sparkles, Train, Users } from 'lucide-react';

const AboutPage = () => {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div className="card" style={{ padding: '36px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Shield size={48} color="#D4AF37" style={{ marginBottom: '12px' }} />
          <h1 style={{ fontSize: '32px' }}>About RailSafe AI</h1>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)' }}>Enterprise Passenger Safety & Emergency Response Platform</p>
        </div>

        <div style={{ fontSize: '15px', lineHeight: '1.8', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <p>
            <strong>RailSafe AI</strong> is a full-stack Railway Management and Security System engineered to modernize Indian Railways passenger safety, complaint management, and real-time police dispatching.
          </p>
          <p>
            By integrating 1-Click Emergency SOS, dynamic station-police auto matching, live Socket.IO tracking, multi-criteria passenger feedback, and an embedded AI Assistant, RailSafe AI ensures rapid security intervention within minutes of alert registration.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
