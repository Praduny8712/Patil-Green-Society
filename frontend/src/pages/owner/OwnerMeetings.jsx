import { useEffect, useState } from 'react';
import OwnerLayout from '../../components/OwnerLayout';
import { apiFetch } from '../../utils/api';

export default function OwnerMeetings() {
  const [meetings, setMeetings] = useState([]);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    Promise.all([
      apiFetch('/api/owner/meetings'),
      apiFetch('/api/owner/notices'),
    ]).then(([m, n]) => {
      setMeetings(m.data || []);
      setNotices(n.data || []);
    }).catch(() => {});
  }, []);

  return (
    <OwnerLayout title="Meetings & Notices">
      <h3 style={{ marginBottom: 16, fontFamily: 'var(--font-heading)' }}>Society Meetings</h3>
      {meetings.length > 0 ? (
        <div className="meetings-grid" style={{ marginBottom: 32 }}>
          {meetings.map((m) => (
            <div key={m.id} className="meeting-card">
              <h3>{m.title}</h3>
              <div className="meeting-meta">
                <span>📅 {m.date}</span>
                <span>🕐 {m.time}</span>
                <span>📍 {m.location}</span>
              </div>
              <p><strong>Agenda:</strong> {m.agenda}</p>
              <p>{m.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="card empty-state" style={{ marginBottom: 32 }}>No meetings scheduled.</div>
      )}

      <h3 style={{ marginBottom: 16, fontFamily: 'var(--font-heading)' }}>Notices</h3>
      {notices.length > 0 ? (
        <div className="notices-grid">
          {notices.map((n) => (
            <div key={n.id} className={`notice-card ${n.noticeType === 'EMERGENCY_UPDATE' ? 'emergency' : ''}`}>
              <span className="badge badge-notice">{n.noticeType?.replace(/_/g, ' ')}</span>
              <h3>{n.title}</h3>
              <p>{n.content}</p>
              <small>{new Date(n.createdAt).toLocaleString()}</small>
            </div>
          ))}
        </div>
      ) : (
        <div className="card empty-state">No notices posted.</div>
      )}
    </OwnerLayout>
  );
}
