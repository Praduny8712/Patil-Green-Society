import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch, getImageUrl } from '../utils/api';
import '../css/homepage.css';

export default function HomePage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/api/public/homepage')
      .then((res) => setData(res.data))
      .catch(() => setData({
        societyName: 'Patil Green Society Pune Baner',
        location: 'Pune, Baner',
        upcomingEvents: [],
        notices: [],
        latestMeetings: [],
        contact: {
          phone: '+91 98765 43210',
          email: 'info@patilgreen.com',
          address: 'Patil Green Society, Baner Road, Pune - 411045'
        }
      }))
      .finally(() => setLoading(false));
  }, []);

  const getNoticeClass = (type) => {
    if (type === 'EMERGENCY_UPDATE') return 'emergency';
    if (type === 'IMPORTANT_INFORMATION') return 'important';
    return '';
  };

  const formatNoticeType = (type) => {
    return type?.replace(/_/g, ' ') || 'NOTICE';
  };

  if (loading) {
    return <div className="empty-state" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>;
  }

  return (
    <div className="homepage">
      <header className="home-header">
        <div className="container">
          <div className="logo">Patil <span>Green</span> Society</div>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#events">Events</a>
            <a href="#notices">Notices</a>
            <a href="#meetings">Meetings</a>
            <a href="#contact">Contact</a>
            <Link to="/owner/login" className="btn btn-sm btn-primary">Owner Login</Link>
            <Link to="/guard/login" className="btn btn-sm btn-secondary">Guard</Link>
            <Link to="/admin/login" className="btn btn-sm btn-secondary">Admin</Link>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>{data.societyName}</h1>
            <p>Welcome to our vibrant community in {data.location}. Experience modern living with excellent amenities, active community events, and seamless society management.</p>
            <div className="hero-buttons">
              <a href="#about" className="btn btn-primary">Explore Society</a>
              <Link to="/owner/login" className="btn btn-outline">Resident Portal</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About Our Society</h2>
          <p className="section-subtitle">A premium residential community in the heart of Baner, Pune</p>
          <div className="about-grid">
            <div className="about-card">
              <div className="icon">🏡</div>
              <h3>Modern Living</h3>
              <p>Spacious flats with contemporary design, green surroundings, and 24/7 security for your family's comfort.</p>
            </div>
            <div className="about-card">
              <div className="icon">🌳</div>
              <h3>Green Environment</h3>
              <p>Lush gardens, walking tracks, and eco-friendly initiatives make Patil Green a sustainable community.</p>
            </div>
            <div className="about-card">
              <div className="icon">🤝</div>
              <h3>Active Community</h3>
              <p>Regular events, meetings, and celebrations bring residents together for a harmonious living experience.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="events" className="section bg-light">
        <div className="container">
          <h2 className="section-title">Upcoming Events</h2>
          <p className="section-subtitle">Don't miss out on our society celebrations and gatherings</p>
          {data.upcomingEvents?.length > 0 ? (
            <div className="events-grid">
              {data.upcomingEvents.map((event) => (
                <div key={event.id} className="event-card">
                  {event.eventImage ? (
                    <img src={getImageUrl(event.eventImage)} alt={event.eventName} />
                  ) : (
                    <div style={{ height: 180, background: 'linear-gradient(135deg, #1b7a4e, #2ecc71)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48 }}>🎉</div>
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
            <div className="empty-state">No upcoming events at the moment. Check back soon!</div>
          )}
        </div>
      </section>

      <section id="notices" className="section">
        <div className="container">
          <h2 className="section-title">Notice Board</h2>
          <p className="section-subtitle">Important updates and announcements for residents</p>
          {data.notices?.length > 0 ? (
            <div className="notices-grid">
              {data.notices.map((notice) => (
                <div key={notice.id} className={`notice-card ${getNoticeClass(notice.noticeType)}`}>
                  <span className={`badge badge-${notice.noticeType === 'EMERGENCY_UPDATE' ? 'emergency' : notice.noticeType === 'IMPORTANT_INFORMATION' ? 'important' : 'notice'}`}>
                    {formatNoticeType(notice.noticeType)}
                  </span>
                  <h3>{notice.title}</h3>
                  <p>{notice.content}</p>
                  <small style={{ color: 'var(--text-muted)' }}>{new Date(notice.createdAt).toLocaleDateString()}</small>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">No notices posted yet.</div>
          )}
        </div>
      </section>

      <section id="meetings" className="section bg-light">
        <div className="container">
          <h2 className="section-title">Latest Meetings</h2>
          <p className="section-subtitle">Society committee meetings and discussions</p>
          {data.latestMeetings?.length > 0 ? (
            <div className="meetings-grid">
              {data.latestMeetings.map((meeting) => (
                <div key={meeting.id} className="meeting-card">
                  <h3>{meeting.title}</h3>
                  <div className="meeting-meta">
                    <span>📅 {meeting.date}</span>
                    <span>🕐 {meeting.time}</span>
                    <span>📍 {meeting.location}</span>
                  </div>
                  <p><strong>Agenda:</strong> {meeting.agenda}</p>
                  <p>{meeting.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">No meetings scheduled.</div>
          )}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="container">
          <h2 className="section-title" style={{ color: 'white' }}>Contact Information</h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.8)' }}>Get in touch with the society management</p>
          <div className="contact-grid">
            <div className="contact-item">
              <div className="icon">📞</div>
              <h3>Phone</h3>
              <p>{data.contact?.phone}</p>
            </div>
            <div className="contact-item">
              <div className="icon">✉️</div>
              <h3>Email</h3>
              <p>{data.contact?.email}</p>
            </div>
            <div className="contact-item">
              <div className="icon">📍</div>
              <h3>Address</h3>
              <p>{data.contact?.address}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <p>&copy; 2026 Patil Green Society Pune Baner. All rights reserved.</p>
      </footer>
    </div>
  );
}
