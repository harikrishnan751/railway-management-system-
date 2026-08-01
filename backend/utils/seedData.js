const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Police = require('../models/Police');
const Station = require('../models/Station');
const Train = require('../models/Train');
const Complaint = require('../models/Complaint');
const Feedback = require('../models/Feedback');
const Settings = require('../models/Settings');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/railsafe_db';

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing collections
    await User.deleteMany({});
    await Police.deleteMany({});
    await Station.deleteMany({});
    await Train.deleteMany({});
    await Complaint.deleteMany({});
    await Feedback.deleteMany({});
    await Settings.deleteMany({});

    console.log('Cleared existing data.');

    // 1. Create Users
    const users = await User.create([
      {
        name: 'Rajesh Sharma',
        email: 'passenger@railsafe.gov.in',
        phone: '+91 9876543210',
        password: 'password123',
        role: 'passenger',
        pnrHistory: ['2415890123', '8523910482']
      },
      {
        name: 'Inspector Vikram Singh',
        email: 'police@railsafe.gov.in',
        phone: '+91 9811223344',
        password: 'password123',
        role: 'police',
        stationCode: 'NDLS',
        badgeNumber: 'RPF-DEL-402'
      },
      {
        name: 'Station Master Alok Verma',
        email: 'station@railsafe.gov.in',
        phone: '+91 9899887766',
        password: 'password123',
        role: 'station_master',
        stationCode: 'NDLS'
      },
      {
        name: 'Chief Admin Security',
        email: 'admin@railsafe.gov.in',
        phone: '+91 9900112233',
        password: 'password123',
        role: 'admin'
      }
    ]);

    console.log('Seeded Users');

    // 2. Create Police Profile
    const policeUser = users.find(u => u.role === 'police');
    const police = await Police.create({
      userId: policeUser._id,
      badgeNumber: 'RPF-DEL-402',
      name: 'Inspector Vikram Singh',
      phone: '+91 9811223344',
      assignedStation: 'NDLS',
      rank: 'Inspector',
      dutyStatus: 'on_duty',
      activeCasesCount: 1,
      resolvedCasesCount: 24,
      location: { lat: 28.6139, lng: 77.2090 }
    });

    console.log('Seeded Police Officer');

    // 3. Create Stations
    const stations = await Station.create([
      {
        code: 'NDLS',
        name: 'New Delhi Railway Station',
        division: 'Delhi Division',
        zone: 'Northern Railway (NR)',
        state: 'Delhi',
        stationMasterName: 'Alok Verma',
        contactPhone: '011-23345678',
        rpfOutpost: { inchargeName: 'Vikram Singh', phone: '011-23349999', activePersonnel: 12 },
        location: { lat: 28.6430, lng: 77.2194 }
      },
      {
        code: 'BCT',
        name: 'Mumbai Central',
        division: 'Mumbai Division',
        zone: 'Western Railway (WR)',
        state: 'Maharashtra',
        stationMasterName: 'Pravin Joshi',
        contactPhone: '022-23071234',
        rpfOutpost: { inchargeName: 'Sanjay Sawant', phone: '022-23074321', activePersonnel: 15 },
        location: { lat: 18.9696, lng: 72.8193 }
      },
      {
        code: 'HWH',
        name: 'Howrah Junction',
        division: 'Howrah Division',
        zone: 'Eastern Railway (ER)',
        state: 'West Bengal',
        stationMasterName: 'Subhasish Roy',
        contactPhone: '033-26601234',
        rpfOutpost: { inchargeName: 'Arup Banerjee', phone: '033-26604321', activePersonnel: 10 },
        location: { lat: 22.5839, lng: 88.3426 }
      }
    ]);

    console.log('Seeded Stations');

    // 4. Create Trains
    await Train.create([
      {
        trainNumber: '12951',
        trainName: 'Mumbai Rajdhani Express',
        startStation: 'BCT',
        endStation: 'NDLS',
        stationsOnRoute: [
          { stationCode: 'BCT', stationName: 'Mumbai Central', departureTime: '17:00', sequenceOrder: 1 },
          { stationCode: 'ST', stationName: 'Surat', departureTime: '19:43', sequenceOrder: 2 },
          { stationCode: 'BRC', stationName: 'Vadodara Junction', departureTime: '21:16', sequenceOrder: 3 },
          { stationCode: 'RTM', stationName: 'Ratlam Junction', departureTime: '00:28', sequenceOrder: 4 },
          { stationCode: 'KOTA', stationName: 'Kota Junction', departureTime: '03:15', sequenceOrder: 5 },
          { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '08:32', sequenceOrder: 6 }
        ]
      },
      {
        trainNumber: '12301',
        trainName: 'Howrah Rajdhani Express',
        startStation: 'HWH',
        endStation: 'NDLS',
        stationsOnRoute: [
          { stationCode: 'HWH', stationName: 'Howrah Junction', departureTime: '16:50', sequenceOrder: 1 },
          { stationCode: 'DGR', stationName: 'Durgapur', departureTime: '18:48', sequenceOrder: 2 },
          { stationCode: 'DHN', stationName: 'Dhanbad Junction', departureTime: '20:00', sequenceOrder: 3 },
          { stationCode: 'GAYA', stationName: 'Gaya Junction', departureTime: '22:34', sequenceOrder: 4 },
          { stationCode: 'PRYJ', stationName: 'Prayagraj Junction', departureTime: '02:30', sequenceOrder: 5 },
          { stationCode: 'NDLS', stationName: 'New Delhi', arrivalTime: '10:05', sequenceOrder: 6 }
        ]
      }
    ]);

    console.log('Seeded Trains');

    // 5. Create Sample Complaints
    const passengerUser = users.find(u => u.role === 'passenger');
    await Complaint.create([
      {
        complaintId: 'RC-2026-8942',
        passengerId: passengerUser._id,
        passengerName: 'Rajesh Sharma',
        passengerPhone: '+91 9876543210',
        pnrNumber: '2415890123',
        trainNumber: '12951',
        coach: 'B4',
        seatNumber: '32',
        currentStation: 'KOTA',
        nextStation: 'NDLS',
        category: 'Harassment',
        description: 'Unidentified individual causing noise and behaving rudely near berth 30-34.',
        emergencyLevel: 'High',
        status: 'Police Assigned',
        assignedPolice: {
          policeId: police._id,
          officerName: 'Inspector Vikram Singh',
          officerBadge: 'RPF-DEL-402',
          officerPhone: '+91 9811223344',
          assignedAt: new Date()
        },
        timeline: [
          { status: 'Pending', title: 'Complaint Submitted', timestamp: new Date(Date.now() - 3600000) },
          { status: 'Police Assigned', title: 'Police Assigned to NDLS Station', timestamp: new Date(Date.now() - 1800000) }
        ]
      },
      {
        complaintId: 'RC-2026-1049',
        passengerId: passengerUser._id,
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
          policeId: police._id,
          officerName: 'Inspector Vikram Singh',
          officerBadge: 'RPF-DEL-402',
          officerPhone: '+91 9811223344',
          assignedAt: new Date(Date.now() - 86400000)
        },
        resolutionDetails: {
          resolvedAt: new Date(Date.now() - 43200000),
          resolutionNotes: 'Onboard cleaning team attended and washed the compartment floor.',
          actionTaken: 'Cleaned and sanitized washroom.'
        },
        timeline: [
          { status: 'Pending', title: 'Complaint Submitted', timestamp: new Date(Date.now() - 86400000) },
          { status: 'Police Assigned', title: 'Staff Dispatched', timestamp: new Date(Date.now() - 70000000) },
          { status: 'Resolved', title: 'Issue Resolved & Verified', timestamp: new Date(Date.now() - 43200000) }
        ]
      }
    ]);

    console.log('Seeded Complaints');

    // 6. Create Initial Settings
    await Settings.create({
      systemName: 'RailSafe AI Portal',
      emergencyHotline: '139',
      rpfHelpline: '182',
      enableAutoDispatch: true,
      enableSmsAlerts: true,
      enableEmailAlerts: true,
      aiChatbotActive: true
    });

    console.log('Seeded Settings.');
    console.log('✅ Database Seeding Successfully Completed!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
