# RailSafe AI – Smart Railway Management & Passenger Safety System

![RailSafe AI Banner](https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80)

**RailSafe AI** is an enterprise-grade full-stack Railway Management and Security System engineered to modernize Indian Railways passenger safety, complaint management, real-time emergency dispatches, and multi-role governance.

---

## 🌟 Key Features

1. **Role-Based Portals**:
   - **Passenger Portal**: File complaints with train/coach/seat info, single-click emergency SOS, live tracking, AI Assistant, and multi-dimensional journey rating.
   - **Railway Police (RPF) Command Center**: Station radar view, priority alert queues, interactive maps, 1-click "Accept & En-Route" dispatch, and case resolution.
   - **Station Master Dashboard**: Operations logs, staff & RPF rosters, train passage trackers, and cleanliness scores.
   - **System Administrator**: Full system metrics, AI analytics charts (Recharts), audit trails, and PDF/CSV compliance exports.
2. **1-Click Emergency SOS**:
   - Giant pulsing SOS button sending passenger details, train number, coach, seat, and GPS location directly to the upcoming station RPF squad.
3. **Smart Station & Police Auto-Matching**:
   - System automatically identifies the next train stop and alerts assigned RPF personnel stationed there.
4. **Live Socket.IO Stepper Tracker**:
   - Real-time status progress: `Pending` → `Police Assigned` → `Police On the Way` → `Resolved` → `Closed`.
5. **AI Safety Assistant & Chatbot**:
   - Embedded floating chatbot answering safety queries, IRCTC guidelines, theft reporting, and instant SOS navigation.
6. **Dual-Mode Architecture**:
   - Runs against live Express + MongoDB + Socket.IO server OR standalone out-of-the-box via built-in frontend state simulation.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, React Router DOM v6, Framer Motion, Recharts, React Leaflet, Lucide React, Axios, Socket.IO Client.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), Socket.IO, JWT Authentication, bcryptjs, Multer, Helmet, Rate Limiter.
- **Theme**: Government Portal Aesthetic — Dark Blue (`#0B2545`), Royal Navy (`#134074`), Gold (`#D4AF37`), Emergency Red (`#E63946`), Clean Slate (`#F8FAFC`).

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18+)
- npm (v9+)
- MongoDB (Optional for standalone mode, required for full DB persistence)

### Installation

```bash
# 1. Install root dependencies & subfolders
npm run install:all
```

### Running the Application

#### Option A: Full-Stack Mode (Backend + Frontend)
```bash
# Seed initial sample data (MongoDB must be running)
npm run seed

# Start Backend Server (runs on http://localhost:5000)
npm run dev:backend

# In a new terminal, start Frontend Dev Server (runs on http://localhost:5173)
npm run dev:frontend
```

#### Option B: Standalone Frontend Simulation Mode
If MongoDB is not installed locally, simply run:
```bash
cd frontend
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser. The app will automatically utilize its built-in state simulation fallback so all role dashboards, SOS alerts, and complaint flows work out-of-the-box!

---

## 🔐 Pre-seeded Quick Demo Accounts

| Role | Email | Password | Details |
| :--- | :--- | :--- | :--- |
| **Passenger** | `passenger@railsafe.gov.in` | `password123` | Rajesh Sharma (Rajdhani Express) |
| **Railway Police (RPF)** | `police@railsafe.gov.in` | `password123` | Inspector Vikram Singh (Badge: RPF-DEL-402) |
| **Station Master** | `station@railsafe.gov.in` | `password123` | Alok Verma (Station: NDLS) |
| **Admin** | `admin@railsafe.gov.in` | `password123` | Chief System Security Admin |

*Note: Clicking any role button on the Login page auto-fills these credentials instantly.*

---

## 📊 REST API Endpoints

- `POST /api/auth/login` — Authenticate user & return JWT token.
- `POST /api/auth/register` — Register passenger or railway officer.
- `GET /api/complaints` — Retrieve complaints with filters.
- `POST /api/complaints` — File new complaint with photo upload.
- `POST /api/complaints/sos` — Trigger emergency SOS alert.
- `PUT /api/complaints/:id/status` — Update complaint timeline status.
- `GET /api/police/dashboard` — RPF Station Command metrics.
- `PUT /api/police/accept/:id` — RPF Officer accepts case.
- `GET /api/station/dashboard` — Station Master operations overview.
- `GET /api/admin/dashboard` — System-wide analytics & audit log.
- `POST /api/ai/chat` — Process passenger AI assistant prompt.

---

## 📄 License
This project is open-source under the MIT License.
