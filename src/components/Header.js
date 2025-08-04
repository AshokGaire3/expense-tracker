import React from 'react';

export const Header = () => {
  return (
    <header style={{ 
      textAlign: 'center', 
      marginBottom: '2rem',
      padding: '20px 0'
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        gap: '16px',
        marginBottom: '12px'
      }}>
        <div style={{
          width: '48px',
          height: '48px',
          background: 'linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 16px -4px rgba(79, 70, 229, 0.3)',
          border: '3px solid rgba(255, 255, 255, 0.2)'
        }}>
          <span style={{ 
            color: 'white', 
            fontSize: '24px', 
            fontWeight: 'bold',
            lineHeight: 1,
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
          }}>💰</span>
        </div>
        <h2 style={{ 
          margin: 0,
          fontSize: '2.25rem',
          fontWeight: '800',
          background: 'linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          letterSpacing: '-0.025em'
        }}>
          Expense Tracker
        </h2>
      </div>
      <p style={{ 
        margin: 0,
        color: 'rgba(255, 255, 255, 0.95)',
        fontSize: '1.125rem',
        fontWeight: '500',
        textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
        lineHeight: '1.5'
      }}>
        Track your income and expenses with ease
      </p>
    </header>
  );
};
