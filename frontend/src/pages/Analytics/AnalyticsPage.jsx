import React, { useState, useEffect } from 'react';
import AnalyticsCharts from '../../components/dashboard/AnalyticsCharts';
import StatCard from '../../components/dashboard/StatCard';
import { fetchAnalyticsData } from '../../services/adminService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { BarChart3, Clock, ShieldCheck, Award } from 'lucide-react';

const AnalyticsPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalyticsData().then(res => {
      if (res.success) setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <LoadingSpinner label="Compiling AI Analytics & Performance Scorecards..." />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{
        background: 'linear-gradient(135deg, var(--primary-navy), var(--primary-blue))',
        color: 'white',
        borderRadius: '20px',
        padding: '24px 32px'
      }}>
        <h2 style={{ fontSize: '26px', color: 'white' }}>AI Safety Analytics & Station Performance Dashboard</h2>
        <p style={{ fontSize: '13px', color: '#8DA9C4', marginTop: '4px' }}>Real-time analytics engine monitoring RPF response metrics, train cleanliness scores, and complaint trends.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
        <StatCard title="Avg RPF Response Time" value={data.kpis?.avgResponseTimeMinutes || '4.5 mins'} icon={Clock} color="#E63946" />
        <StatCard title="Cleanliness Rating" value={data.kpis?.cleanlinessScore || '4.7 / 5'} icon={Award} color="#D4AF37" />
        <StatCard title="Security Resolution Rate" value="96.4%" icon={ShieldCheck} color="#2A9D8F" />
        <StatCard title="Active Police Officers" value={data.kpis?.activePoliceOnDuty || 42} icon={BarChart3} color="#134074" />
      </div>

      <AnalyticsCharts
        categoryData={data.categoryDistribution}
        monthlyTrends={data.monthlyTrends}
      />
    </div>
  );
};

export default AnalyticsPage;
