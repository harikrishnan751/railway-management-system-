import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <div className="card" style={{ maxWidth: '480px', margin: '0 auto', padding: '40px' }}>
        <ShieldAlert size={60} color="#E63946" style={{ marginBottom: '16px' }} />
        <h1 style={{ fontSize: '36px', color: 'var(--primary-navy)' }}>404 — Page Not Found</h1>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '12px 0 24px 0' }}>
          The railway portal link you accessed does not exist or has been relocated.
        </p>
        <Link to="/" className="btn btn-primary" style={{ padding: '12px 24px' }}>
          <ArrowLeft size={16} /> Return to Safety Portal
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
