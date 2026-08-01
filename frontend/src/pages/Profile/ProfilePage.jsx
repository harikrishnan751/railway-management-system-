import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, Shield, Save } from 'lucide-react';

const ProfilePage = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || 'Rajesh Sharma');
  const [phone, setPhone] = useState(user?.phone || '+91 9876543210');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div className="card" style={{ padding: '36px' }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <img src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'} alt="Avatar" style={{ width: '90px', height: '90px', borderRadius: '50%', border: '4px solid #D4AF37', marginBottom: '12px' }} />
          <h2 style={{ fontSize: '22px' }}>{user?.name || 'Passenger Profile'}</h2>
          <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--primary-blue)', textTransform: 'uppercase' }}>
            Role: {user?.role || 'passenger'}
          </div>
        </div>

        {saved && (
          <div style={{ background: 'rgba(42,157,143,0.15)', color: '#2A9D8F', padding: '12px', borderRadius: '10px', fontWeight: 700, marginBottom: '20px', textAlign: 'center' }}>
            Profile Updated Successfully!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" value={user?.email || 'passenger@railsafe.gov.in'} disabled />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>
            <Save size={16} /> Save Profile Details
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
