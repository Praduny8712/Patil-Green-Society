import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { apiFetch, getImageUrl } from '../../utils/api';

const statusLabel = {
  PENDING_OWNER_APPROVAL: 'Waiting Owner',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
  CHECKED_IN: 'Checked In',
  CHECKED_OUT: 'Checked Out',
};

export default function GatePassManagement() {
  const [passes, setPasses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/api/admin/gate-passes')
      .then((r) => setPasses(r.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const statusClass = (s) => {
    if (s === 'CHECKED_OUT') return 'badge-paid';
    if (s === 'REJECTED') return 'badge-overdue';
    if (s === 'PENDING_OWNER_APPROVAL') return 'badge-pending';
    return 'badge-paid';
  };

  return (
    <AdminLayout title="Gate Pass Records">
      <div className="card table-wrapper">
        {loading ? <p>Loading...</p> : (
          <table>
            <thead>
              <tr>
                <th>Guest</th><th>Mobile</th><th>Flat</th><th>Owner</th><th>Guard</th>
                <th>Note</th><th>Photo</th><th>In</th><th>Out</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {passes.map((p) => (
                <tr key={p.id}>
                  <td>{p.guestName}</td>
                  <td>{p.guestMobile || '—'}</td>
                  <td>{p.flatNumber}</td>
                  <td>{p.ownerName}<br /><small>{p.ownerMobile}</small></td>
                  <td>{p.guardName}</td>
                  <td>{p.note || '—'}</td>
                  <td>{p.guestPhoto ? <img src={getImageUrl(p.guestPhoto)} alt="" style={{ width: 40, height: 40, borderRadius: 4 }} /> : '—'}</td>
                  <td>{p.inTime ? new Date(p.inTime).toLocaleString() : '—'}</td>
                  <td>{p.outTime ? new Date(p.outTime).toLocaleString() : '—'}</td>
                  <td><span className={`badge ${statusClass(p.status)}`}>{statusLabel[p.status] || p.status}</span></td>
                </tr>
              ))}
              {passes.length === 0 && <tr><td colSpan="10" className="empty-state">No gate pass records</td></tr>}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
}
