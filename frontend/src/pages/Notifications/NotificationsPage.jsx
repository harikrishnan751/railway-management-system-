import React from 'react';
import { useNotifications } from '../../context/NotificationContext';
import Badge from '../../components/common/Badge';
import { Bell, CheckCheck, ShieldAlert } from 'lucide-react';

const NotificationsPage = () => {
  const { notifications, markAllAsRead } = useNotifications();

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '22px' }}>Live Security Notifications</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Real-time updates from RPF dispatch, SOS alerts, and complaint progress.</p>
          </div>
          <button onClick={markAllAsRead} className="btn btn-outline" style={{ display: 'flex', gap: '6px' }}>
            <CheckCheck size={16} /> Mark All Read
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {notifications.map(n => (
            <div key={n.id} style={{
              background: n.isRead ? 'white' : 'rgba(212, 175, 55, 0.08)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}>
              <div style={{ background: n.type === 'SOS' ? 'rgba(230,57,70,0.1)' : 'rgba(19,64,116,0.1)', padding: '10px', borderRadius: '50%' }}>
                <ShieldAlert size={24} color={n.type === 'SOS' ? '#E63946' : '#134074'} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: '15px', color: n.type === 'SOS' ? '#E63946' : 'var(--primary-navy)' }}>
                  {n.title}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {n.message}
                </div>
                <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '4px' }}>
                  {new Date(n.timestamp).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
