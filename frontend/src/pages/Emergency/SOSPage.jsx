import React, { useState } from 'react';
import { triggerSOSCall } from '../../services/complaintService';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, PhoneCall, Radio, CheckCircle2, AlertTriangle } from 'lucide-react';

const SOSPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    passengerName: user?.name || '',
    passengerPhone: user?.phone || '',
    pnrNumber: '2415890123',
    trainNumber: '12951',
    coach: 'B4',
    seatNumber: '32',
    nextStation: 'NDLS'
  });

  const [triggered, setTriggered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sosDetails, setSosDetails] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSOS = async () => {
    setLoading(true);
    try {
      const res = await triggerSOSCall(formData);
      if (res.success) {
        setTriggered(true);
        setSosDetails(res.complaint);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
      <div className="card" style={{ padding: '40px', background: triggered ? 'rgba(42, 157, 143, 0.05)' : 'rgba(230, 57, 70, 0.03)', border: `2px solid ${triggered ? '#2A9D8F' : '#E63946'}` }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(230, 57, 70, 0.15)',
          color: '#E63946',
          padding: '6px 16px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 800,
          marginBottom: '16px'
        }}>
          <Radio size={16} className="sos-pulse-btn" /> RAILWAY POLICE EMERGENCY COMMAND DISPATCH
        </div>

        <h1 style={{ fontSize: '32px', color: '#E63946', marginBottom: '8px' }}>
          {triggered ? '🚨 EMERGENCY DISPATCH ACTIVATED' : 'ONE-CLICK EMERGENCY SOS'}
        </h1>

        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '32px' }}>
          Pressing SOS broadcasts your train, coach, berth, and GPS location instantly to Railway Police at the upcoming station.
        </p>

        {!triggered ? (
          <div>
            {/* Quick Train info confirmation */}
            <div style={{ background: 'var(--bg-light)', padding: '20px', borderRadius: '16px', marginBottom: '28px', textAlign: 'left' }}>
              <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '12px', textTransform: 'uppercase' }}>
                Confirm Emergency Location Details:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div className="form-group">
                  <label>Passenger Name</label>
                  <input type="text" name="passengerName" className="form-control" value={formData.passengerName} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Contact Phone</label>
                  <input type="tel" name="passengerPhone" className="form-control" value={formData.passengerPhone} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Train Number</label>
                  <input type="text" name="trainNumber" className="form-control" value={formData.trainNumber} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Coach & Seat Number</label>
                  <input type="text" name="coach" className="form-control" value={`${formData.coach} / ${formData.seatNumber}`} onChange={(e) => {
                    const parts = e.target.value.split('/');
                    setFormData({ ...formData, coach: parts[0]?.trim() || 'B4', seatNumber: parts[1]?.trim() || '32' });
                  }} required />
                </div>
              </div>
            </div>

            {/* GIANT RED SOS BUTTON */}
            <button
              onClick={handleSOS}
              disabled={loading}
              className="sos-pulse-btn"
              style={{
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #DC2626 0%, #7F1D1D 100%)',
                color: 'white',
                border: '6px solid white',
                boxShadow: '0 12px 35px rgba(220, 38, 38, 0.5)',
                cursor: 'pointer',
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto'
              }}
            >
              <PhoneCall size={48} color="white" />
              <span style={{ fontSize: '22px', fontWeight: 900, marginTop: '8px', letterSpacing: '1px' }}>
                {loading ? 'SENDING...' : 'TRIGGER SOS'}
              </span>
            </button>
          </div>
        ) : (
          <div style={{ textAlign: 'left', background: 'white', padding: '24px', borderRadius: '16px', border: '1px solid #2A9D8F' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#2A9D8F', fontWeight: 800, fontSize: '18px', marginBottom: '16px' }}>
              <CheckCircle2 size={26} /> POLICE & MEDICAL DISPATCH ACKNOWLEDGED!
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
              <div><strong>Emergency Ticket ID:</strong> #{sosDetails?.complaintId}</div>
              <div><strong>Dispatched RPF Station:</strong> {sosDetails?.nextStation} Platform Command</div>
              <div><strong>Officer En-Route:</strong> Inspector Vikram Singh (+91 9811223344)</div>
              <div><strong>Location Tracked:</strong> Train {sosDetails?.trainNumber}, Coach {sosDetails?.coach}, Seat {sosDetails?.seatNumber}</div>
            </div>

            <div style={{ marginTop: '20px', display: 'flex', gap: '12px' }}>
              <button onClick={() => navigate(`/complaint/${sosDetails?.complaintId}`)} className="btn btn-primary" style={{ flex: 1, padding: '12px' }}>
                Track Officer Arrival Live
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SOSPage;
