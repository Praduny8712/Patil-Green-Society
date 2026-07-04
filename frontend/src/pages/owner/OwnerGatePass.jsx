import { useEffect, useState } from 'react';
import OwnerLayout from '../../components/OwnerLayout';
import { apiFetch, getImageUrl } from '../../utils/api';

export default function OwnerGatePass() {
  const [pending, setPending] = useState([]);
  const [allPasses, setAllPasses] = useState([]);
  const [message, setMessage] = useState('');

  const loadData = () => {
    Promise.all([
      apiFetch('/api/owner/gate-passes/pending'),
      apiFetch('/api/owner/gate-passes'),
    ]).then(([p, a]) => {
      setPending(p.data || []);
      setAllPasses(a.data || []);
    }).catch(() => {});
  };

  useEffect(() => { loadData(); }, []);

  const handleApprove = async (id, approve) => {
    const endpoint = approve ? 'approve' : 'reject';
    try {
      await apiFetch(`/api/owner/gate-passes/${id}/${endpoint}`, { method: 'POST' });
      setMessage(approve ? 'Guest approved — guard notified' : 'Guest rejected');
      loadData();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const statusLabel = {
    PENDING_OWNER_APPROVAL: 'Waiting',
    REJECTED: 'Rejected',
    CHECKED_IN: 'Inside',
    CHECKED_OUT: 'Left',
  };

  return (
    <OwnerLayout title="Gate Pass">
      {message && <div className="alert alert-success">{message}</div>}

      {pending.length > 0 && (
        <div className="card" style={{ marginBottom: 24, border: '2px solid #e85d04' }}>
          <h3>🔔 Pending Approval ({pending.length})</h3>
          {pending.map((p) => (
            <div key={p.id} style={{ display: 'flex', gap: 16, padding: 12, borderBottom: '1px solid #eee', alignItems: 'center' }}>
              {p.guestPhoto && <img src={getImageUrl(p.guestPhoto)} alt="" style={{ width: 60, height: 60, borderRadius: 8 }} />}
              <div style={{ flex: 1 }}>
                <strong>{p.guestName}</strong> · {p.guestMobile || 'No mobile'}
                <p>{p.note || 'No note'}</p>
                <small>Guard: {p.guardName} · {new Date(p.createdAt).toLocaleString()}</small>
              </div>
              <button className="btn btn-primary" onClick={() => handleApprove(p.id, true)}>✓ Approve</button>
              <button className="btn btn-danger" onClick={() => handleApprove(p.id, false)}>✗ Reject</button>
            </div>
          ))}
        </div>
      )}

      <h3>All Gate Pass Records</h3>
      <div className="card table-wrapper">
        <table>
          <thead>
            <tr><th>Guest</th><th>Mobile</th><th>Note</th><th>Photo</th><th>In</th><th>Out</th><th>Status</th></tr>
          </thead>
          <tbody>
            {allPasses.map((p) => (
              <tr key={p.id}>
                <td>{p.guestName}</td>
                <td>{p.guestMobile || '—'}</td>
                <td>{p.note || '—'}</td>
                <td>{p.guestPhoto ? <img src={getImageUrl(p.guestPhoto)} alt="" style={{ width: 40, borderRadius: 4 }} /> : '—'}</td>
                <td>{p.inTime ? new Date(p.inTime).toLocaleString() : '—'}</td>
                <td>{p.outTime ? new Date(p.outTime).toLocaleString() : '—'}</td>
                <td>{statusLabel[p.status] || p.status}</td>
              </tr>
            ))}
            {allPasses.length === 0 && <tr><td colSpan="7" className="empty-state">No gate pass records</td></tr>}
          </tbody>
        </table>
      </div>
    </OwnerLayout>
  );
}
