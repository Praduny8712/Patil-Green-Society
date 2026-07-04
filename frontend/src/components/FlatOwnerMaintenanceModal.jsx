import { useEffect, useState } from 'react';
import { apiFetch } from '../utils/api';
import PrintBill from './PrintBill';
import '../css/print-bill.css';

export default function FlatOwnerMaintenanceModal({ owner, onClose }) {
  const [report, setReport] = useState([]);
  const [billMonth, setBillMonth] = useState(new Date().toISOString().slice(0, 7));
  const [amount, setAmount] = useState(owner.monthlyMaintenanceAmount || 1500);
  const [message, setMessage] = useState('');
  const [printBill, setPrintBill] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadReport = async () => {
    setLoading(true);
    try {
      const res = await apiFetch(`/api/admin/flat-owners/${owner.id}/maintenance-report`);
      setReport(res.data || []);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadReport(); }, [owner.id]);

  const createBill = async () => {
    try {
      await apiFetch(`/api/admin/flat-owners/${owner.id}/maintenance-bill`, {
        method: 'POST',
        body: JSON.stringify({ billMonth, amount: Number(amount) }),
      });
      setMessage(`Bill created for ${billMonth} (due 1st)`);
      loadReport();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const updateAmount = async (billId, newAmount) => {
    try {
      await apiFetch(`/api/admin/bills/${billId}/amount`, {
        method: 'PATCH',
        body: JSON.stringify({ amount: Number(newAmount) }),
      });
      loadReport();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const adjustAmount = (bill, delta) => {
    const newAmt = Math.max(0, Number(bill.amount) + delta);
    updateAmount(bill.id, newAmt);
  };

  const statusBadge = (status) => {
    const cls = status === 'PAID' ? 'badge-paid' : status === 'OVERDUE' ? 'badge-overdue' : 'badge-pending';
    return <span className={`badge ${cls}`}>{status}</span>;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal maintenance-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Maintenance — Flat {owner.flatNumber}</h2>
        <p><strong>{owner.ownerName}</strong> · Monthly default: ₹{owner.monthlyMaintenanceAmount || amount}</p>
        {message && <div className="alert alert-success">{message}</div>}

        <div className="card" style={{ marginBottom: 16, padding: 16 }}>
          <h3>Create Monthly Bill (Due 1st)</h3>
          <div className="form-grid" style={{ alignItems: 'end' }}>
            <div className="form-group">
              <label>Month</label>
              <input type="month" value={billMonth} onChange={(e) => setBillMonth(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Amount (₹)</label>
              <div className="amount-controls">
                <button type="button" onClick={() => setAmount(Math.max(0, Number(amount) - 100))}>−</button>
                <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
                <button type="button" onClick={() => setAmount(Number(amount) + 100)}>+</button>
              </div>
            </div>
            <button className="btn btn-primary" onClick={createBill}>Generate Bill</button>
          </div>
        </div>

        {loading ? <p>Loading records...</p> : (
          report.length > 0 ? report.map((monthData) => (
            <div key={monthData.billMonth} className="card" style={{ marginBottom: 12 }}>
              <h3>{monthData.monthLabel}</h3>
              <p>Paid: ₹{monthData.paidAmount} · Pending: ₹{monthData.pendingAmount}</p>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Due Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Adjust Amount</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthData.bills.map((b) => (
                      <tr key={b.id}>
                        <td>{b.dueDate} (1st)</td>
                        <td>₹{b.amount}</td>
                        <td>{statusBadge(b.paymentStatus)}</td>
                        <td>
                          {b.paymentStatus !== 'PAID' ? (
                            <div className="amount-controls">
                              <button onClick={() => adjustAmount(b, -100)}>−</button>
                              <span>₹{b.amount}</span>
                              <button onClick={() => adjustAmount(b, 100)}>+</button>
                            </div>
                          ) : '—'}
                        </td>
                        <td>
                          <button className="btn btn-sm btn-secondary" onClick={() => setPrintBill(b)}>Print</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )) : <div className="empty-state">No maintenance records yet.</div>
        )}

        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>

        {printBill && (
          <PrintBill bill={printBill} owner={owner} onClose={() => setPrintBill(null)} />
        )}
      </div>
    </div>
  );
}
