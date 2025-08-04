import React, {useState, useContext} from 'react'
import { GlobalContext } from '../context/GlobalState';

export const AddTransaction = () => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { addTransaction } = useContext(GlobalContext);

  const validateForm = () => {
    const newErrors = {};
    
    if (!text.trim()) {
      newErrors.text = 'Transaction description is required';
    } else if (text.trim().length < 3) {
      newErrors.text = 'Description must be at least 3 characters';
    }
    
    if (!amount) {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(amount) || parseFloat(amount) === 0) {
      newErrors.amount = 'Please enter a valid amount';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    // Simulate a small delay for better UX
    await new Promise(resolve => setTimeout(resolve, 300));

    const newTransaction = {
      id: Math.floor(Math.random() * 100000000),
      text: text.trim(),
      amount: +amount,
      date: new Date().toISOString()
    }

    addTransaction(newTransaction);
    
    // Reset form
    setText('');
    setAmount('');
    setErrors({});
    setIsSubmitting(false);
  }

  const handleTextChange = (e) => {
    setText(e.target.value);
    if (errors.text) {
      setErrors(prev => ({ ...prev, text: '' }));
    }
  };

  const handleAmountChange = (e) => {
    setAmount(e.target.value);
    if (errors.amount) {
      setErrors(prev => ({ ...prev, amount: '' }));
    }
  };

  return (
    <div style={{
      background: 'white',
      borderRadius: '16px',
      padding: '32px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      border: '3px solid #e5e7eb'
    }}>
      <h3 style={{ 
        margin: '0 0 24px 0',
        fontSize: '1.5rem',
        fontWeight: '800',
        color: '#111827',
        lineHeight: '1.3'
      }}>
        Add New Transaction
      </h3>
      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: '24px' }}>
          <label htmlFor="text" style={{
            display: 'block',
            marginBottom: '10px',
            fontWeight: '700',
            color: '#111827',
            fontSize: '0.875rem',
            lineHeight: '1.4'
          }}>
            Description
          </label>
          <input 
            type="text" 
            id="text"
            value={text} 
            onChange={handleTextChange} 
            placeholder="Enter transaction description..." 
            style={{
              width: '100%',
              padding: '16px 20px',
              border: `3px solid ${errors.text ? '#dc2626' : '#d1d5db'}`,
              borderRadius: '12px',
              fontSize: '16px',
              transition: 'all 0.2s ease-in-out',
              backgroundColor: 'white',
              fontWeight: '500',
              color: '#111827'
            }}
            disabled={isSubmitting}
          />
          {errors.text && (
            <p style={{
              color: '#dc2626',
              fontSize: '0.875rem',
              margin: '8px 0 0 0',
              fontWeight: '600'
            }}>
              {errors.text}
            </p>
          )}
        </div>
        <div style={{ marginBottom: '32px' }}>
          <label htmlFor="amount" style={{
            display: 'block',
            marginBottom: '10px',
            fontWeight: '700',
            color: '#111827',
            fontSize: '0.875rem',
            lineHeight: '1.4'
          }}>
            Amount
          </label>
          <div style={{ position: 'relative' }}>
            <span style={{
              position: 'absolute',
              left: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#6b7280',
              fontSize: '18px',
              fontWeight: '700'
            }}>
              $
            </span>
            <input 
              type="number" 
              id="amount"
              value={amount} 
              onChange={handleAmountChange} 
              placeholder="0.00" 
              step="0.01"
              style={{
                width: '100%',
                padding: '16px 20px 16px 40px',
                border: `3px solid ${errors.amount ? '#dc2626' : '#d1d5db'}`,
                borderRadius: '12px',
                fontSize: '16px',
                transition: 'all 0.2s ease-in-out',
                backgroundColor: 'white',
                fontWeight: '500',
                color: '#111827'
              }}
              disabled={isSubmitting}
            />
          </div>
          {errors.amount && (
            <p style={{
              color: '#dc2626',
              fontSize: '0.875rem',
              margin: '8px 0 0 0',
              fontWeight: '600'
            }}>
              {errors.amount}
            </p>
          )}
          <p style={{
            color: '#6b7280',
            fontSize: '0.875rem',
            margin: '8px 0 0 0',
            fontStyle: 'italic',
            fontWeight: '500',
            lineHeight: '1.4'
          }}>
            Negative for expense, positive for income
          </p>
        </div>
        <button 
          type="submit" 
          className="btn"
          disabled={isSubmitting}
          style={{
            opacity: isSubmitting ? 0.7 : 1,
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            fontWeight: '700',
            padding: '18px 24px',
            borderRadius: '12px'
          }}
        >
          {isSubmitting ? 'Adding...' : 'Add Transaction'}
        </button>
      </form>
    </div>
  )
}
