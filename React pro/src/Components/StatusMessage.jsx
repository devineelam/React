import React from 'react';

export default function StatusMessage({ status }) {
  const getStyles = () => {
    switch (status) {
      case 'success':
        return { backgroundColor: '#d4edda', color: '#155724', border: '1px solid #c3e6cb' };
      case 'error':
        return { backgroundColor: '#f8d7da', color: '#721c24', border: '1px solid #f5c6cb' };
      case 'warning':
        return { backgroundColor: '#fff3cd', color: '#856404', border: '1px solid #ffeeba' };
      default:
        return { backgroundColor: '#e2e3e5', color: '#383d41', border: '1px solid #d6d8db' };
    }
  };

  return (
    <div
      style={{
        ...getStyles(),
        padding: '12px 20px',
        borderRadius: '5px',
        margin: '10px 0',
        fontWeight: 'bold'
      }}
    >
      Status: {status ? status.toUpperCase() : 'DEFAULT'}
    </div>
  );
}