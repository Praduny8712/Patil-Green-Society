import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { apiFetch, uploadFile, getImageUrl } from '../../utils/api';

const emptyForm = { eventName: '', date: '', time: '', location: '', description: '', eventImage: '' };

export default function EventManagement() {
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  const loadEvents = async () => {
    const res = await apiFetch('/api/admin/events');
    setEvents(res.data);
  };

  useEffect(() => { loadEvents(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await apiFetch(`/api/admin/events/${editId}`, { method: 'PUT', body: JSON.stringify(form) });
      } else {
        await apiFetch('/api/admin/events', { method: 'POST', body: JSON.stringify(form) });
      }
      setShowModal(false);
      setForm(emptyForm);
      setEditId(null);
      setMessage('Event saved successfully');
      loadEvents();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleEdit = (event) => {
    setEditId(event.id);
    setForm({
      eventName: event.eventName,
      date: event.date,
      time: event.time,
      location: event.location || '',
      description: event.description || '',
      eventImage: event.eventImage || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    await apiFetch(`/api/admin/events/${id}`, { method: 'DELETE' });
    loadEvents();
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const path = await uploadFile(file, 'admin', 'events');
    setForm({ ...form, eventImage: path });
  };

  return (
    <AdminLayout title="Event Management">
      {message && <div className="alert alert-success">{message}</div>}
      <div className="toolbar">
        <div />
        <button className="btn btn-primary" onClick={() => { setEditId(null); setForm(emptyForm); setShowModal(true); }}>+ Add Event</button>
      </div>

      <div className="events-grid">
        {events.map((event) => (
          <div key={event.id} className="event-card">
            {event.eventImage ? (
              <img src={getImageUrl(event.eventImage)} alt={event.eventName} />
            ) : (
              <div style={{ height: 150, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>🎉</div>
            )}
            <div className="card-body">
              <h3>{event.eventName}</h3>
              <p>📅 {event.date} | 🕐 {event.time}</p>
              <p>📍 {event.location}</p>
              <p>{event.description}</p>
              <div style={{ marginTop: 12 }}>
                <button className="btn btn-sm btn-primary" onClick={() => handleEdit(event)}>Edit</button>{' '}
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(event.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editId ? 'Edit Event' : 'Add Event'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Event Name *</label>
                <input required value={form.eventName} onChange={(e) => setForm({ ...form, eventName: e.target.value })} />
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
                <label>Description</label>
                <textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Event Image</label>
                <input type="file" accept="image/*" onChange={handleImageUpload} />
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
