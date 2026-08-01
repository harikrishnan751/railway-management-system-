import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchPoliceDashboard, acceptCasePolice } from '../../services/policeService';
import { updateStatus } from '../../services/complaintService';
import StatCard from '../../components/dashboard/StatCard';
import EmergencyAlertBanner from '../../components/dashboard/EmergencyAlertBanner';
import Badge from '../../components/common/Badge';
import MapComponent from '../../components/common/MapComponent';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { ShieldAlert, UserCheck, CheckCircle2, Navigation, Phone, MapPin, Radio } from 'lucide-react';
import { Link } from 'react-router-dom';

const PoliceDashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dutyStatus, setDutyStatus] = useState('on_duty');

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const res = await fetchPoliceDashboard();
    if (res.success) {
      setData(res);
    }
    setLoading(false);
  };

  const handleAccept = async (complaintId) => {
    const res = await acceptCasePolice(complaintId);
    if (res.success) {
      loadDashboard();
    }
  };

  const handleResolve = async (complaintId) => {
    const res = await updateStatus(complaintId, { status: 'Resolved', notes: 'Officer attended coach and verified safety.' });
    if (res.success) {
      loadDashboard();
    }
  };

  if (loading) return <LoadingSpinner label="Connecting to RPF Security Radar..." />;

  const latestSos = data.emergencyCases[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #0B2545 0%, #1E3A5F 100%)',
        color: 'white',
        borderRadius: '20px',
        padding: '24px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        borderLeft: '6px solid #E63946'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#D4AF37', fontWeight: 800, textTransform: 'uppercase' }}>
            <Radio size={16} className="sos-pulse-btn" /> RPF Security Command Hub — Station: {data.stats.stationCode}
          </div>
          <h2 style={{ fontSize: '26px', color: 'white', marginTop: '4px' }}>
            {user?.name || 'Inspector Vikram Singh'} ({user?.badgeNumber || 'RPF-DEL-402'})
          </h2>
          <p style={{ fontSize: '13px', color: '#8DA9C4' }}>Active Dispatch Radar & Live Passenger Safety Monitor</p>
        </div>

        {/* Duty Status Selector */}
        <div style={{ background: 'rgba(255,255,255,0.08)', padding: '10px 18px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#8DA9C4' }}>DUTY STATUS:</span>
          <select
            value={dutyStatus}
            onChange={(e) => setDutyStatus(e.target.value)}
            style={{
              background: dutyStatus === 'on_duty' ? '#10B981' : '#F59E0B',
              color: 'white',
              border: 'none',
              borderRadius: '20px',
              padding: '6px 14px',
              fontWeight: 800,
              cursor: 'pointer'
            }}
          >
            <option value="on_duty">🟢 ON DUTY</option>
            <option value="en_route">⚡ EN ROUTE</option>
            <option value="off_duty">⚪ OFF DUTY</option>
          </select>
        </div>
      </div>

      {/* Emergency Banner */}
      <EmergencyAlertBanner count={data.stats.emergencyCount} latestSos={latestSos} />

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <StatCard title="Emergency SOS" value={data.stats.emergencyCount} icon={ShieldAlert} color="#E63946" subtitle="Immediate Attention" />
        <StatCard title="Active Station Cases" value={data.stats.activeCount} icon={Navigation} color="#D97706" subtitle="Pending & En-route" />
        <StatCard title="Total Resolved" value={data.stats.resolvedCount} icon={CheckCircle2} color="#2A9D8F" subtitle="Successfully Closed" />
        <StatCard title="RPF On Duty" value={data.stats.onDutyCount} icon={UserCheck} color="#134074" subtitle="Active Officers" />
      </div>

      {/* Active Complaints Dispatch Queue */}
      <div className="card">
        <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>🚨 Priority Railway Police Queue (Station: {data.stats.stationCode})</h3>
        
        {data.activeCases.length === 0 ? (
          <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No active emergency or pending complaints for station {data.stats.stationCode}.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
            {data.activeCases.map(c => (
              <div key={c.complaintId} style={{
                background: c.emergencyLevel === 'Critical SOS' ? 'rgba(230, 57, 70, 0.05)' : 'white',
                border: `2px solid ${c.emergencyLevel === 'Critical SOS' ? '#E63946' : 'var(--border-color)'}`,
                borderRadius: '16px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '14px'
              }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ fontWeight: 800, fontSize: '16px', color: 'var(--primary-navy)' }}>#{c.complaintId}</span>
                    <Badge type={c.emergencyLevel} />
                  </div>

                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--primary-blue)', marginBottom: '4px' }}>
                    Train {c.trainNumber} • Coach {c.coach} (Seat {c.seatNumber})
                  </div>

                  <div style={{ fontSize: '13px', color: 'var(--text-main)', marginBottom: '8px' }}>
                    Passenger: <strong>{c.passengerName}</strong> ({c.passengerPhone})
                  </div>

                  <div style={{ fontSize: '13px', color: 'var(--text-muted)', background: 'var(--bg-light)', padding: '10px', borderRadius: '8px' }}>
                    "{c.description}"
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#64748B', marginBottom: '12px' }}>
                    <MapPin size={14} color="#E63946" /> Next Station Arrival: <strong>{c.nextStation}</strong>
                  </div>

                  {c.status === 'Pending' || c.status === 'Police Assigned' ? (
                    <button onClick={() => handleAccept(c.complaintId)} className="btn btn-primary" style={{ width: '100%', padding: '10px', background: '#E63946' }}>
                      <Navigation size={16} /> Accept & Dispatch En Route
                    </button>
                  ) : (
                    <button onClick={() => handleResolve(c.complaintId)} className="btn btn-primary" style={{ width: '100%', padding: '10px', background: '#2A9D8F' }}>
                      <CheckCircle2 size={16} /> Mark Case Resolved
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RPF Radar Map */}
      <div className="card">
        <h3 style={{ fontSize: '18px', marginBottom: '14px' }}>Station Platform Map & RPF Dispatch Post</h3>
        <MapComponent title={`RPF Platform Command Post - Station ${data.stats.stationCode}`} />
      </div>
    </div>
  );
};

export default PoliceDashboard;
