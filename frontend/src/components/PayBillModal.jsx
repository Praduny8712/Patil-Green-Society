import { useState } from 'react';
import { apiFetch } from '../utils/api';

const PAYMENT_METHODS = [
  { value: 'UPI', label: 'UPI', icon: '📱', desc: 'Google Pay, PhonePe, Paytm' },
  { value: 'CREDIT_CARD', label: 'Credit Card', icon: '💳', desc: 'Visa, Mastercard, RuPay' },
  { value: 'DEBIT_CARD', label: 'Debit Card', icon: '💳', desc: 'Bank debit card' },
  { value: 'NET_BANKING', label: 'Net Banking', icon: '🏦', desc: 'All major banks' },
  { value: 'CASH', label: 'Cash', icon: '💵', desc: 'Pay at society office' },
  { value: 'CHEQUE', label: 'Cheque', icon: '📄', desc: 'Cheque payment' },
];

export default function PayBillModal({ bill, onClose, onSuccess }) {
  const [method, setMethod] = useState('UPI');
  const [transactionRef, setTransactionRef] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePay = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await apiFetch(`/api/owner/bills/${bill.id}/pay`, {
        method: 'POST',
        body: JSON.stringify({
          paymentMethod: method,
          transactionRef: transactionRef || undefined,
        }),
      });
      onSuccess(`Payment of ₹${bill.amount} successful via ${method.replace(/_/g, ' ')}. Ref: ${res.data.transactionRef}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal pay-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Pay Maintenance Bill</h2>
        <div className="pay-bill-summary">
          <p><strong>Amount:</strong> ₹{bill.amount}</p>
          <p><strong>Flat:</strong> {bill.flatNumber}</p>
          <p><strong>Due Date:</strong> {bill.dueDate}</p>
          <p><strong>Month:</strong> {bill.billMonth}</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handlePay}>
          <div className="form-group">
            <label>Select Payment Method *</label>
            <div className="payment-methods-grid">
              {PAYMENT_METHODS.map((pm) => (
                <label
                  key={pm.value}
                  className={`payment-method-card ${method === pm.value ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={pm.value}
                    checked={method === pm.value}
                    onChange={() => setMethod(pm.value)}
                  />
                  <span className="pm-icon">{pm.icon}</span>
                  <span className="pm-label">{pm.label}</span>
                  <span className="pm-desc">{pm.desc}</span>
                </label>
              ))}
            </div>
          </div>

          {(method === 'UPI' || method === 'NET_BANKING' || method === 'CHEQUE') && (
            <div className="form-group">
              <label>Transaction / Reference ID (optional)</label>
              <input
                value={transactionRef}
                onChange={(e) => setTransactionRef(e.target.value)}
                placeholder="Enter UPI ref, cheque no., etc."
              />
            </div>
          )}

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Processing...' : `Pay ₹${bill.amount}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
