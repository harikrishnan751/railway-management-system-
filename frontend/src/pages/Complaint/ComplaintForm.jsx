import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { submitComplaint } from '../../services/complaintService';
import { FilePlus, ShieldAlert, Upload, CheckCircle2, Train } from 'lucide-react';

const CATEGORIES = [
  'Theft',
  'Harassment',
  'Medical Emergency',
  'Fire',
  'Cleanliness',
  'Food Issue',
  'Water Issue',
  'Electrical Problem',
  'Security',
  'Lost Item',
  'Suspicious Activity',
  'Others'
];

const ComplaintForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    passengerName: user?.name || '',
    passengerPhone: user?.phone || '',
    pnrNumber: '',
    trainNumber: '',
    coach: '',
    seatNumber: '',
    currentStation: '',
    nextStation: '',
    category: 'Security',
    description: '',
    emergencyLevel: 'Normal'
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const body = new FormData();
    Object.keys(formData).forEach(key => body.append(key, formData[key]));
    if (imageFile) body.append('image', imageFile);

    try {
      const res = await submitComplaint(body);
      if (res.success) {
        setSuccessMsg(`Complaint Registered Successfully! Complaint ID: #${res.complaint.complaintId}`);
        setTimeout(() => {
          navigate(`/complaint/${res.complaint.complaintId}`);
        }, 1500);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="card" style={{ padding: '36px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
          <div style={{ background: 'var(--primary-blue)', color: 'white', padding: '14px', borderRadius: '16px' }}>
            <FilePlus size={28} />
          </div>
          <div>
            <h2 style={{ fontSize: '24px' }}>Register Passenger Complaint</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Auto-matched with upcoming station Railway Police (RPF)</p>
          </div>
        </div>

        {successMsg && (
          <div style={{ background: 'rgba(42, 157, 143, 0.15)', border: '1px solid #2A9D8F', color: '#2A9D8F', padding: '14px 18px', borderRadius: '12px', fontWeight: 700, marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <CheckCircle2 size={22} /> {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Passenger Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Passenger Name</label>
              <input type="text" name="passengerName" className="form-control" value={formData.passengerName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Passenger Contact Phone</label>
              <input type="tel" name="passengerPhone" className="form-control" value={formData.passengerPhone} onChange={handleChange} required />
            </div>
          </div>

          {/* Train & Journey details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Train Number</label>
              <input type="text" name="trainNumber" className="form-control" placeholder="12951" value={formData.trainNumber} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>PNR Number</label>
              <input type="text" name="pnrNumber" className="form-control" placeholder="2415890123" value={formData.pnrNumber} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Coach</label>
              <input type="text" name="coach" className="form-control" placeholder="B4" value={formData.coach} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Seat / Berth</label>
              <input type="text" name="seatNumber" className="form-control" placeholder="32" value={formData.seatNumber} onChange={handleChange} required />
            </div>
          </div>

          {/* Stations */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Current / Last Station</label>
              <input type="text" name="currentStation" className="form-control" placeholder="KOTA" value={formData.currentStation} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Next Approaching Station (RPF Dispatch)</label>
              <input type="text" name="nextStation" className="form-control" placeholder="NDLS" value={formData.nextStation} onChange={handleChange} required />
            </div>
          </div>

          {/* Category & Emergency Level */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="form-group">
              <label>Complaint Category</label>
              <select name="category" className="form-control" value={formData.category} onChange={handleChange}>
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Priority Level</label>
              <select name="emergencyLevel" className="form-control" value={formData.emergencyLevel} onChange={handleChange}>
                <option value="Normal">Normal</option>
                <option value="High">High Priority</option>
                <option value="Critical SOS">🚨 Critical SOS (Immediate Dispatch)</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="form-group">
            <label>Detailed Description</label>
            <textarea
              name="description"
              className="form-control"
              rows={4}
              placeholder="Describe what happened, coach location details, person involved, etc."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          {/* Upload Image */}
          <div className="form-group">
            <label>Attach Evidence Photo / Image (Optional)</label>
            <input type="file" onChange={handleFileChange} accept="image/*" className="form-control" />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', fontSize: '16px', marginTop: '10px' }} disabled={loading}>
            {loading ? 'Transmitting to RPF Command...' : 'Submit Complaint to Railway Security'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ComplaintForm;
