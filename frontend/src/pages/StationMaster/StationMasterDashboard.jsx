import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/dashboard/StatCard';
import Badge from '../../components/common/Badge';
import { Building2, Users, FileText, CheckCircle, ShieldAlert, Train } from 'lucide-react';
import { fetchComplaints } from '../../services/complaintService';

const StationMasterDashboard = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints().then(res => setComplaints(res.complaints || []));
  }, []);

  const stationCode = user?.stationCode || 'NDLS';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Station Header */}
      <div style={{
        background: 'linear-gradient(135deg, #134074 0%, #0B2545 100%)',
        color: 'white',
        borderRadius: '20px',
        padding: '24px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ fontSize: '12px', color: '#D4AF37', fontWeight: 800, textTransform: 'uppercase' }}>Station Operations & Master Command</div>
          <h2 style={{ fontSize: '28px', color: 'white', marginTop: '4px' }}>{stationCode} — Station Master Control</h2>
          <p style={{ fontSize: '13px', color: '#8DA9C4' }}>Overseeing staff rosters, cleanliness reports, and RPF Security</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '30px', fontWeight: 800 }}>
          Cleanliness Rating: <span style={{ color: '#D4AF37' }}>4.8 / 5 ⭐</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <StatCard title="Station Complaints" value={complaints.length} icon={FileText} color="#134074" />
        <StatCard title="RPF Security Staff" value="12 On Duty" icon={Users} color="#2A9D8F" />
        <StatCard title="Station Cleanliness" value="98%" icon={CheckCircle} color="#D4AF37" />
        <StatCard title="Passing Trains" value="48 Trains/Day" icon={Train} color="#E63946" />
      </div>

      {/* Complaints Table */}
      <div className="card">
        <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Station Operations Log (#{stationCode})</h3>
        <div className="custom-table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Passenger</th>
                <th>Category</th>
                <th>Train / Coach</th>
                <th>Status</th>
                <th>Assigned RPF Officer</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map(c => (
                <tr key={c.complaintId}>
                  <td style={{ fontWeight: 700 }}>#{c.complaintId}</td>
                  <td>{c.passengerName} ({c.passengerPhone})</td>
                  <td>{c.category}</td>
                  <td>Train {c.trainNumber} ({c.coach})</td>
                  <td><Badge type={c.status} /></td>
                  <td>{c.assignedPolice?.officerName || 'Inspector Vikram Singh'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StationMasterDashboard;
