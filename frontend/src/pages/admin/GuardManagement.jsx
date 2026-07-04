import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { apiFetch, uploadFile, getImageUrl } from '../../utils/api';

const emptyForm = { name: '', mobile: '', password: '', address: '', photo: '', monthlySalary: 15000 };

export default function GuardManagement() {
  const [guards, setGuards] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [credentials, setCredentials] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [salaryMonth, setSalaryMonth] = useState(new Date().toISOString().slice(0, 7));
  const [salaryBills, setSalaryBills] = useState([]);

  const loadGuards = () => apiFetch('/api/admin/guards').then((r) => setGuards(r.data || [])).catch((e) => setError(e.message));
  const loadSalary = () => apiFetch('/api/admin/guards/salary-bills').then((r) => setSalaryBills(r.data || [])).catch(() => {});

  useEffect(() => { loadGuards(); loadSalary(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!/^[0-9]{10}$/.test(form.mobile)) {
      setError('Mobile must be exactly 10 digits');
      return;
    }
    const payload = { ...form, monthlySalary: Number(form.monthlySalary) };
    try {
      if (editId) {
        await apiFetch(`/api/admin/guards/${editId}`, { method: 'PUT', body: JSON.stringify(payload) });
        setMessage('Guard updated');
      } else {
        const res = await apiFetch('/api/admin/guards', { method: 'POST', body: JSON.stringify(payload) });
        setCredentials({ loginId: res.data.loginId, password: res.data.plainPassword });
        setMessage('Guard created');
      }
      setShowModal(false);
      setForm(emptyForm);
      setEditId(null);
      loadGuards();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (g) => {
    setEditId(g.id);
    setForm({ name: g.name, mobile: g.mobile, password: '', address: g.address || '', photo: g.photo || '', monthlySalary: g.monthlySalary || 15000 });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete guard?')) return;
    await apiFetch(`/api/admin/guards/${id}`, { method: 'DELETE' });
    loadGuards();
  };

  const handleRegenerate = async (id) => {
    const res = await apiFetch(`/api/admin/guards/${id}/regenerate-password`, { method: 'POST' });
    setCredentials({ loginId: res.data.loginId, password: res.data.plainPassword });
  };

  const createSalaryBill = async (guard) => {
    try {
      await apiFetch('/api/admin/guards/salary-bills', {
        method: 'POST',
        body: JSON.stringify({ guardId: guard.id, amount: guard.monthlySalary, billMonth: salaryMonth }),
      });
      setMessage(`Salary bill for ${guard.name} - ${salaryMonth}`);
      loadSalary();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const markPaid = async (id) => {
    await apiFetch(`/api/admin/guards/salary-bills/${id}/paid`, { method: 'PATCH' });
    loadSalary();
  };

  const handlePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const path = await uploadFile(file, 'admin', 'guards');
    setForm({ ...form, photo: path });
  };

  return (
    <AdminLayout title="Guard Management">
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}
      {credentials && (
        <div className="credentials-box">
          <p><strong>Login ID:</strong> {credentials.loginId}</p>
          <p><strong>Password:</strong> {credentials.password}</p>
          <button className="btn btn-sm btn-secondary" onClick={() => setCredentials(null)}>Dismiss</button>
        </div>
      )}

      <div className="toolbar">
        <input type="month" value={salaryMonth} onChange={(e) => setSalaryMonth(e.target.value)} />
        <button className="btn btn-primary" onClick={() => { setEditId(null); setForm(emptyForm); setShowModal(true); }}>+ Add Guard</button>
      </div>

      <div className="card table-wrapper" style={{ marginBottom: 24 }}>
        <table>
          <thead>
            <tr><th>Photo</th><th>Name</th><th>Mobile</th><th>Login ID</th><th>Address</th><th>Salary</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {guards.map((g) => (
              <tr key={g.id}>
                <td>{g.photo ? <img src={getImageUrl(g.photo)} alt="" style={{ width: 40, height: 40, borderRadius: '50%' }} /> : '—'}</td>
                <td>{g.name}</td>
                <td>{g.mobile}</td>
                <td>{g.loginId}</td>
                <td>{g.address || '—'}</td>
                <td>₹{g.monthlySalary}</td>
                <td>
                  <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(g)}>Edit</button>{' '}
                  <button className="btn btn-sm btn-primary" onClick={() => createSalaryBill(g)}>Salary Bill</button>{' '}
                  <button className="btn btn-sm btn-secondary" onClick={() => handleRegenerate(g.id)}>Reset Pwd</button>{' '}
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(g.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Guard Salary Bills</h3>
      <div className="card table-wrapper">
        <table>
          <thead>
            <tr><th>Guard</th><th>Month</th><th>Amount</th><th>Due</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {salaryBills.map((b) => (
              <tr key={b.id}>
                <td>{b.guardName}</td>
                <td>{b.billMonth}</td>
                <td>₹{b.amount}</td>
                <td>{b.dueDate}</td>
                <td><span className={`badge ${b.paymentStatus === 'PAID' ? 'badge-paid' : 'badge-pending'}`}>{b.paymentStatus}</span></td>
                <td>{b.paymentStatus !== 'PAID' && <button className="btn btn-sm btn-primary" onClick={() => markPaid(b.id)}>Mark Paid</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editId ? 'Edit Guard' : 'Add Guard'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group"><label>Name *</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
                <div className="form-group"><label>Mobile * (10 digits)</label><input required maxLength={10} value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, '') })} /></div>
                <div className="form-group"><label>Monthly Salary</label><input type="number" value={form.monthlySalary} onChange={(e) => setForm({ ...form, monthlySalary: e.target.value })} /></div>
                <div className="form-group"><label>Password {editId ? '(blank = keep)' : '(auto if empty)'}</label><input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
                <div className="form-group full-width"><label>Address</label><textarea rows="2" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></div>
                <div className="form-group"><label>Photo</label><input type="file" accept="image/*" onChange={handlePhoto} />
                  {form.photo && <img src={getImageUrl(form.photo)} alt="" style={{ width: 50, height: 50, borderRadius: '50%', marginTop: 8 }} />}
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editId ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
