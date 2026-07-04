import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { apiFetch } from '../../utils/api';

const emptyForm = { title: '', date: '', time: '', location: '', agenda: '', description: '' };

export default function MeetingManagement() {
  const [meetings, setMeetings] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  const loadMeetings = async () => {
    const res = await apiFetch('/api/admin/meetings');
    setMeetings(res.data);
  };

  useEffect(() => { loadMeetings(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await apiFetch(`/api/admin/meetings/${editId}`, { method: 'PUT', body: JSON.stringify(form) });
      } else {
        await apiFetch('/api/admin/meetings', { method: 'POST', body: JSON.stringify(form) });
      }
      setShowModal(false);
      setForm(emptyForm);
      setEditId(null);
      setMessage('Meeting saved successfully');
      loadMeetings();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleEdit = (meeting) => {
    setEditId(meeting.id);
    setForm({
      title: meeting.title,
      date: meeting.date,
      time: meeting.time,
      location: meeting.location || '',
      agenda: meeting.agenda || '',
      description: meeting.description || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this meeting?')) return;
    await apiFetch(`/api/admin/meetings/${id}`, { method: 'DELETE' });
    loadMeetings();
  };

  return (
    <AdminLayout title="Meeting Management">
      {message && <div className="alert alert-success">{message}</div>}
      <div className="toolbar">
        <div />
        <button className="btn btn-primary" onClick={() => { setEditId(null); setForm(emptyForm); setShowModal(true); }}>+ Create Meeting</button>
      </div>

      <div className="card table-wrapper">
        <table>
          <thead>
            <tr><th>Title</th><th>Date</th><th>Time</th><th>Location</th><th>Agenda</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {meetings.map((m) => (
              <tr key={m.id}>
                <td>{m.title}</td>
                <td>{m.date}</td>
                <td>{m.time}</td>
                <td>{m.location}</td>
                <td>{m.agenda?.substring(0, 50)}...</td>
                <td>
                  <button className="btn btn-sm btn-primary" onClick={() => handleEdit(m)}>Edit</button>{' '}
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(m.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editId ? 'Edit Meeting' : 'Create Society Meeting'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title *</label>
                <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Date *</label>
                  <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Time *</label>
                  <input required type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Location</label>
                <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Agenda</label>
                <textarea rows="2" value={form.agenda} onChange={(e) => setForm({ ...form, agenda: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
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
