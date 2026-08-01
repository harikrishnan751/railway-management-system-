import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Phone, Lock, ShieldCheck } from 'lucide-react';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'passenger',
    badgeNumber: '',
    stationCode: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await register(formData);
      if (res.success) {
        navigate(`/dashboard/${res.user.role}`);
      } else {
        setError(res.message || 'Registration failed');
      }
    } catch (err) {
      setError('Registration error. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      background: 'var(--bg-page)'
    }}>
      <div className="card" style={{ maxWidth: '500px', width: '100%', padding: '36px' }}>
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
            <ShieldCheck size={30} color="#D4AF37" />
          </div>
          <h2 style={{ fontSize: '24px' }}>Register Account</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Passenger & Railway Personnel Portal Access</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(230, 57, 70, 0.1)', border: '1px solid #E63946', color: '#E63946', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '20px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select User Role</label>
            <select name="role" className="form-control" value={formData.role} onChange={handleChange}>
              <option value="passenger">Passenger</option>
              <option value="police">Railway Police (RPF)</option>
              <option value="station_master">Station Master</option>
            </select>
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input type="text" name="name" className="form-control" placeholder="e.g. Rajesh Sharma" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" name="email" className="form-control" placeholder="rajesh@example.com" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" name="phone" className="form-control" placeholder="+91 9876543210" value={formData.phone} onChange={handleChange} required />
          </div>

          {formData.role === 'police' && (
            <div className="form-group">
              <label>RPF Officer Badge Number</label>
              <input type="text" name="badgeNumber" className="form-control" placeholder="e.g. RPF-DEL-402" value={formData.badgeNumber} onChange={handleChange} required />
            </div>
          )}

          {(formData.role === 'police' || formData.role === 'station_master') && (
            <div className="form-group">
              <label>Assigned Station Code</label>
              <input type="text" name="stationCode" className="form-control" placeholder="e.g. NDLS / BCT" value={formData.stationCode} onChange={handleChange} required />
            </div>
          )}

          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" className="form-control" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px', padding: '12px' }} disabled={loading}>
            {loading ? 'Creating Account...' : 'Complete Registration'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '13px' }}>
          Already registered? <Link to="/login" style={{ color: 'var(--primary-blue)', fontWeight: 700 }}>Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
