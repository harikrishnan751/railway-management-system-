import React from 'react';
import { Phone, Mail, MapPin, ShieldAlert } from 'lucide-react';

const ContactPage = () => {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="card" style={{ padding: '36px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Emergency & Support Contact Center</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginTop: '20px' }}>
          <div style={{ background: 'rgba(230,57,70,0.1)', padding: '20px', borderRadius: '14px', border: '1px solid #E63946' }}>
            <Phone size={28} color="#E63946" style={{ marginBottom: '8px' }} />
            <h3 style={{ fontSize: '16px', color: '#E63946' }}>RPF Security Helpline</h3>
            <div style={{ fontSize: '24px', fontWeight: 800, margin: '6px 0' }}>182</div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>24/7 Railway Protection Force Dispatch</p>
          </div>

          <div style={{ background: 'rgba(19,64,116,0.1)', padding: '20px', borderRadius: '14px', border: '1px solid #134074' }}>
            <Phone size={28} color="#134074" style={{ marginBottom: '8px' }} />
            <h3 style={{ fontSize: '16px', color: '#134074' }}>Rail Madad Center</h3>
            <div style={{ fontSize: '24px', fontWeight: 800, margin: '6px 0' }}>139</div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>General Complaints & Assistance</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
