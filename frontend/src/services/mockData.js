export const INITIAL_MOCK_COMPLAINTS = [
  {
    complaintId: 'RC-2026-8942',
    passengerName: 'Rajesh Sharma',
    passengerPhone: '+91 9876543210',
    pnrNumber: '2415890123',
    trainNumber: '12951',
    coach: 'B4',
    seatNumber: '32',
    currentStation: 'KOTA',
    nextStation: 'NDLS',
    category: 'Harassment',
    description: 'Unidentified individual causing noise and behaving rudely near berth 30-34 in B4 coach.',
    emergencyLevel: 'High',
    status: 'Police Assigned',
    assignedPolice: {
      policeId: 'pol-101',
      officerName: 'Inspector Vikram Singh',
      officerBadge: 'RPF-DEL-402',
      officerPhone: '+91 9811223344',
      assignedAt: '2026-07-28T10:15:00.000Z'
    },
    timeline: [
      { status: 'Pending', title: 'Complaint Submitted', timestamp: '2026-07-28T10:00:00.000Z' },
      { status: 'Police Assigned', title: 'Police Assigned to NDLS Station', timestamp: '2026-07-28T10:15:00.000Z' }
    ],
    createdAt: '2026-07-28T10:00:00.000Z'
  },
  {
    complaintId: 'SOS-2026-9110',
    passengerName: 'Ananya Verma',
    passengerPhone: '+91 9123456780',
    pnrNumber: '4589120349',
    trainNumber: '12301',
    coach: 'A2',
    seatNumber: '18',
    currentStation: 'PRYJ',
    nextStation: 'NDLS',
    category: 'Medical Emergency',
    description: '🚨 CRITICAL MEDICAL EMERGENCY SOS: Passenger suffering acute chest pain. Oxygen support required at NDLS platform 4.',
    emergencyLevel: 'Critical SOS',
    status: 'Police On the Way',
    assignedPolice: {
      policeId: 'pol-101',
      officerName: 'Inspector Vikram Singh',
      officerBadge: 'RPF-DEL-402',
      officerPhone: '+91 9811223344',
      assignedAt: '2026-07-28T10:45:00.000Z'
    },
    timeline: [
      { status: 'Pending', title: '🚨 SOS Alert Triggered', timestamp: '2026-07-28T10:40:00.000Z' },
      { status: 'Police Assigned', title: 'Officer Dispatched', timestamp: '2026-07-28T10:42:00.000Z' },
      { status: 'Police On the Way', title: 'Medical Team En Route to Platform', timestamp: '2026-07-28T10:45:00.000Z' }
    ],
    createdAt: '2026-07-28T10:40:00.000Z'
  },
  {
    complaintId: 'RC-2026-1049',
    passengerName: 'Priya Mehta',
    passengerPhone: '+91 9123456789',
    pnrNumber: '8523910482',
    trainNumber: '12301',
    coach: 'A1',
    seatNumber: '14',
    currentStation: 'PRYJ',
    nextStation: 'NDLS',
    category: 'Cleanliness',
    description: 'Washroom water leakage and dirty floor near coach A1 entrance.',
    emergencyLevel: 'Normal',
    status: 'Resolved',
    assignedPolice: {
      policeId: 'pol-101',
      officerName: 'Inspector Vikram Singh',
      officerBadge: 'RPF-DEL-402',
      officerPhone: '+91 9811223344',
      assignedAt: '2026-07-27T14:00:00.000Z'
    },
    resolutionDetails: {
      resolvedAt: '2026-07-27T16:30:00.000Z',
      resolutionNotes: 'Onboard cleaning team sanitized washroom.',
      actionTaken: 'Cleaned and disinfected compartment.'
    },
    timeline: [
      { status: 'Pending', title: 'Complaint Registered', timestamp: '2026-07-27T13:00:00.000Z' },
      { status: 'Police Assigned', title: 'Staff Alerted', timestamp: '2026-07-27T14:00:00.000Z' },
      { status: 'Resolved', title: 'Issue Solved & Disinfected', timestamp: '2026-07-27T16:30:00.000Z' }
    ],
    createdAt: '2026-07-27T13:00:00.000Z'
  }
];

export const MOCK_STATIONS = [
  { code: 'NDLS', name: 'New Delhi Railway Station', division: 'Delhi', zone: 'NR' },
  { code: 'BCT', name: 'Mumbai Central', division: 'Mumbai', zone: 'WR' },
  { code: 'HWH', name: 'Howrah Junction', division: 'Howrah', zone: 'ER' },
  { code: 'MAS', name: 'Chennai Central', division: 'Chennai', zone: 'SR' },
  { code: 'CNB', name: 'Kanpur Central', division: 'Allahabad', zone: 'NCR' },
  { code: 'KOTA', name: 'Kota Junction', division: 'Kota', zone: 'WCR' }
];

export const MOCK_POLICE_OFFICERS = [
  { id: 'pol-101', name: 'Inspector Vikram Singh', badgeNumber: 'RPF-DEL-402', phone: '+91 9811223344', station: 'NDLS', status: 'on_duty', rank: 'Inspector' },
  { id: 'pol-102', name: 'Sub-Inspector Rohit Roy', badgeNumber: 'RPF-BCT-109', phone: '+91 9822334455', station: 'BCT', status: 'on_duty', rank: 'Sub-Inspector' },
  { id: 'pol-103', name: 'Constable Sunita Devi', badgeNumber: 'RPF-HWH-305', phone: '+91 9833445566', station: 'HWH', status: 'on_duty', rank: 'Constable' }
];

export const MOCK_ANALYTICS = {
  kpis: {
    totalPassengers: 14250,
    totalComplaints: 342,
    emergencyComplaints: 28,
    resolvedComplaints: 310,
    avgResponseTimeMinutes: '4.5 mins',
    cleanlinessScore: '4.7 / 5',
    activePoliceOnDuty: 42
  },
  categoryData: [
    { name: 'Cleanliness', value: 38 },
    { name: 'Security', value: 24 },
    { name: 'Theft', value: 16 },
    { name: 'Harassment', value: 10 },
    { name: 'Food Quality', value: 12 }
  ],
  monthlyData: [
    { month: 'Jan', complaints: 42, resolved: 38 },
    { month: 'Feb', complaints: 58, resolved: 52 },
    { month: 'Mar', complaints: 65, resolved: 60 },
    { month: 'Apr', complaints: 48, resolved: 45 },
    { month: 'May', complaints: 72, resolved: 68 },
    { month: 'Jun', complaints: 89, resolved: 82 },
    { month: 'Jul', complaints: 64, resolved: 59 }
  ]
};
