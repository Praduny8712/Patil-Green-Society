import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import Pagination from '../../components/Pagination';
import { apiFetch } from '../../utils/api';

export default function ComplaintManagement() {
  const [complaints, setComplaints] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [selected, setSelected] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [message, setMessage] = useState('');

  const loadComplaints = async () => {
    const res = await apiFetch(`/api/admin/complaints?page=${page}&size=10`);
    setComplaints(res.data.content);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => { loadComplaints(); }, [page]);

  const updateStatus = async (id, status) => {
    try {
      await apiFetch(`/api/admin/complaints/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status, adminRemarks: remarks }),
      });
      setMessage(`Complaint ${status.toLowerCase()}`);
      setSelected(null);
      setRemarks('');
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
    <AdminLayout title="Complaint Management">
      {message && <div className="alert alert-success">{message}</div>}

      <div className="card table-wrapper">
        <table>
          <thead>
            <tr><th>Flat</th><th>Owner</th><th>Title</th><th>Status</th><th>Date</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {complaints.map((c) => (
              <tr key={c.id}>
                <td>{c.flatNumber}</td>
                <td>{c.ownerName}</td>
                <td>{c.title}</td>
                <td>{statusBadge(c.status)}</td>
                <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                <td>
                  <button className="btn btn-sm btn-secondary" onClick={() => { setSelected(c); setRemarks(c.adminRemarks || ''); }}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Complaint Details</h2>
            <p><strong>Flat:</strong> {selected.flatNumber} - {selected.ownerName}</p>
            <p><strong>Title:</strong> {selected.title}</p>
            <p><strong>Description:</strong> {selected.description}</p>
            <p><strong>Status:</strong> {statusBadge(selected.status)}</p>
            <div className="form-group">
              <label>Admin Remarks</label>
              <textarea rows="2" value={remarks} onChange={(e) => setRemarks(e.target.value)} />
            </div>
            <div className="modal-actions" style={{ flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={() => updateStatus(selected.id, 'ACCEPTED')}>Accept</button>
              <button className="btn btn-danger" onClick={() => updateStatus(selected.id, 'REJECTED')}>Reject</button>
              <button className="btn btn-secondary" onClick={() => updateStatus(selected.id, 'COMPLETED')}>Mark Completed</button>
              <button className="btn btn-secondary" onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
