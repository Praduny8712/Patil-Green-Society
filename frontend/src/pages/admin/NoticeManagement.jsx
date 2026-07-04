import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { apiFetch } from '../../utils/api';

const emptyForm = { title: '', content: '', noticeType: 'SOCIETY_NOTICE' };

export default function NoticeManagement() {
  const [notices, setNotices] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  const loadNotices = async () => {
    const res = await apiFetch('/api/admin/notices');
    setNotices(res.data);
  };

  useEffect(() => { loadNotices(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await apiFetch(`/api/admin/notices/${editId}`, { method: 'PUT', body: JSON.stringify(form) });
      } else {
        await apiFetch('/api/admin/notices', { method: 'POST', body: JSON.stringify(form) });
      }
      setShowModal(false);
      setForm(emptyForm);
      setEditId(null);
      setMessage('Notice saved successfully');
      loadNotices();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleEdit = (notice) => {
    setEditId(notice.id);
    setForm({ title: notice.title, content: notice.content, noticeType: notice.noticeType });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this notice?')) return;
    await apiFetch(`/api/admin/notices/${id}`, { method: 'DELETE' });
    loadNotices();
  };

  const typeLabel = (type) => type?.replace(/_/g, ' ');

  return (
    <AdminLayout title="Notice Board Management">
      {message && <div className="alert alert-success">{message}</div>}
      <div className="toolbar">
        <div />
        <button className="btn btn-primary" onClick={() => { setEditId(null); setForm(emptyForm); setShowModal(true); }}>+ Add Notice</button>
      </div>

      <div className="notices-grid">
        {notices.map((n) => (
          <div key={n.id} className={`notice-card ${n.noticeType === 'EMERGENCY_UPDATE' ? 'emergency' : n.noticeType === 'IMPORTANT_INFORMATION' ? 'important' : ''}`}>
            <span className="badge badge-notice">{typeLabel(n.noticeType)}</span>
            <h3>{n.title}</h3>
            <p>{n.content}</p>
            <small>{new Date(n.createdAt).toLocaleString()}</small>
            <div style={{ marginTop: 12 }}>
              <button className="btn btn-sm btn-primary" onClick={() => handleEdit(n)}>Edit</button>{' '}
              <button className="btn btn-sm btn-danger" onClick={() => handleDelete(n.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editId ? 'Edit Notice' : 'Add Society Notice'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Notice Type *</label>
                <select value={form.noticeType} onChange={(e) => setForm({ ...form, noticeType: e.target.value })}>
                  <option value="SOCIETY_NOTICE">Society Notice</option>
                  <option value="IMPORTANT_INFORMATION">Important Information</option>
                  <option value="EMERGENCY_UPDATE">Emergency Update</option>
                </select>
              </div>
              <div className="form-group">
                <label>Content *</label>
                <textarea required rows="4" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
