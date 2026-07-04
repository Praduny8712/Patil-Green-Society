import { useEffect, useState } from 'react';
import OwnerLayout from '../../components/OwnerLayout';
import PayBillModal from '../../components/PayBillModal';
import PrintBill from '../../components/PrintBill';
import { apiFetch } from '../../utils/api';
import '../../css/owner-bills.css';

export default function OwnerBills() {
  const [bills, setBills] = useState([]);
  const [monthlyReport, setMonthlyReport] = useState([]);
  const [activeTab, setActiveTab] = useState('pay');
  const [payBill, setPayBill] = useState(null);
  const [printBill, setPrintBill] = useState(null);
  const [message, setMessage] = useState('');

  const loadData = () => {
    Promise.all([
      apiFetch('/api/owner/bills'),
      apiFetch('/api/owner/bills/monthly-report'),
    ]).then(([billRes, reportRes]) => {
      setBills(billRes.data || []);
      setMonthlyReport(reportRes.data || []);
    }).catch(() => {});
  };

  useEffect(() => { loadData(); }, []);

  const pendingBills = bills.filter((b) => b.paymentStatus !== 'PAID');
  const paidBills = bills.filter((b) => b.paymentStatus === 'PAID');

  const statusBadge = (status) => {
    const cls = status === 'PAID' ? 'badge-paid' : status === 'OVERDUE' ? 'badge-overdue' : 'badge-pending';
    return <span className={`badge ${cls}`}>{status}</span>;
  };

  const formatPaymentMethod = (method) => method ? method.replace(/_/g, ' ') : '-';

  const handlePaymentSuccess = (msg) => {
    setMessage(msg);
    setPayBill(null);
    loadData();
  };

  return (
    <OwnerLayout title="Maintenance Bills">
      {message && <div className="alert alert-success">{message}</div>}

      <div className="bills-tabs">
        <button className={activeTab === 'pay' ? 'active' : ''} onClick={() => setActiveTab('pay')}>
          💳 Pay Bills ({pendingBills.length})
        </button>
        <button className={activeTab === 'record' ? 'active' : ''} onClick={() => setActiveTab('record')}>
          📋 Maintenance Record
        </button>
        <button className={activeTab === 'history' ? 'active' : ''} onClick={() => setActiveTab('history')}>
          ✅ Payment History ({paidBills.length})
        </button>
      </div>

      {activeTab === 'pay' && (
        <div className="card">
          {pendingBills.length > 0 ? (
            <div className="pending-bills-list">
              {pendingBills.map((bill) => (
                <div key={bill.id} className="pending-bill-card">
                  <div>
                    <strong className="bill-amount">₹{bill.amount}</strong>
                    <span className="bill-month-tag">{bill.billMonth}</span>
                    <p>Flat {bill.flatNumber} · Due: {bill.dueDate}</p>
                  </div>
                  <div className="bill-actions">
                    {statusBadge(bill.paymentStatus)}
                    <button className="btn btn-primary" onClick={() => setPayBill(bill)}>
                      Pay Now
                    </button>
                    <button className="btn btn-sm btn-secondary" onClick={() => setPrintBill(bill)}>Print</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">All bills are paid. Great job!</div>
          )}
        </div>
      )}

      {activeTab === 'record' && (
        <div className="monthly-records">
          {monthlyReport.length > 0 ? monthlyReport.map((report) => (
            <div key={report.billMonth} className="month-record-card">
              <div className="month-record-header">
                <h3>{report.monthLabel}</h3>
                <div className="month-record-summary">
                  <span>Total: ₹{report.totalAmount}</span>
                  <span className="paid">Paid: ₹{report.paidAmount}</span>
                  <span className="pending">Pending: ₹{report.pendingAmount}</span>
                </div>
              </div>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Due Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Payment Method</th>
                      <th>Paid On</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.bills.map((b) => (
                      <tr key={b.id}>
                        <td>{b.dueDate}</td>
                        <td>₹{b.amount}</td>
                        <td>{statusBadge(b.paymentStatus)}</td>
                        <td>{formatPaymentMethod(b.paymentMethod)}</td>
                        <td>{b.paidAt ? new Date(b.paidAt).toLocaleString() : '-'}</td>
                        <td>
                          {b.paymentStatus !== 'PAID' ? (
                            <>
                              <button className="btn btn-sm btn-primary" onClick={() => setPayBill(b)}>Pay</button>{' '}
                              <button className="btn btn-sm btn-secondary" onClick={() => setPrintBill(b)}>Print</button>
                            </>
                          ) : (
                            <>
                              <span className="paid-check">✓ Paid</span>{' '}
                              <button className="btn btn-sm btn-secondary" onClick={() => setPrintBill(b)}>Print</button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )) : (
            <div className="card empty-state">No maintenance records found.</div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="card table-wrapper">
          {paidBills.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Payment Method</th>
                  <th>Transaction Ref</th>
                  <th>Paid On</th>
                </tr>
              </thead>
              <tbody>
                {paidBills.map((b) => (
                  <tr key={b.id}>
                    <td>{b.billMonth}</td>
                    <td>₹{b.amount}</td>
                    <td>{b.dueDate}</td>
                    <td>{formatPaymentMethod(b.paymentMethod)}</td>
                    <td>{b.transactionRef || '-'}</td>
                    <td>{b.paidAt ? new Date(b.paidAt).toLocaleString() : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="empty-state">No payment history yet.</div>
          )}
        </div>
      )}

      {payBill && (
        <PayBillModal
          bill={payBill}
          onClose={() => setPayBill(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}

      {printBill && (
        <PrintBill bill={printBill} onClose={() => setPrintBill(null)} />
      )}
    </OwnerLayout>
  );
}
