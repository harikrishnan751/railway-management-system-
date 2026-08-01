import React from 'react';

const StatCard = ({ title, value, icon: Icon, color = '#134074', subtitle }) => {
  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {title}
        </div>
        <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--primary-navy)', margin: '4px 0' }}>
          {value}
        </div>
        {subtitle && (
          <div style={{ fontSize: '11px', color: '#64748B' }}>
            {subtitle}
          </div>
        )}
      </div>
      <div style={{
        background: `rgba(${parseInt(color.slice(1,3),16)}, ${parseInt(color.slice(3,5),16)}, ${parseInt(color.slice(5,7),16)}, 0.12)`,
        color: color,
        padding: '14px',
        borderRadius: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <Icon size={26} />
      </div>
    </div>
  );
};

export default StatCard;
