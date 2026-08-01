import React from 'react';
import { Shield, Phone, Mail, Globe, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      background: 'var(--primary-navy)',
      color: '#8DA9C4',
      padding: '40px 32px 20px 32px',
      borderTop: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '32px',
        marginBottom: '32px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'white', fontWeight: 800, fontSize: '18px', marginBottom: '12px' }}>
            <Shield color="#D4AF37" size={24} /> RailSafe AI Portal
          </div>
          <p style={{ fontSize: '13px', lineHeight: '1.6' }}>
            Next-Generation AI Railway Management & Passenger Safety Command System powered by Ministry of Railways Security Standards.
          </p>
        </div>

        <div>
          <h4 style={{ color: 'white', marginBottom: '14px', fontSize: '14px', textTransform: 'uppercase' }}>Quick Emergency Contact</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={14} color="#E63946" /> RPF Security Helpline: <strong>182</strong></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={14} color="#D4AF37" /> Rail Madad Helpline: <strong>139</strong></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mail size={14} /> support@railsafe.gov.in</div>
          </div>
        </div>

        <div>
          <h4 style={{ color: 'white', marginBottom: '14px', fontSize: '14px', textTransform: 'uppercase' }}>Portals & Guidelines</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
            <div>IRCTC E-Catering Safety</div>
            <div>RPF Quick Action Squads</div>
            <div>Women Passenger Safety Protocol</div>
            <div>Cyber Complaint Bureau</div>
          </div>
        </div>

        <div>
          <h4 style={{ color: 'white', marginBottom: '14px', fontSize: '14px', textTransform: 'uppercase' }}>System Status</h4>
          <div style={{
            background: 'rgba(42, 157, 143, 0.15)',
            border: '1px solid #2A9D8F',
            color: '#2A9D8F',
            padding: '10px 14px',
            borderRadius: '8px',
            fontSize: '12px',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2A9D8F' }}></span>
            Socket.IO Dispatch Engine Online
          </div>
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        paddingTop: '20px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        fontSize: '12px'
      }}>
        © 2026 RailSafe AI – Smart Railway Safety Portal. Designed for Excellence & Passenger Security.
      </div>
    </footer>
  );
};

export default Footer;
