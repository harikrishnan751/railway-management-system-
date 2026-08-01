import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchComplaints } from '../../services/complaintService';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { History, Search, Filter, ArrowRight } from 'lucide-react';

const ComplaintHistory = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');

  useEffect(() => {
    loadData();
  }, [statusFilter, priorityFilter]);

  const loadData = async () => {
    setLoading(true);
    const res = await fetchComplaints({ status: statusFilter, priority: priorityFilter });
    if (res.success) {
      setComplaints(res.complaints);
    }
    setLoading(false);
  };

  const filtered = complaints.filter(c =>
    c.complaintId.toLowerCase().includes(search.toLowerCase()) ||
    c.passengerName.toLowerCase().includes(search.toLowerCase()) ||
    c.trainNumber.includes(search) ||
    c.pnrNumber.includes(search)
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '22px' }}>Complaint History & Master Registry</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Search and filter past and live complaints across all stations.</p>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-light)', padding: '8px 14px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
              <Search size={16} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Search ID, PNR, Train, Name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '13px' }}
              />
            </div>

            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="form-control" style={{ width: 'auto' }}>
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Police Assigned">Police Assigned</option>
              <option value="Police On the Way">Police On the Way</option>
              <option value="Resolved">Resolved</option>
            </select>

            <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} className="form-control" style={{ width: 'auto' }}>
              <option value="">All Priorities</option>
              <option value="Critical SOS">Critical SOS</option>
              <option value="High">High</option>
              <option value="Normal">Normal</option>
            </select>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Complaint ID</th>
                  <th>Passenger</th>
                  <th>Train & Coach</th>
                  <th>Category</th>
                  <th>Next Station</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.complaintId}>
                    <td style={{ fontWeight: 700, color: 'var(--primary-blue)' }}>#{c.complaintId}</td>
                    <td>{c.passengerName}</td>
                    <td>Train {c.trainNumber} ({c.coach}/{c.seatNumber})</td>
                    <td>{c.category}</td>
                    <td><strong>{c.nextStation}</strong></td>
                    <td><Badge type={c.emergencyLevel} /></td>
                    <td><Badge type={c.status} /></td>
                    <td>
                      <Link to={`/complaint/${c.complaintId}`} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '12px' }}>
                        View Details <ArrowRight size={14} />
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

export default ComplaintHistory;
