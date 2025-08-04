import React, { useContext } from 'react';
import { Transaction } from './Transaction';
import { LoadingSpinner } from './LoadingSpinner';
import { GlobalContext } from '../context/GlobalState';

export const TransactionList = () => {
  const { transactions } = useContext(GlobalContext);

  const EmptyState = () => (
    <div style={{
      textAlign: 'center',
      padding: '60px 20px',
      color: '#6b7280'
    }}>
      <div style={{
        fontSize: '64px',
        marginBottom: '20px',
        opacity: 0.6,
        filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))'
      }}>
        📊
      </div>
      <h4 style={{
        margin: '0 0 12px 0',
        color: '#111827',
        fontSize: '1.25rem',
        fontWeight: '700',
        lineHeight: '1.3'
      }}>
        No transactions yet
      </h4>
      <p style={{
        margin: 0,
        fontSize: '1rem',
        lineHeight: '1.6',
        color: '#6b7280',
        fontWeight: '500',
        maxWidth: '300px',
        marginLeft: 'auto',
        marginRight: 'auto'
      }}>
        Start by adding your first income or expense transaction above.
      </p>
    </div>
  );

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      border: '3px solid #e5e7eb'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '24px'
      }}>
        <h3 style={{
          margin: 0,
          fontSize: '1.5rem',
          fontWeight: '800',
          color: '#111827',
          lineHeight: '1.3'
        }}>
          Transaction History
        </h3>
        {transactions.length > 0 && (
          <span style={{
            fontSize: '0.875rem',
            color: '#6b7280',
            fontWeight: '700',
            backgroundColor: '#f3f4f6',
            padding: '8px 16px',
            borderRadius: '20px',
            border: '2px solid #e5e7eb'
          }}>
            {transactions.length} {transactions.length === 1 ? 'transaction' : 'transactions'}
          </span>
        )}
      </div>
      
      {transactions.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="list" style={{ margin: 0 }}>
          {transactions.map(transaction => (
            <Transaction key={transaction.id} transaction={transaction} />
          ))}
        </ul>
      )}
    </div>
  )
}
