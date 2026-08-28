import React, { useState } from 'react';

export default function DynamicButton() {
  const [isPrimary, setIsPrimary] = useState(true);

  return (
    <div style={{ padding: '20px' }}>
      <h2>1. Dynamic Styling Based on State</h2>
      <button
        onClick={() => setIsPrimary(!isPrimary)}
        style={{
          backgroundColor: isPrimary ? '#007bff' : '#28a745',
          color: '#ffffff',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        Click to Change Color (Current: {isPrimary ? 'Blue' : 'Green'})
      </button>
    </div>
  );
}