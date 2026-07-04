import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import OwnerLayout from '../../components/OwnerLayout';
import PayBillModal from '../../components/PayBillModal';
import { apiFetch, getImageUrl } from '../../utils/api';
import '../../css/owner-dashboard.css';

export default function OwnerDashboard() {
  const [profile, setProfile] = useState(null);
  const [bills, setBills] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [monthlyReport, setMonthlyReport] = useState([]);
  const [payBill, setPayBill] = useState(null);
  const [message, setMessage] = useState('');

  const loadData = () => {
    Promise.all([
      apiFetch('/api/owner/profile'),
      apiFetch('/api/owner/bills'),
      apiFetch('/api/owner/complaints'),
      apiFetch('/api/owner/bills/monthly-report'),
    ]).then(([prof, billData, compData, reportData]) => {
      setProfile(prof.data);
      setBills(billData.data || []);
      setComplaints(compData.data || []);
      setMonthlyReport(reportData.data || []);
    }).catch(() => {});
  };

  useEffect(() => { loadData(); }, []);

  const pendingBills = bills.filter((b) => b.paymentStatus === 'PENDING' || b.paymentStatus === 'OVERDUE');
  const pendingComplaints = complaints.filter((c) => c.status === 'PENDING').length;
  const currentMonth = monthlyReport[0];

  const statusBadge = (status) => {
    const cls = status === 'PAID' ? 'badge-paid' : status === 'OVERDUE' ? 'badge-overdue' : 'badge-pending';
    return <span className={`badge ${cls}`}>{status}</span>;
  };

  const handlePaymentSuccess = (msg) => {
    setMessage(msg);
    setPayBill(null);
    loadData();
  };

  return (
    <OwnerLayout title="Dashboard">
      {message && <div className="alert alert-success">{message}</div>}

      <div className="owner-welcome-card">
        <div className="owner-photo-wrap">
          {profile?.profilePhoto ? (
            <img src={getImageUrl(profile.profilePhoto)} alt={profile.ownerName} className="owner-photo" />
          ) : (
            <div className="owner-photo-placeholder">👤</div>
          )}
        </div>
        <div className="owner-welcome-info">
          <h2>Welcome, {profile?.ownerName || 'Resident'}</h2>
          <p>Flat {profile?.flatNumber} · {profile?.flatType} · Login: {profile?.loginId}</p>
          <p className="owner-mobile">📱 {profile?.mobile}</p>
        </div>
        <Link to="/owner/profile" className="btn btn-secondary btn-sm">View Profile</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-value">{pendingBills.length}</div>
          <div className="stat-label">Pending Bills</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-value">{bills.filter((b) => b.paymentStatus === 'PAID').length}</div>
          <div className="stat-label">Paid Bills</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-value">{pendingComplaints}</div>
          <div className="stat-label">Open Complaints</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👨‍👩‍👧</div>
          <div className="stat-value">{profile?.numberOfPeople || 0}</div>
          <div className="stat-label">Family Members</div>
        </div>
      </div>

      <div className="owner-section">
        <div className="section-header">
          <h3>Pay Maintenance Bill</h3>
          <Link to="/owner/bills" className="btn btn-sm btn-secondary">View All Records</Link>
        </div>

        {pendingBills.length > 0 ? (
          <div className="pending-bills-list">
            {pendingBills.slice(0, 3).map((bill) => (
              <div key={bill.id} className="pending-bill-card">
                <div>
                  <strong>₹{bill.amount}</strong>
                  <span className="bill-month-tag">{bill.billMonth || 'Monthly Bill'}</span>
                  <p>Due: {bill.dueDate} · Flat {bill.flatNumber}</p>
                </div>
                <div className="bill-actions">
                  {statusBadge(bill.paymentStatus)}
                  <button className="btn btn-primary btn-sm" onClick={() => setPayBill(bill)}>
                    Pay Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card empty-state">No pending maintenance bills. All payments are up to date!</div>
        )}
      </div>

      <div className="owner-section">
        <div className="section-header">
          <h3>Monthly Maintenance Report</h3>
        </div>
        {monthlyReport.length > 0 ? (
          <div className="monthly-report-grid">
            {monthlyReport.slice(0, 4).map((report) => (
              <div key={report.billMonth} className="monthly-report-card">
                <h4>{report.monthLabel}</h4>
                <div className="report-stats">
                  <span>Total: ₹{report.totalAmount}</span>
                  <span className="paid">Paid: ₹{report.paidAmount}</span>
                  <span className="pending">Pending: ₹{report.pendingAmount}</span>
                </div>
                <p>{report.paidBills}/{report.totalBills} bills paid</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="card empty-state">No maintenance records yet.</div>
        )}

        {currentMonth && (
          <p className="current-month-note">
            Current month ({currentMonth.monthLabel}): ₹{currentMonth.pendingAmount} pending
          </p>
        )}
      </div>

      <div className="about-grid">
        <Link to="/owner/bills" className="about-card" style={{ textDecoration: 'none' }}>
          <div className="icon">💳</div>
          <h3>Pay & Records</h3>
          <p>Pay bills online and view monthly maintenance history</p>
        </Link>
        <Link to="/owner/complaints" className="about-card" style={{ textDecoration: 'none' }}>
          <div className="icon">📝</div>
          <h3>Complaints</h3>
          <p>Submit and track your complaints</p>
        </Link>
      </div>

      {payBill && (
        <PayBillModal
          bill={payBill}
          onClose={() => setPayBill(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </OwnerLayout>
  );
}
