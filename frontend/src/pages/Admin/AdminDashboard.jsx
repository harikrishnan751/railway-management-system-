import React, { useState, useEffect } from 'react';
import { fetchAdminDashboard, fetchAnalyticsData } from '../../services/adminService';
import StatCard from '../../components/dashboard/StatCard';
import AnalyticsCharts from '../../components/dashboard/AnalyticsCharts';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Badge from '../../components/common/Badge';
import { Users, ShieldAlert, CheckCircle, FileText, Activity, Settings, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res1 = await fetchAdminDashboard();
    const res2 = await fetchAnalyticsData();
    if (res1.success) setData(res1);
    if (res2.success) setAnalytics(res2);
    setLoading(false);
  };

  if (loading) return <LoadingSpinner label="Loading Executive System Metrics..." />;

  const { metrics, recentComplaints, recentAuditLogs } = data;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #0B2545 0%, #134074 100%)',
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
          <div style={{ fontSize: '12px', color: '#D4AF37', fontWeight: 800, textTransform: 'uppercase' }}>Executive System Command</div>
          <h2 style={{ fontSize: '28px', color: 'white', marginTop: '4px' }}>RailSafe System Administrator</h2>
          <p style={{ fontSize: '13px', color: '#8DA9C4' }}>Full operational control, security metrics, and audit oversight.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/reports" className="btn btn-primary" style={{ background: '#D4AF37', color: '#0B2545', padding: '10px 20px', borderRadius: '30px' }}>
            <Download size={16} /> Export System Reports
          </Link>
          <Link to="/settings" className="btn btn-outline" style={{ borderColor: 'white', color: 'white', padding: '10px 20px', borderRadius: '30px' }}>
            <Settings size={16} /> Portal Settings
          </Link>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        <StatCard title="Total Passengers" value={metrics.totalPassengers || 14250} icon={Users} color="#134074" />
        <StatCard title="Emergency SOS" value={metrics.emergencyComplaints || 28} icon={ShieldAlert} color="#E63946" />
        <StatCard title="Total Complaints" value={metrics.totalComplaints || 342} icon={FileText} color="#D97706" />
        <StatCard title="Resolved Rate" value="96.4%" icon={CheckCircle} color="#2A9D8F" />
        <StatCard title="Active Police Officers" value={metrics.activePoliceCount || 42} icon={Activity} color="#9333EA" />
      </div>

      {/* Analytics Charts */}
      {analytics && (
        <AnalyticsCharts
          categoryData={analytics.categoryDistribution}
          monthlyTrends={analytics.monthlyTrends}
        />
      )}

      {/* System Audit Logs */}
      <div className="card">
        <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>System Security & Audit Trail</h3>
        <div className="custom-table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Event Action</th>
                <th>Details</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {recentAuditLogs.map((log, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 700, color: 'var(--primary-blue)' }}>{log.action}</td>
                  <td>{log.details}</td>
                  <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{new Date(log.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
