import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { fetchComplaints } from '../../services/complaintService';
import StatCard from '../../components/dashboard/StatCard';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { FilePlus, History, PhoneCall, Star, Shield, ArrowRight, Search } from 'lucide-react';

const PassengerDashboard = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadComplaints();
  }, []);

  const loadComplaints = async () => {
    const res = await fetchComplaints();
    if (res.success) {
      setComplaints(res.complaints);
    }
    setLoading(false);
  };

  const filtered = complaints.filter(c => 
    c.complaintId.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase()) ||
    c.trainNumber.includes(search)
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Banner */}
      <div style={{
        background: 'linear-gradient(135deg, var(--primary-navy), var(--primary-blue))',
        color: 'white',
        borderRadius: '20px',
        padding: '28px 32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <div style={{ fontSize: '13px', color: '#D4AF37', fontWeight: 800, textTransform: 'uppercase' }}>Passenger Safety Command</div>
          <h2 style={{ fontSize: '28px', color: 'white', marginTop: '4px' }}>Welcome, {user?.name || 'Passenger'}</h2>
          <p style={{ fontSize: '14px', color: '#8DA9C4', marginTop: '4px' }}>Your active complaints are monitored 24/7 by Railway Police (RPF).</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/sos" className="btn btn-danger sos-pulse-btn" style={{ padding: '12px 24px', borderRadius: '30px' }}>
            <PhoneCall size={18} /> EMERGENCY SOS
          </Link>
          <Link to="/complaint/new" className="btn btn-primary" style={{ padding: '12px 24px', borderRadius: '30px', background: '#D4AF37', color: '#0B2545' }}>
            <FilePlus size={18} /> File Complaint
          </Link>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <StatCard title="Total Complaints" value={complaints.length} icon={History} color="#134074" />
        <StatCard title="Active In-Progress" value={complaints.filter(c => ['Police Assigned', 'Police On the Way'].includes(c.status)).length} icon={Shield} color="#D97706" />
        <StatCard title="Resolved Issues" value={complaints.filter(c => ['Resolved', 'Closed'].includes(c.status)).length} icon={Star} color="#2A9D8F" />
      </div>

      {/* Recent Complaints Table */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
          <h3 style={{ fontSize: '18px' }}>Your Recent Complaints</h3>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-light)', padding: '6px 14px', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search by ID, Category, Train..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '13px', width: '200px' }}
            />
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            No complaints found matching your filter.
          </div>
        ) : (
          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Complaint ID</th>
                  <th>Category</th>
                  <th>Train & Coach</th>
                  <th>Next Station</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.complaintId}>
                    <td>
                      <Link to={`/complaint/${c.complaintId}`} style={{ fontWeight: 700, color: 'var(--primary-blue)' }}>
                        #{c.complaintId}
                      </Link>
                    </td>
                    <td>{c.category}</td>
                    <td>Train {c.trainNumber} ({c.coach}/{c.seatNumber})</td>
                    <td><strong>{c.nextStation}</strong></td>
                    <td><Badge type={c.emergencyLevel} /></td>
                    <td><Badge type={c.status} /></td>
                    <td>
                      <Link to={`/complaint/${c.complaintId}`} className="btn btn-outline" style={{ padding: '4px 10px', fontSize: '12px' }}>
                        Track <ArrowRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PassengerDashboard;
