import React from 'react';

const LoadingSpinner = ({ label = 'Processing Safety Request...' }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
      gap: '16px'
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        border: '4px solid rgba(19, 64, 116, 0.15)',
        borderTop: '4px solid var(--primary-blue)',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-muted)' }}>
        {label}
      </div>
    </div>
  );
};

export default LoadingSpinner;
