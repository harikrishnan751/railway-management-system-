import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Train, PhoneCall, Sparkles, Shield, Clock, Users, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div style={{ background: 'var(--bg-page)' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #0B2545 0%, #134074 100%)',
        color: 'white',
        padding: '80px 24px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-50px',
          right: '-50px',
          width: '300px',
          height: '300px',
          background: 'rgba(212, 175, 55, 0.1)',
          borderRadius: '50%',
          filter: 'blur(50px)'
        }} />

        <div style={{ maxWidth: '900px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(212, 175, 55, 0.15)',
            border: '1px solid #D4AF37',
            color: '#D4AF37',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '13px',
            fontWeight: 700,
            marginBottom: '24px'
          }}>
            <Sparkles size={16} /> Official Indian Railways AI Safety Portal
          </div>

          <h1 style={{ fontSize: '48px', fontWeight: 800, lineHeight: '1.15', marginBottom: '20px', color: 'white' }}>
            RailSafe <span style={{ color: '#D4AF37' }}>AI</span> — Next-Gen Smart Railway Security & Emergency System
          </h1>

          <p style={{ fontSize: '18px', color: '#8DA9C4', maxWidth: '750px', margin: '0 auto 36px auto', lineHeight: '1.6' }}>
            Instant 1-Click Emergency SOS dispatch, live Socket.IO train coach location tracking, AI security chatbot, multi-department complaint resolution, and real-time Railway Police integration.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <Link to="/sos" className="btn btn-danger sos-pulse-btn" style={{ padding: '14px 28px', fontSize: '16px', borderRadius: '30px' }}>
              <PhoneCall size={20} /> ONE-CLICK EMERGENCY SOS
            </Link>
            <Link to="/complaint/new" className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '16px', borderRadius: '30px', background: '#D4AF37', color: '#0B2545' }}>
              File Passenger Complaint
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section style={{ maxWidth: '1200px', margin: '-40px auto 60px auto', padding: '0 24px', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          
          <div className="card" style={{ background: 'white' }}>
            <div style={{ background: 'rgba(230, 57, 70, 0.1)', color: '#E63946', padding: '14px', borderRadius: '12px', width: 'fit-content', marginBottom: '16px' }}>
              <ShieldAlert size={28} />
            </div>
            <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Smart SOS Emergency</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              1-click trigger auto-detects upcoming station and dispatches assigned Railway Police (RPF) to coach & seat.
            </p>
          </div>

          <div className="card" style={{ background: 'white' }}>
            <div style={{ background: 'rgba(19, 64, 116, 0.1)', color: '#134074', padding: '14px', borderRadius: '12px', width: 'fit-content', marginBottom: '16px' }}>
              <Train size={28} />
            </div>
            <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Live Socket.IO Tracking</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              Track complaint status live from Pending → Police Assigned → Police En Route → Resolved.
            </p>
          </div>

          <div className="card" style={{ background: 'white' }}>
            <div style={{ background: 'rgba(42, 157, 143, 0.1)', color: '#2A9D8F', padding: '14px', borderRadius: '12px', width: 'fit-content', marginBottom: '16px' }}>
              <Sparkles size={28} />
            </div>
            <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>AI Safety Assistant</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              Smart chatbot answers passenger safety queries, IRCTC guidelines, and complaint lookups instantly.
            </p>
          </div>

        </div>
      </section>

      {/* Role Quick Access */}
      <section style={{ maxWidth: '1200px', margin: '0 auto 80px auto', padding: '0 24px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '30px', marginBottom: '36px' }}>
          Multi-Role Governance Portals
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          
          <Link to="/login" className="card" style={{ textDecoration: 'none' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#D4AF37', textTransform: 'uppercase' }}>Passenger</div>
            <h3 style={{ fontSize: '18px', margin: '6px 0' }}>Passenger Portal</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>File complaints, SOS alert, rate cleanliness & food, live track.</p>
          </Link>

          <Link to="/login" className="card" style={{ textDecoration: 'none' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#E63946', textTransform: 'uppercase' }}>Police (RPF)</div>
            <h3 style={{ fontSize: '18px', margin: '6px 0' }}>RPF Command Center</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Accept cases, view passenger coach/seat location, update status.</p>
          </Link>

          <Link to="/login" className="card" style={{ textDecoration: 'none' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#134074', textTransform: 'uppercase' }}>Station Master</div>
            <h3 style={{ fontSize: '18px', margin: '6px 0' }}>Station Management</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Station staff roster, pending complaints, station cleanliness score.</p>
          </Link>

          <Link to="/login" className="card" style={{ textDecoration: 'none' }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#2A9D8F', textTransform: 'uppercase' }}>Admin</div>
            <h3 style={{ fontSize: '18px', margin: '6px 0' }}>System Administrator</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Full system access, AI analytics, audit logs, PDF exports.</p>
          </Link>

        </div>
      </section>
    </div>
  );
};

export default LandingPage;
