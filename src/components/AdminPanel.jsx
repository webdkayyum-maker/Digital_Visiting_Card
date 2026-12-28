import { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Check,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Share2,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import {
  DEFAULT_ADMIN_CREDS,
  suggestNextEmployeeId,
} from '../data/store';
import {
  copyToClipboard,
  generatePassword,
  generateToken,
  getCardUrl,
  getInitials,
  resizeImageFile,
} from '../utils/cardUtils';

function emptyEmployeeForm(employees, company) {
  const id = suggestNextEmployeeId(employees);
  return {
    id,
    loginId: id,
    password: generatePassword(8),
    qrToken: generateToken(id),
    name: '',
    role: '',
    companyName: company.companyName || 'Almas Perfume',
    logo: company.logo || '/logo.png',
    phone: '',
    whatsapp: '',
    email: '',
    website: company.website || '',
    address: company.address || '',
    photo: '',
    bio: '',
    socials: {
      instagram: company.socials?.instagram || '',
      facebook: company.socials?.facebook || '',
      linkedin: '',
      youtube: '',
      twitter: '',
    },
    active: true,
  };
}

export default function AdminPanel({
  employees,
  company,
  isAuthenticated,
  adminCreds,
  onAdminLogin,
  onAdminLogout,
  onSaveEmployee,
  onDeleteEmployee,
  onToggleActive,
  onSaveCompany,
  onNavigate,
}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState('employees');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingOrigId, setEditingOrigId] = useState(null);
  const [form, setForm] = useState(() => emptyEmployeeForm(employees, company));
  const [showFormPw, setShowFormPw] = useState(true);
  const [revealedIds, setRevealedIds] = useState({});
  const [toast, setToast] = useState('');
  const [companyForm, setCompanyForm] = useState(company);
  const [photoBusy, setPhotoBusy] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2400);
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const valid = adminCreds || DEFAULT_ADMIN_CREDS;
    if (username.trim() === valid.username && password === valid.password) {
      onAdminLogin();
      setPassword('');
    } else {
      setAuthError('Invalid admin username or password.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-10 text-stone-900">
        <div className="marble-bg pointer-events-none fixed inset-0 -z-10" />

        <div className="glass-card relative w-full max-w-md rounded-3xl p-7">
          <button
            onClick={() => onNavigate('/')}
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 transition hover:text-amber-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Almas Perfume Card
          </button>

          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-500/15 text-amber-800">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-bold text-stone-900">Admin Panel</h1>
            <p className="mt-1 text-sm text-stone-600">
              Manage Almas Perfume employees & digital visiting cards
            </p>
          </div>

          <form onSubmit={handleAdminSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                Admin Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="glass-input w-full rounded-2xl px-4 py-3 text-sm placeholder-stone-400 outline-none transition"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-800/60" />
                <input
                  type={showLoginPw ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="glass-input w-full rounded-2xl py-3 pl-10 pr-11 text-sm placeholder-stone-400 outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-800"
                >
                  {showLoginPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <div className="rounded-xl border border-red-300 bg-red-50/80 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {authError}
              </div>
            )}

            <button
              type="submit"
              className="gold-btn w-full rounded-full py-3.5 text-sm font-bold transition"
            >
              Sign In as Admin
            </button>
          </form>

          <p className="mt-5 rounded-xl border border-amber-300/40 bg-white/50 px-3.5 py-2.5 text-center text-[11px] text-stone-600">
            Default login: <span className="font-mono font-semibold text-amber-800">admin</span> /{' '}
            <span className="font-mono font-semibold text-amber-800">almas@2026</span>
          </p>
        </div>
      </div>
    );
  }

  const openAddModal = () => {
    setEditingOrigId(null);
    setForm(emptyEmployeeForm(employees, company));
    setShowFormPw(true);
    setModalOpen(true);
  };

  const openEditModal = (emp) => {
    setEditingOrigId(emp.id);
    setForm({
      ...emp,
      socials: {
        instagram: emp.socials?.instagram || '',
        facebook: emp.socials?.facebook || '',
        linkedin: emp.socials?.linkedin || '',
        youtube: emp.socials?.youtube || '',
        twitter: emp.socials?.twitter || '',
      },
    });
    setShowFormPw(false);
    setModalOpen(true);
  };

  const handlePhotoUpload = async (e, target) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoBusy(true);
    try {
      const dataUrl = await resizeImageFile(file, 640, 0.82);
      if (target === 'employee') {
        setForm((prev) => ({ ...prev, photo: dataUrl }));
      } else {
        setCompanyForm((prev) => ({ ...prev, logo: dataUrl }));
      }
      showToast('Image uploaded');
    } catch (err) {
      showToast(err.message || 'Image upload failed');
    } finally {
      setPhotoBusy(false);
      e.target.value = '';
    }
  };

  const handleSaveEmployee = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.id.trim()) {
      showToast('Name and Employee ID are required');
      return;
    }
    const payload = {
      ...form,
      id: form.id.trim().toUpperCase(),
      loginId: (form.loginId || form.id).trim(),
      qrToken: form.qrToken || generateToken(form.id),
      companyName: form.companyName.trim() || 'Almas Perfume',
      createdAt: form.createdAt || new Date().toISOString(),
    };
    const res = onSaveEmployee(payload, editingOrigId);
    if (res && !res.ok) {
      showToast(res.error || 'Could not save employee');
      return;
    }
    setModalOpen(false);
    showToast(editingOrigId ? 'Employee updated' : 'Employee added');
  };

  const handleDelete = (emp) => {
    if (window.confirm(`Delete ${emp.name} (${emp.id})? This cannot be undone.`)) {
      onDeleteEmployee(emp.id);
      showToast(`Deleted ${emp.name}`);
    }
  };

  const handleCopyCredentials = async (emp) => {
    const cardUrl = getCardUrl(emp.qrToken);
    const text = `Almas Perfume — Digital Visiting Card\nName: ${emp.name}\nEmployee Login ID: ${emp.loginId || emp.id}\nPassword: ${emp.password}\nYour Card Link: ${cardUrl}\nEmployee Login: ${window.location.origin}${window.location.pathname}#/employee`;
    const ok = await copyToClipboard(text);
    if (ok) showToast(`Copied login & link for ${emp.name}`);
  };

  const handleCopyLink = async (emp) => {
    const ok = await copyToClipboard(getCardUrl(emp.qrToken));
    if (ok) showToast(`Copied card link for ${emp.name}`);
  };

  const handleSaveCompany = (e) => {
    e.preventDefault();
    const res = onSaveCompany(companyForm);
    if (res && !res.ok) {
      showToast(res.error || 'Could not save company card');
      return;
    }
    showToast('Default Almas Perfume card updated!');
  };

  const filtered = employees.filter((emp) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      emp.name?.toLowerCase().includes(q) ||
      emp.id?.toLowerCase().includes(q) ||
      emp.role?.toLowerCase().includes(q) ||
      emp.email?.toLowerCase().includes(q) ||
      emp.phone?.toLowerCase().includes(q)
    );
  });

  const activeCount = employees.filter((e) => e.active !== false).length;

  return (
    <div className="relative min-h-screen text-stone-900">
      <div className="marble-bg pointer-events-none fixed inset-0 -z-10" />

      {/* Toast Notification */}
      {toast && (
        <div className="glass-modal fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full px-5 py-2.5 text-xs font-bold text-amber-900">
          {toast}
        </div>
      )}

      {/* Top Header */}
      <header className="glass-card sticky top-0 z-30 rounded-none border-x-0 border-t-0">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5">
          <div className="flex items-center gap-3">
            <img
              src={company.logo || '/logo.png'}
              alt="Almas Perfume"
              className="logo-on-light h-9 w-auto object-contain"
            />
            <div>
              <h1 className="text-base font-bold leading-tight text-stone-900">
                Almas Perfume Admin
              </h1>
              <p className="text-[11px] text-stone-600">
                Digital Visiting Card Management
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('/')}
              className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-stone-800 transition hover:text-amber-900"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Default Card
            </button>
            <button
              onClick={onAdminLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-300/70 bg-red-50/80 px-3.5 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Stats Row */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="glass-card rounded-2xl p-4">
            <div className="text-xs font-medium text-stone-600">Total Employees</div>
            <div className="mt-1 text-2xl font-extrabold text-stone-900">
              {employees.length}
            </div>
          </div>
          <div className="glass-card rounded-2xl p-4">
            <div className="text-xs font-medium text-stone-600">Active Digital Cards</div>
            <div className="mt-1 text-2xl font-extrabold text-emerald-700">
              {activeCount}
            </div>
          </div>
          <div className="glass-card col-span-2 rounded-2xl p-4 sm:col-span-1">
            <div className="text-xs font-medium text-amber-800">Default Brand Card</div>
            <div className="mt-1 truncate text-lg font-bold text-amber-900">
              {company.companyName}
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="glass-card inline-flex rounded-full p-1">
            <button
              onClick={() => setTab('employees')}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                tab === 'employees'
                  ? 'gold-btn'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              Employees ({employees.length})
            </button>
            <button
              onClick={() => {
                setCompanyForm(company);
                setTab('company');
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                tab === 'company'
                  ? 'gold-btn'
                  : 'text-stone-700 hover:text-stone-900'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              Default Company Card
            </button>
          </div>

          {tab === 'employees' && (
            <button
              onClick={openAddModal}
              className="gold-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition"
            >
              <Plus className="h-4 w-4" />
              Add Employee
            </button>
          )}
        </div>

        {/* Employees Tab */}
        {tab === 'employees' ? (
          <div className="space-y-4">
            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-800/60" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, ID, role, phone or email..."
                className="glass-input w-full rounded-2xl py-2.5 pl-10 pr-4 text-sm placeholder-stone-500 outline-none transition"
              />
            </div>

            {filtered.length === 0 ? (
              <div className="glass-card rounded-3xl p-12 text-center">
                <Users className="mx-auto mb-3 h-8 w-8 text-amber-800/50" />
                <p className="text-sm font-semibold text-stone-700">
                  No employees found
                </p>
                <button
                  onClick={openAddModal}
                  className="gold-btn mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Your First Employee
                </button>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((emp) => {
                  const isRevealed = Boolean(revealedIds[emp.id]);
                  const isActive = emp.active !== false;
                  return (
                    <div
                      key={emp.id}
                      className="glass-card flex flex-col rounded-3xl p-5 transition hover:bg-white/75"
                    >
                      <div className="flex items-start gap-3.5">
                        {emp.photo ? (
                          <img
                            src={emp.photo}
                            alt={emp.name}
                            className="h-14 w-14 shrink-0 rounded-2xl object-cover object-top ring-2 ring-amber-400/45 shadow-sm"
                          />
                        ) : (
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-base font-extrabold text-amber-900">
                            {getInitials(emp.name)}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-bold text-amber-800">
                              {emp.id}
                            </span>
                            <button
                              onClick={() => onToggleActive(emp.id)}
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition ${
                                isActive
                                  ? 'bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25'
                                  : 'bg-stone-300/70 text-stone-700 hover:bg-stone-300'
                              }`}
                            >
                              {isActive ? 'Active' : 'Inactive'}
                            </button>
                          </div>
                          <h3 className="mt-0.5 truncate text-base font-bold text-stone-900">
                            {emp.name}
                          </h3>
                          <p className="truncate text-xs text-stone-600">{emp.role}</p>
                        </div>
                      </div>

                      <div className="mt-4 space-y-1.5 rounded-2xl border border-amber-900/10 bg-white/50 p-3 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-stone-500">Login ID</span>
                          <span className="font-mono font-semibold text-stone-900">
                            {emp.loginId || emp.id}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-stone-500">Password</span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-medium text-stone-900">
                              {isRevealed ? emp.password : '••••••••'}
                            </span>
                            <button
                              onClick={() =>
                                setRevealedIds((prev) => ({
                                  ...prev,
                                  [emp.id]: !prev[emp.id],
                                }))
                              }
                              className="text-stone-500 hover:text-amber-800"
                              aria-label="Toggle password"
                            >
                              {isRevealed ? (
                                <EyeOff className="h-3.5 w-3.5" />
                              ) : (
                                <Eye className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-stone-700">
                        {emp.phone && (
                          <span className="rounded-lg bg-white/60 px-2 py-1">
                            {emp.phone}
                          </span>
                        )}
                        {emp.email && (
                          <span className="max-w-full truncate rounded-lg bg-white/60 px-2 py-1">
                            {emp.email}
                          </span>
                        )}
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-amber-900/10 pt-3.5">
                        <button
                          onClick={() => onNavigate(`/card/${emp.qrToken}`)}
                          className="glass-pill inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold text-stone-800 transition hover:bg-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          View Card
                        </button>
                        <button
                          onClick={() => handleCopyCredentials(emp)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/15 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-500/25"
                        >
                          <KeyRound className="h-3.5 w-3.5" />
                          Copy Login
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <button
                          onClick={() => handleCopyLink(emp)}
                          className="glass-pill inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold text-stone-700 transition hover:text-amber-900"
                        >
                          <Share2 className="h-3.5 w-3.5" />
                          Copy Link
                        </button>
                        <button
                          onClick={() => openEditModal(emp)}
                          className="glass-pill inline-flex items-center justify-center rounded-xl px-3 py-2 text-xs text-stone-700 transition hover:text-amber-900"
                          aria-label="Edit employee"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(emp)}
                          className="inline-flex items-center justify-center rounded-xl border border-red-300/60 bg-red-50/70 px-3 py-2 text-xs text-red-600 transition hover:bg-red-100"
                          aria-label="Delete employee"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* Company Default Card Editor */
          <form
            onSubmit={handleSaveCompany}
            className="glass-card mx-auto max-w-3xl space-y-5 rounded-3xl p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-900/10 pb-4">
              <div>
                <h2 className="text-lg font-bold text-stone-900">
                  Default Almas Perfume Card
                </h2>
                <p className="text-xs text-stone-600">
                  Shown on the home page when clients visit your main link
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-white"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Preview
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="glass-pill flex h-20 w-28 items-center justify-center rounded-2xl p-3">
                <img
                  src={companyForm.logo || '/logo.png'}
                  alt="Logo"
                  className="logo-on-light max-h-full max-w-full object-contain"
                />
              </div>
              <div className="space-y-2">
                <label className="glass-pill inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-amber-900 transition hover:bg-white">
                  <Upload className="h-3.5 w-3.5" />
                  {photoBusy ? 'Uploading...' : 'Upload Logo'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handlePhotoUpload(e, 'company')}
                  />
                </label>
                <p className="text-[11px] text-stone-500">
                  Transparent PNG logo looks best on the glossy marble theme
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Company Name"
                value={companyForm.companyName}
                onChange={(v) =>
                  setCompanyForm((p) => ({ ...p, companyName: v, name: v }))
                }
                required
              />
              <Field
                label="Subtitle / Specialty"
                value={companyForm.role}
                onChange={(v) => setCompanyForm((p) => ({ ...p, role: v }))}
              />
              <div className="sm:col-span-2">
                <Field
                  label="Tagline"
                  value={companyForm.tagline}
                  onChange={(v) => setCompanyForm((p) => ({ ...p, tagline: v }))}
                />
              </div>
              <Field
                label="Phone"
                value={companyForm.phone}
                onChange={(v) => setCompanyForm((p) => ({ ...p, phone: v }))}
              />
              <Field
                label="WhatsApp Number"
                value={companyForm.whatsapp}
                onChange={(v) => setCompanyForm((p) => ({ ...p, whatsapp: v }))}
              />
              <Field
                label="Email"
                type="email"
                value={companyForm.email}
                onChange={(v) => setCompanyForm((p) => ({ ...p, email: v }))}
              />
              <Field
                label="Website"
                value={companyForm.website}
                onChange={(v) => setCompanyForm((p) => ({ ...p, website: v }))}
              />
              <div className="sm:col-span-2">
                <Field
                  label="Address"
                  value={companyForm.address}
                  onChange={(v) => setCompanyForm((p) => ({ ...p, address: v }))}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                  About Almas Perfume
                </label>
                <textarea
                  rows={3}
                  value={companyForm.bio}
                  onChange={(e) =>
                    setCompanyForm((p) => ({ ...p, bio: e.target.value }))
                  }
                  className="glass-input w-full rounded-2xl px-4 py-3 text-sm outline-none transition"
                />
              </div>
            </div>

            <div className="border-t border-amber-900/10 pt-4">
              <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-amber-800">
                Social Media Links
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {['instagram', 'facebook', 'youtube', 'linkedin', 'twitter'].map(
                  (key) => (
                    <Field
                      key={key}
                      label={key === 'twitter' ? 'X (Twitter)' : key}
                      value={companyForm.socials?.[key] || ''}
                      placeholder={`https://${key}.com/...`}
                      onChange={(v) =>
                        setCompanyForm((p) => ({
                          ...p,
                          socials: { ...(p.socials || {}), [key]: v },
                        }))
                      }
                    />
                  )
                )}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="gold-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition"
              >
                <Check className="h-4 w-4" />
                Save Default Card
              </button>
            </div>
          </form>
        )}
      </main>

      {/* Add / Edit Employee Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2a2112]/35 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="glass-modal flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-amber-900/10 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-stone-900">
                  {editingOrigId ? 'Edit Employee' : 'Add New Employee'}
                </h2>
                <p className="text-xs text-stone-600">
                  Set profile details, login ID/password & social links
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-stone-700 hover:text-amber-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSaveEmployee}
              className="flex-1 space-y-5 overflow-y-auto px-6 py-5"
            >
              {/* Photo Upload */}
              <div className="flex flex-wrap items-center gap-4">
                {form.photo ? (
                  <img
                    src={form.photo}
                    alt="Preview"
                    className="h-20 w-20 rounded-2xl object-cover object-top ring-2 ring-amber-400/50 shadow-sm"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-500/15 text-xl font-bold text-amber-900">
                    {getInitials(form.name || 'AP')}
                  </div>
                )}
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <label className="glass-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold text-amber-900 transition hover:bg-white">
                      <Upload className="h-3.5 w-3.5" />
                      {photoBusy ? 'Processing...' : 'Upload Photo'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handlePhotoUpload(e, 'employee')}
                      />
                    </label>
                    {form.photo && (
                      <button
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, photo: '' }))}
                        className="rounded-full border border-red-300/70 bg-red-50/75 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={form.photo}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, photo: e.target.value }))
                    }
                    placeholder="Or paste photo URL..."
                    className="glass-input w-full rounded-xl px-3 py-2 text-xs placeholder-stone-400 outline-none"
                  />
                </div>
              </div>

              {/* Basic Details */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Field
                  label="Full Name *"
                  value={form.name}
                  required
                  placeholder="e.g. Salman Khan"
                  onChange={(v) => setForm((p) => ({ ...p, name: v }))}
                />
                <Field
                  label="Designation / Role *"
                  value={form.role}
                  required
                  placeholder="e.g. Sales Executive"
                  onChange={(v) => setForm((p) => ({ ...p, role: v }))}
                />
                <Field
                  label="Employee ID *"
                  value={form.id}
                  required
                  placeholder="e.g. ALM004"
                  onChange={(v) =>
                    setForm((p) => ({
                      ...p,
                      id: v.toUpperCase(),
                      loginId: editingOrigId ? p.loginId : v.toUpperCase(),
                    }))
                  }
                />
                <Field
                  label="Company Name"
                  value={form.companyName}
                  onChange={(v) => setForm((p) => ({ ...p, companyName: v }))}
                />
              </div>

              {/* Employee Login Credentials */}
              <div className="rounded-2xl border border-amber-400/35 bg-amber-50/55 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-900">
                    Employee Login Credentials
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const pw = generatePassword(8);
                      setForm((p) => ({ ...p, password: pw }));
                      setShowFormPw(true);
                    }}
                    className="glass-pill inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold text-amber-900 hover:bg-white"
                  >
                    <RefreshCw className="h-3 w-3" />
                    Generate Password
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field
                    label="Login ID *"
                    value={form.loginId}
                    required
                    onChange={(v) => setForm((p) => ({ ...p, loginId: v }))}
                  />
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                      Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showFormPw ? 'text' : 'password'}
                        required
                        value={form.password}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, password: e.target.value }))
                        }
                        className="glass-input w-full rounded-2xl py-2.5 pl-3.5 pr-10 font-mono text-sm outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowFormPw((v) => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-800"
                      >
                        {showFormPw ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="grid gap-3.5 sm:grid-cols-2">
                <Field
                  label="Phone Number *"
                  value={form.phone}
                  required
                  placeholder="+91 98XXXXXXXX"
                  onChange={(v) => setForm((p) => ({ ...p, phone: v }))}
                />
                <Field
                  label="WhatsApp Number"
                  value={form.whatsapp}
                  placeholder="+91 98XXXXXXXX"
                  onChange={(v) => setForm((p) => ({ ...p, whatsapp: v }))}
                />
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  placeholder="name@almasperfume.com"
                  onChange={(v) => setForm((p) => ({ ...p, email: v }))}
                />
                <Field
                  label="Website"
                  value={form.website}
                  placeholder="https://almasperfume.com"
                  onChange={(v) => setForm((p) => ({ ...p, website: v }))}
                />
                <div className="sm:col-span-2">
                  <Field
                    label="Address"
                    value={form.address}
                    onChange={(v) => setForm((p) => ({ ...p, address: v }))}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                    About Me / Bio
                  </label>
                  <textarea
                    rows={2}
                    value={form.bio}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, bio: e.target.value }))
                    }
                    placeholder="Short intro clients will see on the digital card..."
                    className="glass-input w-full rounded-2xl px-3.5 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Social Links */}
              <div>
                <div className="mb-2.5 text-xs font-bold uppercase tracking-widest text-stone-600">
                  Social Media Accounts
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {['instagram', 'facebook', 'linkedin', 'youtube', 'twitter'].map(
                    (key) => (
                      <Field
                        key={key}
                        label={key === 'twitter' ? 'X (Twitter)' : key}
                        value={form.socials?.[key] || ''}
                        placeholder={`https://${key}.com/...`}
                        onChange={(v) =>
                          setForm((p) => ({
                            ...p,
                            socials: { ...(p.socials || {}), [key]: v },
                          }))
                        }
                      />
                    )
                  )}
                </div>
              </div>

              <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-stone-800">
                <input
                  type="checkbox"
                  checked={form.active !== false}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, active: e.target.checked }))
                  }
                  className="h-4 w-4 accent-amber-600"
                />
                Card is active and visible to clients
              </label>

              <div className="flex items-center justify-end gap-2.5 border-t border-amber-900/10 pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="glass-pill rounded-full px-5 py-2.5 text-xs font-bold text-stone-700 hover:bg-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="gold-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold transition"
                >
                  <Check className="h-4 w-4" />
                  {editingOrigId ? 'Update Employee' : 'Create Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder = '',
  type = 'text',
  required = false,
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
        {label}
      </label>
      <input
        type={type}
        required={required}
        value={value || ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="glass-input w-full rounded-2xl px-3.5 py-2.5 text-sm placeholder-stone-400 outline-none transition"
      />
    </div>
  );
}
