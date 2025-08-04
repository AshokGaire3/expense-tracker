import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalState';

//Money formatter function
function moneyFormatter(num) {
  let p = num.toFixed(2).split('.');
  return (
    '$ ' +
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

export const IncomeExpenses = () => {
  const { transactions } = useContext(GlobalContext);

  const amounts = transactions.map(transaction => transaction.amount);

  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => (acc += item), 0);

  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
    -1
  );

  return (
    <div className="inc-exp-container">
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 20px'
      }}>
        <div style={{
          width: '56px',
          height: '56px',
          background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '16px',
          boxShadow: '0 8px 16px -4px rgba(5, 150, 105, 0.3)',
          border: '3px solid rgba(255, 255, 255, 0.2)'
        }}>
          <span style={{ 
            color: 'white', 
            fontSize: '24px',
            fontWeight: 'bold',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
          }}>📈</span>
        </div>
        <h4 style={{
          margin: '0 0 12px 0',
          textTransform: 'uppercase',
          fontWeight: '800',
          fontSize: '0.875rem',
          color: '#4b5563',
          letterSpacing: '0.15em',
          lineHeight: '1.2'
        }}>
          Income
        </h4>
        <p className="money plus" style={{
          margin: '0 0 8px 0',
          fontSize: '2.25rem',
          fontWeight: '800',
          letterSpacing: '-0.025em',
          color: '#059669',
          lineHeight: '1.1',
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
        }}>
          {moneyFormatter(income)}
        </p>
        <span style={{
          fontSize: '0.875rem',
          color: '#6b7280',
          fontWeight: '600',
          lineHeight: '1.4'
        }}>
          Total earnings
        </span>
      </div>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0 20px'
      }}>
        <div style={{
          width: '56px',
          height: '56px',
          background: 'linear-gradient(135deg, #dc2626 0%, #ef4444 100%)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '16px',
          boxShadow: '0 8px 16px -4px rgba(220, 38, 38, 0.3)',
          border: '3px solid rgba(255, 255, 255, 0.2)'
        }}>
          <span style={{ 
            color: 'white', 
            fontSize: '24px',
            fontWeight: 'bold',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
          }}>📉</span>
        </div>
        <h4 style={{
          margin: '0 0 12px 0',
          textTransform: 'uppercase',
          fontWeight: '800',
          fontSize: '0.875rem',
          color: '#4b5563',
          letterSpacing: '0.15em',
          lineHeight: '1.2'
        }}>
          Expense
        </h4>
        <p className="money minus" style={{
          margin: '0 0 8px 0',
          fontSize: '2.25rem',
          fontWeight: '800',
          letterSpacing: '-0.025em',
          color: '#dc2626',
          lineHeight: '1.1',
          textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
        }}>
          {moneyFormatter(expense)}
        </p>
        <span style={{
          fontSize: '0.875rem',
          color: '#6b7280',
          fontWeight: '600',
          lineHeight: '1.4'
        }}>
          Total spending
        </span>
      </div>
    </div>
  )
}
