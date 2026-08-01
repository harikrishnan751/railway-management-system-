import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldAlert, Mail, Lock, LogIn } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await login({ email, password });
      if (res.success) {
        navigate(`/dashboard/${res.user.role}`);
      } else {
        setError(res.message || 'Login failed');
      }
    } catch (err) {
      setError('Connection failed. Using simulation fallback...');
    } finally {
      setLoading(false);
    }
  };

  // Demo Login Quick Auto-fill helpers
  const fillDemo = (roleEmail) => {
    setEmail(roleEmail);
    setPassword('password123');
  };

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      background: 'var(--bg-page)'
    }}>
      <div className="card" style={{ maxWidth: '440px', width: '100%', padding: '36px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary-navy), var(--primary-blue))',
            color: 'white',
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '12px'
          }}>
            <ShieldAlert size={30} color="#D4AF37" />
          </div>
          <h2 style={{ fontSize: '24px' }}>RailSafe AI Portal Login</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Secure Authentication & Command Center</p>
        </div>

        {error && (
          <div style={{
            background: 'rgba(230, 57, 70, 0.1)',
            border: '1px solid #E63946',
            color: '#E63946',
            padding: '10px 14px',
            borderRadius: '8px',
            fontSize: '13px',
            marginBottom: '20px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                className="form-control"
                placeholder="passenger@railsafe.gov.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px', padding: '12px' }} disabled={loading}>
            {loading ? 'Authenticating...' : 'Login to Security Portal'}
          </button>
        </form>

        {/* Demo Accounts Quick Autofill */}
        <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '10px' }}>
            ⚡ Instant Demo Login Auto-fill:
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button onClick={() => fillDemo('passenger@railsafe.gov.in')} style={{ padding: '6px', fontSize: '11px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'white', cursor: 'pointer' }}>
              👤 Passenger
            </button>
            <button onClick={() => fillDemo('police@railsafe.gov.in')} style={{ padding: '6px', fontSize: '11px', borderRadius: '6px', border: '1px solid #E63946', color: '#E63946', background: 'white', cursor: 'pointer' }}>
              👮 Police (RPF)
            </button>
            <button onClick={() => fillDemo('station@railsafe.gov.in')} style={{ padding: '6px', fontSize: '11px', borderRadius: '6px', border: '1px solid var(--primary-blue)', color: 'var(--primary-blue)', background: 'white', cursor: 'pointer' }}>
              🏢 Station Master
            </button>
            <button onClick={() => fillDemo('admin@railsafe.gov.in')} style={{ padding: '6px', fontSize: '11px', borderRadius: '6px', border: '1px solid #D4AF37', color: '#B48E28', background: 'white', cursor: 'pointer' }}>
              ⚙️ Admin
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '13px' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--primary-blue)', fontWeight: 700 }}>Register Passenger</Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
