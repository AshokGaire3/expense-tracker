import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

//Money formatter function
function moneyFormatter(num) {
  let p = Math.abs(num).toFixed(2).split('.');
  return (
    '$ ' + (num < 0 ? '-' : '') +
    p[0]
      .split('')
      .reverse()
      .reduce(function (acc, num, i, orig) {
        return num === '-' ? acc : num + (i && !(i % 3) ? ',' : '') + acc;
      }, '') +
    '.' +
    p[1]
  );
}

export const Balance = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map(transaction => transaction.amount);
  const total = amounts.reduce((acc, item) => (acc += item), 0);

  const isPositive = total >= 0;
  const isZero = total === 0;

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '40px 32px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      border: '3px solid #e5e7eb',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        right: '-50%',
        width: '200%',
        height: '200%',
        background: isPositive 
          ? 'linear-gradient(135deg, rgba(5, 150, 105, 0.08) 0%, rgba(34, 197, 94, 0.08) 100%)'
          : isZero
          ? 'linear-gradient(135deg, rgba(107, 114, 128, 0.08) 0%, rgba(156, 163, 175, 0.08) 100%)'
          : 'linear-gradient(135deg, rgba(220, 38, 38, 0.08) 0%, rgba(239, 68, 68, 0.08) 100%)',
        borderRadius: '50%',
        zIndex: 0
      }} />
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <h4 style={{
          margin: '0 0 20px 0',
          textTransform: 'uppercase',
          fontWeight: '800',
          fontSize: '0.875rem',
          color: '#4b5563',
          letterSpacing: '0.15em',
          lineHeight: '1.2'
        }}>
          Your Balance
        </h4>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          marginBottom: '16px'
        }}>
          <div style={{
            fontSize: '32px',
            opacity: 0.9,
            filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))'
          }}>
            {isPositive ? '💰' : isZero ? '⚖️' : '📉'}
          </div>
          <h1 style={{
            letterSpacing: '-0.025em',
            margin: 0,
            fontWeight: '800',
            fontSize: '3rem',
            color: isPositive ? '#059669' : isZero ? '#4b5563' : '#dc2626',
            textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease-in-out',
            lineHeight: '1.1'
          }}>
            {moneyFormatter(total)}
          </h1>
        </div>
        
        <p style={{
          margin: 0,
          fontSize: '1rem',
          color: '#6b7280',
          fontWeight: '600',
          lineHeight: '1.5',
          maxWidth: '300px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          {isPositive 
            ? 'Excellent! You\'re managing your finances well.' 
            : isZero 
            ? 'Your balance is neutral. Keep tracking to see your progress.' 
            : 'Monitor your spending to improve your financial health.'
          }
        </p>
      </div>
    </div>
  )
}
