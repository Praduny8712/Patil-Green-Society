import { useEffect, useState } from 'react';
import GuardLayout from '../../components/GuardLayout';
import { apiFetch, getImageUrl } from '../../utils/api';

export default function GuardDashboard() {
  const [profile, setProfile] = useState(null);
  const [passes, setPasses] = useState([]);
  const [salaryBills, setSalaryBills] = useState([]);

  useEffect(() => {
    Promise.all([
      apiFetch('/api/guard/profile'),
      apiFetch('/api/guard/gate-passes'),
      apiFetch('/api/guard/salary-bills'),
    ]).then(([p, gp, sb]) => {
      setProfile(p.data);
      setPasses(gp.data || []);
      setSalaryBills(sb.data || []);
    }).catch(() => {});
  }, []);

  const pending = passes.filter((p) => p.status === 'PENDING_OWNER_APPROVAL').length;
  const checkedIn = passes.filter((p) => p.status === 'CHECKED_IN').length;

  return (
    <GuardLayout title="Guard Dashboard">
      {profile && (
        <div className="card" style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24 }}>
          {profile.photo && <img src={getImageUrl(profile.photo)} alt="" style={{ width: 80, height: 80, borderRadius: '50%' }} />}
          <div>
            <h2>{profile.name}</h2>
            <p>{profile.mobile} · {profile.address}</p>
            <p>Login: {profile.loginId}</p>
          </div>
        </div>
      )}

      <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        <div className="card stat-card"><h3>{passes.length}</h3><p>Today's Passes</p></div>
        <div className="card stat-card"><h3>{pending}</h3><p>Waiting Owner</p></div>
        <div className="card stat-card"><h3>{checkedIn}</h3><p>Guests Inside</p></div>
      </div>

      <h3>Salary Bills</h3>
      <div className="card table-wrapper">
        <table>
          <thead><tr><th>Month</th><th>Amount</th><th>Status</th><th>Paid On</th></tr></thead>
          <tbody>
            {salaryBills.map((b) => (
              <tr key={b.id}>
                <td>{b.billMonth}</td>
                <td>₹{b.amount}</td>
                <td><span className={`badge ${b.paymentStatus === 'PAID' ? 'badge-paid' : 'badge-pending'}`}>{b.paymentStatus}</span></td>
                <td>{b.paidAt ? new Date(b.paidAt).toLocaleDateString() : '—'}</td>
              </tr>
            ))}
            {salaryBills.length === 0 && <tr><td colSpan="4">No salary bills</td></tr>}
          </tbody>
        </table>
      </div>
    </GuardLayout>
  );
}
