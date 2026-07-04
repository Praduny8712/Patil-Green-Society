import { useEffect, useState } from 'react';
import OwnerLayout from '../../components/OwnerLayout';
import { apiFetch, getImageUrl } from '../../utils/api';

export default function OwnerEvents() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    apiFetch('/api/owner/events').then((res) => setEvents(res.data || [])).catch(() => {});
  }, []);

  return (
    <OwnerLayout title="Society Events">
      {events.length > 0 ? (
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
                <div className="event-meta">
                  <span>📅 {event.date}</span>
                  <span>🕐 {event.time}</span>
                  <span>📍 {event.location}</span>
                </div>
                <p>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card empty-state">No upcoming events.</div>
      )}
    </OwnerLayout>
  );
}
