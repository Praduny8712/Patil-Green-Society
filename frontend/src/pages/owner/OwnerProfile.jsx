import { useEffect, useState } from 'react';
import OwnerLayout from '../../components/OwnerLayout';
import { apiFetch, getImageUrl } from '../../utils/api';

export default function OwnerProfile() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    apiFetch('/api/owner/profile').then((res) => setProfile(res.data)).catch(() => {});
  }, []);

  if (!profile) return <OwnerLayout title="Profile"><div>Loading...</div></OwnerLayout>;

  return (
    <OwnerLayout title="My Profile">
      <div className="card">
        <div style={{ display: 'flex', gap: 24, alignItems: 'center', marginBottom: 24, flexWrap: 'wrap' }}>
          {profile.profilePhoto ? (
            <img src={getImageUrl(profile.profilePhoto)} alt="Profile" style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>👤</div>
          )}
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary-dark)' }}>{profile.ownerName}</h2>
            <p style={{ color: 'var(--text-muted)' }}>Login ID: {profile.loginId}</p>
          </div>
        </div>

        <div className="form-grid">
          <div><strong>Flat Number:</strong> {profile.flatNumber}</div>
          <div><strong>Flat Type:</strong> {profile.flatType}</div>
          <div><strong>Mobile:</strong> {profile.mobile}</div>
          <div><strong>Email:</strong> {profile.email || 'N/A'}</div>
          <div className="full-width"><strong>Address:</strong> {profile.address || 'N/A'}</div>
          <div><strong>People Living:</strong> {profile.numberOfPeople}</div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h3 style={{ marginBottom: 16, fontFamily: 'var(--font-heading)' }}>Family Members</h3>
        {profile.familyMembers?.length > 0 ? (
          <table>
            <thead>
              <tr><th>Name</th><th>Age</th><th>Relation</th><th>Mobile</th></tr>
            </thead>
            <tbody>
              {profile.familyMembers.map((m) => (
                <tr key={m.id}>
                  <td>{m.memberName}</td>
                  <td>{m.age}</td>
                  <td>{m.relation}</td>
                  <td>{m.mobile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>No family members added.</p>
        )}
      </div>
    </OwnerLayout>
  );
}
