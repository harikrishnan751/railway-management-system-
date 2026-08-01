import React from 'react';
import { ShieldAlert, AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const EmergencyAlertBanner = ({ count = 1, latestSos }) => {
  if (!count || count === 0) return null;

  return (
    <div style={{
      background: 'linear-gradient(135deg, #DC2626 0%, #991B1B 100%)',
      color: 'white',
      borderRadius: '16px',
      padding: '18px 24px',
      marginBottom: '24px',
      boxShadow: '0 10px 25px rgba(220, 38, 38, 0.3)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '16px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.2)',
          padding: '12px',
          borderRadius: '50%',
          display: 'flex'
        }}>
          <ShieldAlert size={32} className="sos-pulse-btn" style={{ borderRadius: '50%' }} />
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            CRITICAL SOS EMERGENCY ALERT ({count} ACTIVE)
          </div>
          <div style={{ fontSize: '13px', opacity: 0.9, marginTop: '2px' }}>
            {latestSos ? (
              <>Train <strong>{latestSos.trainNumber}</strong> (Coach {latestSos.coach}, Seat {latestSos.seatNumber}) — {latestSos.passengerName} requested emergency dispatch at <strong>{latestSos.nextStation}</strong></>
            ) : (
              'Emergency dispatch required for active passenger alert at upcoming station platform.'
            )}
          </div>
        </div>
      </div>

      <Link
        to={latestSos ? `/complaint/${latestSos.complaintId}` : '/sos'}
        className="btn"
        style={{
          background: 'white',
          color: '#DC2626',
          fontWeight: 800,
          borderRadius: '20px',
          padding: '10px 20px'
        }}
      >
        Respond Immediately <ArrowRight size={18} />
      </Link>
    </div>
  );
};

export default EmergencyAlertBanner;
