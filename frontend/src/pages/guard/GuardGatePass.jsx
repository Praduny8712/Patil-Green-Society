import { useEffect, useState } from 'react';
import GuardLayout from '../../components/GuardLayout';
import { apiFetch, uploadFile, getImageUrl } from '../../utils/api';

const statusLabel = {
  PENDING_OWNER_APPROVAL: '⏳ Waiting owner approval',
  REJECTED: '❌ Rejected by owner',
  CHECKED_IN: '✅ Checked in',
  CHECKED_OUT: '🚪 Checked out',
};

export default function GuardGatePass() {
  const [passes, setPasses] = useState([]);
  const [form, setForm] = useState({ flatNumber: '', guestName: '', guestMobile: '', note: '', guestPhoto: '' });
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);

  const loadPasses = () => apiFetch('/api/guard/gate-passes').then((r) => setPasses(r.data || [])).catch(() => {});

  useEffect(() => { loadPasses(); }, []);

  const handlePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const path = await uploadFile(file, 'guard', 'gatepass');
    setForm({ ...form, guestPhoto: path });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/api/guard/gate-passes', { method: 'POST', body: JSON.stringify(form) });
      setMessage('Gate pass created — owner will be notified for approval');
      setForm({ flatNumber: '', guestName: '', guestMobile: '', note: '', guestPhoto: '' });
      setShowForm(false);
      loadPasses();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleCheckout = async (id) => {
    await apiFetch(`/api/guard/gate-passes/${id}/checkout`, { method: 'POST' });
    loadPasses();
  };

  return (
    <GuardLayout title="Gate Pass">
      {message && <div className="alert alert-success">{message}</div>}

      <button className="btn btn-primary" style={{ marginBottom: 16 }} onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : '+ New Guest Entry'}
      </button>

      {showForm && (
        <div className="card" style={{ marginBottom: 24, padding: 16 }}>
          <h3>Register Guest</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group"><label>Flat Number *</label>
                <input required value={form.flatNumber} onChange={(e) => setForm({ ...form, flatNumber: e.target.value })} placeholder="e.g. A-101" />
              </div>
              <div className="form-group"><label>Guest Name *</label>
                <input required value={form.guestName} onChange={(e) => setForm({ ...form, guestName: e.target.value })} />
              </div>
              <div className="form-group"><label>Guest Mobile</label>
                <input value={form.guestMobile} onChange={(e) => setForm({ ...form, guestMobile: e.target.value })} />
              </div>
              <div className="form-group full-width"><label>Note</label>
                <textarea rows="2" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Purpose of visit..." />
              </div>
              <div className="form-group"><label>Guest Photo</label>
                <input type="file" accept="image/*" onChange={handlePhoto} />
                {form.guestPhoto && <img src={getImageUrl(form.guestPhoto)} alt="" style={{ width: 60, marginTop: 8, borderRadius: 4 }} />}
              </div>
            </div>
            <button type="submit" className="btn btn-primary">Submit & Ring Owner</button>
          </form>
        </div>
      )}

      <div className="card table-wrapper">
        <h3>Today's Gate Passes</h3>
        <table>
          <thead>
            <tr><th>Guest</th><th>Flat</th><th>Owner</th><th>Note</th><th>Photo</th><th>In</th><th>Out</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {passes.map((p) => (
              <tr key={p.id}>
                <td>{p.guestName}<br /><small>{p.guestMobile}</small></td>
                <td>{p.flatNumber}</td>
                <td>{p.ownerName}</td>
                <td>{p.note || '—'}</td>
                <td>{p.guestPhoto ? <img src={getImageUrl(p.guestPhoto)} alt="" style={{ width: 40, borderRadius: 4 }} /> : '—'}</td>
                <td>{p.inTime ? new Date(p.inTime).toLocaleTimeString() : '—'}</td>
                <td>{p.outTime ? new Date(p.outTime).toLocaleTimeString() : '—'}</td>
                <td>{statusLabel[p.status] || p.status}</td>
                <td>
                  {p.status === 'CHECKED_IN' && (
                    <button className="btn btn-sm btn-primary" onClick={() => handleCheckout(p.id)}>Check Out</button>
                  )}
                </td>
              </tr>
            ))}
            {passes.length === 0 && <tr><td colSpan="9" className="empty-state">No passes today</td></tr>}
          </tbody>
        </table>
      </div>
    </GuardLayout>
  );
}
