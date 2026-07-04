import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import Pagination from '../../components/Pagination';
import { apiFetch } from '../../utils/api';

const emptyForm = { flatNumber: '', ownerName: '', amount: '', dueDate: '', paymentStatus: 'PENDING', flatOwnerId: null };

export default function MaintenanceManagement() {
  const [bills, setBills] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  const loadBills = async (p = page, s = search) => {
    const res = await apiFetch(`/api/admin/bills?page=${p}&size=10&search=${encodeURIComponent(s)}`);
    setBills(res.data.content);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => { loadBills(); }, [page]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, amount: Number(form.amount) };
    try {
      if (editId) {
        await apiFetch(`/api/admin/bills/${editId}`, { method: 'PUT', body: JSON.stringify(payload) });
      } else {
        await apiFetch('/api/admin/bills', { method: 'POST', body: JSON.stringify(payload) });
      }
      setShowModal(false);
      setForm(emptyForm);
      setEditId(null);
      setMessage('Bill saved successfully');
      loadBills();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleEdit = (bill) => {
    setEditId(bill.id);
    setForm({
      flatNumber: bill.flatNumber,
      ownerName: bill.ownerName,
      amount: bill.amount,
      dueDate: bill.dueDate,
      paymentStatus: bill.paymentStatus,
      flatOwnerId: bill.flatOwnerId,
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this bill?')) return;
    await apiFetch(`/api/admin/bills/${id}`, { method: 'DELETE' });
    loadBills();
  };

  const statusBadge = (status) => {
    const cls = status === 'PAID' ? 'badge-paid' : status === 'OVERDUE' ? 'badge-overdue' : 'badge-pending';
    return <span className={`badge ${cls}`}>{status}</span>;
  };

  return (
    <AdminLayout title="Maintenance Bill Management">
      {message && <div className="alert alert-success">{message}</div>}
      <div className="toolbar">
        <div className="search-box">
          <input placeholder="Search bills..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <button className="btn btn-primary" onClick={() => { setPage(0); loadBills(0, search); }}>Search</button>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditId(null); setForm(emptyForm); setShowModal(true); }}>+ Create Bill</button>
      </div>

      <div className="card table-wrapper">
        <table>
          <thead>
              <tr><th>Flat No.</th><th>Owner</th><th>Month</th><th>Amount</th><th>Due Date</th><th>Status</th><th>Payment Method</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {bills.map((b) => (
              <tr key={b.id}>
                <td>{b.flatNumber}</td>
                <td>{b.ownerName}</td>
                <td>{b.billMonth || '-'}</td>
                <td>₹{b.amount}</td>
                <td>{b.dueDate}</td>
                <td>{statusBadge(b.paymentStatus)}</td>
                <td>{b.paymentMethod ? b.paymentMethod.replace(/_/g, ' ') : '-'}</td>
                <td>
                  <button className="btn btn-sm btn-primary" onClick={() => handleEdit(b)}>Edit</button>{' '}
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(b.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editId ? 'Edit Bill' : 'Create Maintenance Bill'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Flat Number *</label>
                <input required value={form.flatNumber} onChange={(e) => setForm({ ...form, flatNumber: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Owner Name *</label>
                <input required value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Amount (₹) *</label>
                <input required type="number" min="0" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Due Date *</label>
                <input required type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Payment Status</label>
                <select value={form.paymentStatus} onChange={(e) => setForm({ ...form, paymentStatus: e.target.value })}>
                  <option value="PENDING">Pending</option>
                  <option value="PAID">Paid</option>
                  <option value="OVERDUE">Overdue</option>
                </select>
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
