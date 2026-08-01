import React from 'react';

const Badge = ({ type = 'info', text }) => {
  const styles = {
    Pending: { bg: 'rgba(244, 162, 97, 0.15)', color: '#D97706', border: '#F59E0B' },
    'Police Assigned': { bg: 'rgba(2, 132, 199, 0.15)', color: '#0284C7', border: '#0284C7' },
    'Police On the Way': { bg: 'rgba(147, 51, 234, 0.15)', color: '#9333EA', border: '#A855F7' },
    Resolved: { bg: 'rgba(42, 157, 143, 0.15)', color: '#2A9D8F', border: '#10B981' },
    Closed: { bg: 'rgba(100, 116, 139, 0.15)', color: '#64748B', border: '#94A3B8' },
    'Critical SOS': { bg: 'rgba(230, 57, 70, 0.2)', color: '#E63946', border: '#DC2626' },
    High: { bg: 'rgba(239, 68, 68, 0.15)', color: '#EF4444', border: '#F87171' },
    Normal: { bg: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6', border: '#60A5FA' }
  };

  const style = styles[type] || styles['Normal'];

  return (
    <span style={{
      background: style.bg,
      color: style.color,
      border: `1px solid ${style.border}`,
      padding: '4px 10px',
      borderRadius: '20px',
      fontSize: '11px',
      fontWeight: 800,
      letterSpacing: '0.5px',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px'
    }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: style.color }}></span>
      {text || type}
    </span>
  );
};

export default Badge;
