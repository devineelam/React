import React, { useState } from 'react';

export default function LandingPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const themeStyle = {
    backgroundColor: isDarkMode ? '#121212' : '#ffffff',
    color: isDarkMode ? '#ffffff' : '#000000',
    minHeight: '300px',
    padding: '30px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={themeStyle}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>4. Landing Page</h2>
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
            backgroundColor: isDarkMode ? '#ffffff' : '#121212',
            color: isDarkMode ? '#121212' : '#ffffff',
            border: 'none',
            borderRadius: '4px'
          }}
        >
          Switch to {isDarkMode ? 'Light' : 'Dark'} Mode
        </button>
      </header>
      <main style={{ marginTop: '20px' }}>
        <h3>Welcome to Our React Application</h3>
        <p>This is a demonstration of state-driven theme switching for the landing page task.</p>
      </main>
    </div>
  );
}