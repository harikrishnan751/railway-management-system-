import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchComplaintById, updateStatus } from '../../services/complaintService';
import { useAuth } from '../../context/AuthContext';
import Badge from '../../components/common/Badge';
import MapComponent from '../../components/common/MapComponent';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { ShieldCheck, User, Phone, MapPin, Clock, CheckCircle2, Navigation, Star } from 'lucide-react';

const ComplaintDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDetails();
  }, [id]);

  const loadDetails = async () => {
    const res = await fetchComplaintById(id);
    if (res.success) {
      setComplaint(res.complaint);
    }
    setLoading(false);
  };

  const handleResolveAction = async () => {
    const res = await updateStatus(id, { status: 'Resolved', notes: 'Verified and resolved by Railway Security Officer.' });
    if (res.success) {
      loadDetails();
    }
  };

  if (loading) return <LoadingSpinner label="Loading Live Complaint Details..." />;
  if (!complaint) return <div className="card">Complaint record not found.</div>;

  const steps = ['Pending', 'Police Assigned', 'Police On the Way', 'Resolved', 'Closed'];
  const currentStepIdx = steps.indexOf(complaint.status);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Top Header Card */}
      <div className="card" style={{ borderLeft: '6px solid var(--primary-blue)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h2 style={{ fontSize: '24px' }}>Complaint #{complaint.complaintId}</h2>
              <Badge type={complaint.emergencyLevel} />
              <Badge type={complaint.status} />
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Registered on {new Date(complaint.createdAt).toLocaleString()}
            </div>
          </div>

          {user && (user.role === 'police' || user.role === 'admin') && complaint.status !== 'Resolved' && (
            <button onClick={handleResolveAction} className="btn btn-primary" style={{ background: '#2A9D8F' }}>
              <CheckCircle2 size={16} /> Mark Issue Resolved
            </button>
          )}

          {user && user.role === 'passenger' && complaint.status === 'Resolved' && (
            <Link to="/feedback" className="btn btn-primary" style={{ background: '#D4AF37', color: '#0B2545' }}>
              <Star size={16} /> Rate Experience & Feedback
            </Link>
          )}
        </div>

        {/* Live Stepper Tracker */}
        <div style={{ marginTop: '28px', paddingTop: '24px', borderTop: '1px solid var(--border-color)' }}>
          <div style={{ fontSize: '13px', fontWeight: 800, color: 'var(--primary-navy)', marginBottom: '16px', textTransform: 'uppercase' }}>
            🛰️ Live Tracking Stepper
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
            {steps.map((step, idx) => {
              const isCompleted = idx <= currentStepIdx;
              return (
                <div key={step} style={{ textAlign: 'center', flex: 1, position: 'relative', zIndex: 2 }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: isCompleted ? 'var(--primary-blue)' : '#E2E8F0',
                    color: isCompleted ? 'white' : '#64748B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 8px auto',
                    fontWeight: 800,
                    boxShadow: isCompleted ? '0 4px 10px rgba(19,64,116,0.3)' : 'none'
                  }}>
                    {idx + 1}
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: isCompleted ? 700 : 500, color: isCompleted ? 'var(--primary-navy)' : 'var(--text-muted)' }}>
                    {step}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid: Details & Police Profile */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {/* Passenger & Train Info */}
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Journey & Passenger Details</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px' }}>
            <div><strong>Passenger Name:</strong> {complaint.passengerName}</div>
            <div><strong>Contact Phone:</strong> {complaint.passengerPhone}</div>
            <div><strong>PNR Number:</strong> {complaint.pnrNumber}</div>
            <div><strong>Train Number:</strong> Train {complaint.trainNumber}</div>
            <div><strong>Coach & Seat:</strong> Coach {complaint.coach}, Berth/Seat {complaint.seatNumber}</div>
            <div><strong>Approaching Station:</strong> {complaint.nextStation}</div>
            <div style={{ background: 'var(--bg-light)', padding: '12px', borderRadius: '10px', marginTop: '10px' }}>
              <strong>Category:</strong> {complaint.category}<br />
              <strong>Description:</strong> "{complaint.description}"
            </div>
          </div>
        </div>

        {/* RPF Police Details */}
        <div className="card">
          <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Assigned RPF Security Squad</h3>
          
          {complaint.assignedPolice && complaint.assignedPolice.officerName ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'rgba(230,57,70,0.1)', padding: '12px', borderRadius: '50%' }}>
                  <ShieldCheck size={26} color="#E63946" />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '16px' }}>{complaint.assignedPolice.officerName}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Badge: {complaint.assignedPolice.officerBadge}</div>
                </div>
              </div>

              <div style={{ background: 'var(--bg-light)', padding: '12px', borderRadius: '10px', fontSize: '13px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <Phone size={14} color="#134074" /> Officer Phone: <strong>{complaint.assignedPolice.officerPhone}</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={14} color="#E63946" /> Station Command: <strong>{complaint.nextStation} RPF Outpost</strong>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)' }}>
              Awaiting automatic RPF Officer assignment at upcoming station...
            </div>
          )}
        </div>
      </div>

      {/* Station Map */}
      <div className="card">
        <h3 style={{ fontSize: '16px', marginBottom: '14px' }}>RPF Rapid Response Station Location Map</h3>
        <MapComponent title={`RPF Response Outpost - Station ${complaint.nextStation}`} />
      </div>
    </div>
  );
};

export default ComplaintDetails;
