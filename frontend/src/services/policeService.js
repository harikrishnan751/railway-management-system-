import API from './api';
import { INITIAL_MOCK_COMPLAINTS, MOCK_POLICE_OFFICERS } from './mockData';

export const fetchPoliceDashboard = async () => {
  try {
    const response = await API.get('/police/dashboard');
    return response.data;
  } catch (error) {
    const localComplaints = JSON.parse(localStorage.getItem('railsafe_complaints') || JSON.stringify(INITIAL_MOCK_COMPLAINTS));
    
    const emergencyCases = localComplaints.filter(c => c.emergencyLevel === 'Critical SOS' && c.status !== 'Closed');
    const activeCases = localComplaints.filter(c => ['Pending', 'Police Assigned', 'Police On the Way'].includes(c.status));
    const totalResolved = localComplaints.filter(c => ['Resolved', 'Closed'].includes(c.status)).length;

    return {
      success: true,
      stats: {
        stationCode: 'NDLS',
        emergencyCount: emergencyCases.length,
        activeCount: activeCases.length,
        resolvedCount: totalResolved,
        onDutyCount: MOCK_POLICE_OFFICERS.length
      },
      emergencyCases,
      activeCases,
      officersOnDuty: MOCK_POLICE_OFFICERS
    };
  }
};

export const acceptCasePolice = async (complaintId) => {
  try {
    const response = await API.put(`/police/accept/${complaintId}`);
    return response.data;
  } catch (error) {
    const localComplaints = JSON.parse(localStorage.getItem('railsafe_complaints') || JSON.stringify(INITIAL_MOCK_COMPLAINTS));
    const idx = localComplaints.findIndex(c => c.complaintId === complaintId);
    if (idx !== -1) {
      localComplaints[idx].status = 'Police On the Way';
      localComplaints[idx].assignedPolice = {
        policeId: 'pol-101',
        officerName: 'Inspector Vikram Singh',
        officerBadge: 'RPF-DEL-402',
        officerPhone: '+91 9811223344',
        assignedAt: new Date().toISOString()
      };
      localComplaints[idx].timeline.push({
        status: 'Police On the Way',
        title: 'Officer Inspector Vikram Singh accepted case & en-route to platform',
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('railsafe_complaints', JSON.stringify(localComplaints));
      return { success: true, complaint: localComplaints[idx] };
    }
    return { success: false };
  }
};
