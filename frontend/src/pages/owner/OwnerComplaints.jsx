import { useEffect, useState } from 'react';
import OwnerLayout from '../../components/OwnerLayout';
import { apiFetch } from '../../utils/api';

export default function OwnerComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: '', description: '' });
  const [message, setMessage] = useState('');

  const loadComplaints = async () => {
    const res = await apiFetch('/api/owner/complaints');
    setComplaints(res.data || []);
  };

  useEffect(() => { loadComplaints(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.description.trim()) {
      setMessage('Please fill all fields');
      return;
    }
    try {
      await apiFetch('/api/owner/complaints', { method: 'POST', body: JSON.stringify(form) });
      setForm({ title: '', description: '' });
      setShowForm(false);
      setMessage('Complaint submitted successfully');
      loadComplaints();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const statusBadge = (status) => {
    const map = { PENDING: 'badge-pending', ACCEPTED: 'badge-accepted', REJECTED: 'badge-rejected', COMPLETED: 'badge-completed' };
    return <span className={`badge ${map[status]}`}>{status}</span>;
  };

  return (
    <OwnerLayout title="Complaints">
      {message && <div className="alert alert-success">{message}</div>}
      <div className="toolbar">
        <div />
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>+ Submit Complaint</button>
      </div>

      <div className="card table-wrapper">
        {complaints.length > 0 ? (
          <table>
            <thead>
              <tr><th>Title</th><th>Description</th><th>Status</th><th>Remarks</th><th>Date</th></tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <tr key={c.id}>
                  <td>{c.title}</td>
                  <td>{c.description?.substring(0, 60)}...</td>
                  <td>{statusBadge(c.status)}</td>
                  <td>{c.adminRemarks || '-'}</td>
                  <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">No complaints submitted yet.</div>
        )}
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Submit Complaint</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea required rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </OwnerLayout>
  );
}
