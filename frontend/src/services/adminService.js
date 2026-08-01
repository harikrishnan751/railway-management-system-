import API from './api';
import { MOCK_ANALYTICS, INITIAL_MOCK_COMPLAINTS } from './mockData';

export const fetchAdminDashboard = async () => {
  try {
    const response = await API.get('/admin/dashboard');
    return response.data;
  } catch (error) {
    return {
      success: true,
      metrics: MOCK_ANALYTICS.kpis,
      recentComplaints: INITIAL_MOCK_COMPLAINTS,
      recentAuditLogs: [
        { id: '1', action: 'USER_LOGIN', details: 'Inspector Vikram Singh logged into Police Portal', createdAt: new Date().toISOString() },
        { id: '2', action: 'SOS_TRIGGERED', details: 'SOS alert received for Train 12301 Coach A2', createdAt: new Date().toISOString() },
        { id: '3', action: 'STATUS_UPDATE', details: 'Complaint #RC-2026-8942 marked as Police On the Way', createdAt: new Date().toISOString() }
      ]
    };
  }
};

export const fetchAnalyticsData = async () => {
  try {
    const response = await API.get('/analytics');
    return response.data;
  } catch (error) {
    return {
      success: true,
      categoryDistribution: MOCK_ANALYTICS.categoryData,
      monthlyTrends: MOCK_ANALYTICS.monthlyData,
      kpis: MOCK_ANALYTICS.kpis
    };
  }
};
