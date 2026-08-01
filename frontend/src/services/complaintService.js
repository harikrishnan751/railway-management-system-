import API from './api';
import { INITIAL_MOCK_COMPLAINTS } from './mockData';

const getStoredComplaints = () => {
  const local = localStorage.getItem('railsafe_complaints');
  if (local) return JSON.parse(local);
  localStorage.setItem('railsafe_complaints', JSON.stringify(INITIAL_MOCK_COMPLAINTS));
  return INITIAL_MOCK_COMPLAINTS;
};

const saveStoredComplaints = (complaints) => {
  localStorage.setItem('railsafe_complaints', JSON.stringify(complaints));
};

export const fetchComplaints = async (filters = {}) => {
  try {
    const response = await API.get('/complaints', { params: filters });
    return response.data;
  } catch (error) {
    let complaints = getStoredComplaints();
    
    if (filters.priority) {
      complaints = complaints.filter(c => c.emergencyLevel === filters.priority);
    }
    if (filters.status) {
      complaints = complaints.filter(c => c.status === filters.status);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      complaints = complaints.filter(c =>
        c.complaintId.toLowerCase().includes(q) ||
        c.passengerName.toLowerCase().includes(q) ||
        c.trainNumber.toLowerCase().includes(q) ||
        c.pnrNumber.toLowerCase().includes(q)
      );
    }

    return { success: true, count: complaints.length, complaints };
  }
};

export const submitComplaint = async (formData) => {
  try {
    const response = await API.post('/complaints', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  } catch (error) {
    const complaints = getStoredComplaints();
    const newId = `RC-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newComplaint = {
      complaintId: newId,
      passengerName: formData.get('passengerName') || 'Passenger',
      passengerPhone: formData.get('passengerPhone') || '+91 9876543210',
      pnrNumber: formData.get('pnrNumber') || '2415890123',
      trainNumber: formData.get('trainNumber') || '12951',
      coach: formData.get('coach') || 'B4',
      seatNumber: formData.get('seatNumber') || '32',
      currentStation: (formData.get('currentStation') || 'KOTA').toUpperCase(),
      nextStation: (formData.get('nextStation') || 'NDLS').toUpperCase(),
      category: formData.get('category') || 'Security',
      description: formData.get('description') || 'Passenger complaint submitted via online portal.',
      emergencyLevel: formData.get('emergencyLevel') || 'Normal',
      status: 'Police Assigned',
      assignedPolice: {
        policeId: 'pol-101',
        officerName: 'Inspector Vikram Singh',
        officerBadge: 'RPF-DEL-402',
        officerPhone: '+91 9811223344',
        assignedAt: new Date().toISOString()
      },
      timeline: [
        { status: 'Pending', title: 'Complaint Registered', timestamp: new Date().toISOString() },
        { status: 'Police Assigned', title: 'Assigned to Inspector Vikram Singh (NDLS)', timestamp: new Date().toISOString() }
      ],
      createdAt: new Date().toISOString()
    };

    complaints.unshift(newComplaint);
    saveStoredComplaints(complaints);
    return { success: true, complaint: newComplaint };
  }
};

export const triggerSOSCall = async (sosDetails) => {
  try {
    const response = await API.post('/complaints/sos', sosDetails);
    return response.data;
  } catch (error) {
    const complaints = getStoredComplaints();
    const sosId = `SOS-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const sosComplaint = {
      complaintId: sosId,
      passengerName: sosDetails.passengerName || 'Emergency Passenger',
      passengerPhone: sosDetails.passengerPhone || '+91 9119119110',
      pnrNumber: sosDetails.pnrNumber || 'SOS-PNR-88',
      trainNumber: sosDetails.trainNumber || '12951',
      coach: sosDetails.coach || 'B4',
      seatNumber: sosDetails.seatNumber || '32',
      currentStation: 'EN-ROUTE',
      nextStation: (sosDetails.nextStation || 'NDLS').toUpperCase(),
      category: 'Medical Emergency',
      description: '🚨 CRITICAL EMERGENCY SOS BUTTON PRESSED BY PASSENGER. IMMEDIATE POLICE & MEDICAL DISPATCH REQUIRED.',
      emergencyLevel: 'Critical SOS',
      status: 'Police On the Way',
      assignedPolice: {
        policeId: 'pol-101',
        officerName: 'Inspector Vikram Singh',
        officerBadge: 'RPF-DEL-402',
        officerPhone: '+91 9811223344',
        assignedAt: new Date().toISOString()
      },
      timeline: [
        { status: 'Pending', title: '🚨 SOS Emergency Alert Activated', timestamp: new Date().toISOString() },
        { status: 'Police Assigned', title: 'Railway Police Command Notified', timestamp: new Date().toISOString() },
        { status: 'Police On the Way', title: 'Inspector Vikram Singh Dispatched', timestamp: new Date().toISOString() }
      ],
      createdAt: new Date().toISOString()
    };

    complaints.unshift(sosComplaint);
    saveStoredComplaints(complaints);
    return { success: true, complaint: sosComplaint };
  }
};

export const fetchComplaintById = async (id) => {
  try {
    const response = await API.get(`/complaints/${id}`);
    return response.data;
  } catch (error) {
    const complaints = getStoredComplaints();
    const found = complaints.find(c => c.complaintId.toLowerCase() === id.toLowerCase());
    return { success: !!found, complaint: found || complaints[0] };
  }
};

export const updateStatus = async (id, statusData) => {
  try {
    const response = await API.put(`/complaints/${id}/status`, statusData);
    return response.data;
  } catch (error) {
    const complaints = getStoredComplaints();
    const index = complaints.findIndex(c => c.complaintId === id);
    if (index !== -1) {
      complaints[index].status = statusData.status;
      complaints[index].timeline.push({
        status: statusData.status,
        title: `Status changed to '${statusData.status}'`,
        timestamp: new Date().toISOString(),
        notes: statusData.notes || 'Updated by Railway Officer'
      });
      if (statusData.status === 'Resolved') {
        complaints[index].resolutionDetails = {
          resolvedAt: new Date().toISOString(),
          resolutionNotes: statusData.notes || 'Resolved on site by officer.',
          actionTaken: statusData.actionTaken || 'Verified & Handled.'
        };
      }
      saveStoredComplaints(complaints);
      return { success: true, complaint: complaints[index] };
    }
    return { success: false, message: 'Complaint not found' };
  }
};
