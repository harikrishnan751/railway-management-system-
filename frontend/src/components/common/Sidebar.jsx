import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  FilePlus, 
  History, 
  ShieldAlert, 
  Star, 
  BarChart3, 
  FileText, 
  Bell, 
  Settings, 
  UserCheck, 
  Building2, 
  Train
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useAuth();
  const role = user?.role || 'passenger';

  const navItems = [
    { label: 'Dashboard', path: `/dashboard/${role}`, icon: LayoutDashboard, roles: ['passenger', 'police', 'station_master', 'admin'] },
    { label: 'Emergency SOS', path: '/sos', icon: ShieldAlert, roles: ['passenger', 'police', 'station_master', 'admin'] },
    { label: 'File Complaint', path: '/complaint/new', icon: FilePlus, roles: ['passenger', 'admin'] },
    { label: 'Complaint History', path: '/complaints', icon: History, roles: ['passenger', 'police', 'station_master', 'admin'] },
    { label: 'Station Management', path: '/dashboard/station_master', icon: Building2, roles: ['station_master', 'admin'] },
    { label: 'Police Duty Hub', path: '/dashboard/police', icon: UserCheck, roles: ['police', 'admin'] },
    { label: 'Feedback & Rating', path: '/feedback', icon: Star, roles: ['passenger', 'admin'] },
    { label: 'AI Analytics', path: '/analytics', icon: BarChart3, roles: ['station_master', 'admin'] },
    { label: 'Reports & Export', path: '/reports', icon: FileText, roles: ['station_master', 'admin'] },
    { label: 'Notifications', path: '/notifications', icon: Bell, roles: ['passenger', 'police', 'station_master', 'admin'] },
    { label: 'System Settings', path: '/settings', icon: Settings, roles: ['admin'] }
  ];

  const filteredItems = navItems.filter(item => item.roles.includes(role));

  return (
    <aside style={{
      width: '260px',
      background: 'var(--primary-navy)',
      color: 'white',
      padding: '24px 16px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxShadow: '4px 0 15px rgba(0,0,0,0.05)'
    }}>
      <div>
        <div style={{
          padding: '12px 16px',
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px'
        }}>
          <div style={{
            background: 'var(--accent-gold)',
            color: 'var(--primary-navy)',
            padding: '6px',
            borderRadius: '8px',
            fontWeight: 800
          }}>
            {role.substring(0, 2).toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 700, textTransform: 'capitalize' }}>
              {role.replace('_', ' ')} Hub
            </div>
            <div style={{ fontSize: '11px', color: '#8DA9C4' }}>Active Security Session</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {filteredItems.map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: 600,
                  color: isActive ? 'white' : '#8DA9C4',
                  background: isActive ? 'var(--primary-blue)' : 'transparent',
                  transition: 'all 0.2s ease'
                })}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </div>

      <div style={{
        padding: '16px',
        background: 'rgba(212, 175, 55, 0.1)',
        border: '1px solid rgba(212, 175, 55, 0.3)',
        borderRadius: '12px',
        textAlign: 'center'
      }}>
        <Train size={24} color="#D4AF37" style={{ marginBottom: '6px' }} />
        <div style={{ fontSize: '12px', fontWeight: 700, color: '#D4AF37' }}>RPF Emergency Hotline</div>
        <div style={{ fontSize: '16px', fontWeight: 800, color: 'white' }}>182 / 139</div>
      </div>
    </aside>
  );
};

export default Sidebar;
