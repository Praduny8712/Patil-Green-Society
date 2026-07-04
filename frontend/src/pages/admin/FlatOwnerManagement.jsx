import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import Pagination from '../../components/Pagination';
import FlatOwnerMaintenanceModal from '../../components/FlatOwnerMaintenanceModal';
import { apiFetch, uploadFile, getImageUrl } from '../../utils/api';
import '../../css/print-bill.css';

const emptyForm = {
  flatNumber: '', ownerName: '', mobile: '', email: '', password: '',
  flatType: '2 BHK', address: '', numberOfPeople: 1, profilePhoto: '',
  monthlyMaintenanceAmount: 1500,
  familyMembers: [{ memberName: '', age: '', relation: '', mobile: '' }],
};

export default function FlatOwnerManagement() {
  const [owners, setOwners] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showView, setShowView] = useState(null);
  const [showMaintenance, setShowMaintenance] = useState(null);
  const [credentials, setCredentials] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const loadOwners = async (p = page, s = search) => {
    try {
      const res = await apiFetch(`/api/admin/flat-owners?page=${p}&size=10&search=${encodeURIComponent(s)}`);
      setOwners(res.data.content);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      setMessage(err.message);
    }
  };

  useEffect(() => { loadOwners(); }, [page]);

  const validate = () => {
    const errs = {};
    if (!form.flatNumber.trim()) errs.flatNumber = 'Required';
    if (!form.ownerName.trim()) errs.ownerName = 'Required';
    if (!/^[0-9]{10}$/.test(form.mobile)) errs.mobile = '10 digit mobile required';
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Invalid email';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...form,
      numberOfPeople: Number(form.numberOfPeople),
      monthlyMaintenanceAmount: Number(form.monthlyMaintenanceAmount),
      familyMembers: form.familyMembers.filter((m) => m.memberName).map((m) => ({
        ...m, age: m.age ? Number(m.age) : null,
      })),
    };

    try {
      if (editId) {
        await apiFetch(`/api/admin/flat-owners/${editId}`, { method: 'PUT', body: JSON.stringify(payload) });
        setMessage('Flat owner updated successfully');
      } else {
        const res = await apiFetch('/api/admin/flat-owners', { method: 'POST', body: JSON.stringify(payload) });
        setCredentials({ loginId: res.data.loginId, password: res.data.plainPassword });
        setMessage('Flat owner created successfully');
      }
      setShowModal(false);
      setForm(emptyForm);
      setEditId(null);
      loadOwners();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleEdit = (owner) => {
    setEditId(owner.id);
    setForm({
      flatNumber: owner.flatNumber,
      ownerName: owner.ownerName,
      mobile: owner.mobile,
      email: owner.email || '',
      password: '',
      flatType: owner.flatType || '2 BHK',
      address: owner.address || '',
      numberOfPeople: owner.numberOfPeople || 1,
      profilePhoto: owner.profilePhoto || '',
      monthlyMaintenanceAmount: owner.monthlyMaintenanceAmount || 1500,
      familyMembers: owner.familyMembers?.length
        ? owner.familyMembers
        : [{ memberName: '', age: '', relation: '', mobile: '' }],
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this flat owner?')) return;
    await apiFetch(`/api/admin/flat-owners/${id}`, { method: 'DELETE' });
    loadOwners();
  };

  const handleRegenerate = async (id) => {
    const res = await apiFetch(`/api/admin/flat-owners/${id}/regenerate-password`, { method: 'POST' });
    setCredentials({ loginId: res.data.loginId, password: res.data.plainPassword });
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const path = await uploadFile(file, 'admin', 'profiles');
    setForm({ ...form, profilePhoto: path });
  };

  const addFamilyMember = () => {
    setForm({ ...form, familyMembers: [...form.familyMembers, { memberName: '', age: '', relation: '', mobile: '' }] });
  };

  const updateMember = (index, field, value) => {
    const members = [...form.familyMembers];
    members[index] = { ...members[index], [field]: value };
    setForm({ ...form, familyMembers: members });
  };

  const removeMember = (index) => {
    setForm({ ...form, familyMembers: form.familyMembers.filter((_, i) => i !== index) });
  };

  return (
    <AdminLayout title="Flat Owner Management">
      {message && <div className="alert alert-success">{message}</div>}
      {credentials && (
        <div className="credentials-box">
          <p><strong>Login ID:</strong> {credentials.loginId}</p>
          <p><strong>Password:</strong> {credentials.password}</p>
          <button className="btn btn-sm btn-secondary" onClick={() => setCredentials(null)}>Dismiss</button>
        </div>
      )}

      <div className="toolbar">
        <div className="search-box">
          <input placeholder="Search by name, flat, mobile..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <button className="btn btn-primary" onClick={() => { setPage(0); loadOwners(0, search); }}>Search</button>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditId(null); setForm(emptyForm); setShowModal(true); }}>
          + Add Flat Owner
        </button>
      </div>

      <div className="card table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Flat No.</th>
              <th>Owner Name</th>
              <th>Mobile</th>
              <th>Login ID</th>
              <th>Flat Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {owners.map((o) => (
              <tr key={o.id}>
                <td>
                  <button className="flat-link" onClick={() => setShowMaintenance(o)} title="View maintenance records">
                    {o.flatNumber}
                  </button>
                </td>
                <td>{o.ownerName}</td>
                <td>{o.mobile}</td>
                <td>{o.loginId}</td>
                <td>{o.flatType}</td>
                <td>
                  <button className="btn btn-sm btn-secondary" onClick={() => setShowView(o)}>View</button>{' '}
                  <button className="btn btn-sm btn-primary" onClick={() => handleEdit(o)}>Edit</button>{' '}
                  <button className="btn btn-sm btn-secondary" onClick={() => handleRegenerate(o.id)}>Reset Pwd</button>{' '}
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(o.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 700 }}>
            <h2>{editId ? 'Edit Flat Owner' : 'Add Flat Owner'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label>Flat Number *</label>
                  <input value={form.flatNumber} onChange={(e) => setForm({ ...form, flatNumber: e.target.value })} />
                  {errors.flatNumber && <div className="form-error">{errors.flatNumber}</div>}
                </div>
                <div className="form-group">
                  <label>Owner Name *</label>
                  <input value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} />
                  {errors.ownerName && <div className="form-error">{errors.ownerName}</div>}
                </div>
                <div className="form-group">
                  <label>Mobile *</label>
                  <input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
                  {errors.mobile && <div className="form-error">{errors.mobile}</div>}
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  {errors.email && <div className="form-error">{errors.email}</div>}
                </div>
                <div className="form-group">
                  <label>Flat Type</label>
                  <select value={form.flatType} onChange={(e) => setForm({ ...form, flatType: e.target.value })}>
                    <option>1 BHK</option><option>2 BHK</option><option>3 BHK</option><option>4 BHK</option><option>Penthouse</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Number of People</label>
                  <input type="number" min="1" value={form.numberOfPeople} onChange={(e) => setForm({ ...form, numberOfPeople: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Monthly Maintenance (₹)</label>
                  <input type="number" min="0" value={form.monthlyMaintenanceAmount}
                    onChange={(e) => setForm({ ...form, monthlyMaintenanceAmount: e.target.value })} />
                </div>
                <div className="form-group full-width">
                  <label>Address</label>
                  <textarea rows="2" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Password {editId ? '(leave blank to keep)' : '(auto-generated if empty)'}</label>
                  <input type="text" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Profile Photo</label>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} />
                  {form.profilePhoto && <img src={getImageUrl(form.profilePhoto)} alt="Profile" style={{ width: 60, height: 60, borderRadius: '50%', marginTop: 8 }} />}
                </div>
              </div>

              <h3 style={{ margin: '16px 0 8px' }}>Family Members</h3>
              {form.familyMembers.map((m, i) => (
                <div key={i} className="family-member-row">
                  <input placeholder="Name" value={m.memberName} onChange={(e) => updateMember(i, 'memberName', e.target.value)} />
                  <input placeholder="Age" type="number" value={m.age} onChange={(e) => updateMember(i, 'age', e.target.value)} />
                  <input placeholder="Relation" value={m.relation} onChange={(e) => updateMember(i, 'relation', e.target.value)} />
                  <input placeholder="Mobile" value={m.mobile} onChange={(e) => updateMember(i, 'mobile', e.target.value)} />
                  <button type="button" className="btn btn-sm btn-danger" onClick={() => removeMember(i)}>×</button>
                </div>
              ))}
              <button type="button" className="btn btn-sm btn-secondary" onClick={addFamilyMember}>+ Add Member</button>

              <div className="modal-actions">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editId ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showView && (
        <div className="modal-overlay" onClick={() => setShowView(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Flat Owner Details</h2>
            {showView.profilePhoto && <img src={getImageUrl(showView.profilePhoto)} alt="" style={{ width: 80, height: 80, borderRadius: '50%', marginBottom: 16 }} />}
            <p><strong>Flat:</strong> {showView.flatNumber}</p>
            <p><strong>Name:</strong> {showView.ownerName}</p>
            <p><strong>Mobile:</strong> {showView.mobile}</p>
            <p><strong>Email:</strong> {showView.email || 'N/A'}</p>
            <p><strong>Login ID:</strong> {showView.loginId}</p>
            <p><strong>Flat Type:</strong> {showView.flatType}</p>
            <p><strong>Address:</strong> {showView.address}</p>
            <p><strong>People:</strong> {showView.numberOfPeople}</p>
            <p><strong>Monthly Maintenance:</strong> ₹{showView.monthlyMaintenanceAmount || 'N/A'}</p>
            <h4>Family Members</h4>
            {showView.familyMembers?.map((m) => (
              <p key={m.id}>{m.memberName} - {m.relation} (Age: {m.age}) - {m.mobile}</p>
            ))}
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setShowView(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {showMaintenance && (
        <FlatOwnerMaintenanceModal owner={showMaintenance} onClose={() => setShowMaintenance(null)} />
      )}
    </AdminLayout>
  );
}
