import { useEffect, useState } from 'react';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import VisitingCard from './components/VisitingCard';
import EmployeePortal from './components/EmployeePortal';
import AdminPanel from './components/AdminPanel';
import {
  getEmployeeSessionId,
  isAdminLoggedIn,
  loadAdminCreds,
  loadCompany,
  loadEmployees,
  saveCompany,
  saveEmployees,
  setAdminLoggedIn,
  setEmployeeSessionId,
} from './data/store';

function getHashPath() {
  if (typeof window === 'undefined') return '/';
  const raw = window.location.hash.replace(/^#/, '');
  return raw ? (raw.startsWith('/') ? raw : `/${raw}`) : '/';
}

export default function App() {
  const [route, setRoute] = useState(getHashPath);
  const [employees, setEmployees] = useState(() => loadEmployees());
  const [company, setCompany] = useState(() => loadCompany());
  const [adminCreds] = useState(() => loadAdminCreds());
  const [adminAuth, setAdminAuth] = useState(() => isAdminLoggedIn());
  const [empSessionId, setEmpSessionId] = useState(() => getEmployeeSessionId());

  useEffect(() => {
    const onHashChange = () => setRoute(getHashPath());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (path) => {
    const target = path.startsWith('/') ? path : `/${path}`;
    window.location.hash = `#${target}`;
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveEmployee = (payload, editingOrigId) => {
    let next;
    if (editingOrigId) {
      const duplicate = employees.some(
        (e) => e.id !== editingOrigId && e.id === payload.id
      );
      if (duplicate) {
        return { ok: false, error: `Employee ID ${payload.id} already exists.` };
      }
      next = employees.map((e) => (e.id === editingOrigId ? payload : e));
    } else {
      const duplicate = employees.some((e) => e.id === payload.id);
      if (duplicate) {
        return { ok: false, error: `Employee ID ${payload.id} already exists.` };
      }
      next = [payload, ...employees];
    }

    const res = saveEmployees(next);
    if (!res.ok) return res;
    setEmployees(next);
    return { ok: true };
  };

  const handleDeleteEmployee = (empId) => {
    const next = employees.filter((e) => e.id !== empId);
    saveEmployees(next);
    setEmployees(next);
    if (empSessionId === empId) {
      setEmployeeSessionId(null);
      setEmpSessionId(null);
    }
  };

  const handleToggleActive = (empId) => {
    const next = employees.map((e) =>
      e.id === empId ? { ...e, active: e.active === false } : e
    );
    saveEmployees(next);
    setEmployees(next);
  };

  const handleSaveCompany = (nextCompany) => {
    const normalized = { ...nextCompany, isCompany: true };
    const res = saveCompany(normalized);
    if (!res.ok) return res;
    setCompany(normalized);
    return { ok: true };
  };

  const handleAdminLogin = () => {
    setAdminLoggedIn(true);
    setAdminAuth(true);
  };

  const handleAdminLogout = () => {
    setAdminLoggedIn(false);
    setAdminAuth(false);
  };

  const handleEmpLogin = (empId) => {
    setEmployeeSessionId(empId);
    setEmpSessionId(empId);
  };

  const handleEmpLogout = () => {
    setEmployeeSessionId(null);
    setEmpSessionId(null);
  };

  // Route: Admin Panel
  if (route === '/admin') {
    return (
      <AdminPanel
        employees={employees}
        company={company}
        isAuthenticated={adminAuth}
        adminCreds={adminCreds}
        onAdminLogin={handleAdminLogin}
        onAdminLogout={handleAdminLogout}
        onSaveEmployee={handleSaveEmployee}
        onDeleteEmployee={handleDeleteEmployee}
        onToggleActive={handleToggleActive}
        onSaveCompany={handleSaveCompany}
        onNavigate={navigate}
      />
    );
  }

  // Route: Employee Portal
  if (route === '/employee') {
    const currentEmployee =
      employees.find((e) => e.id === empSessionId && e.active !== false) || null;
    return (
      <EmployeePortal
        employees={employees}
        currentEmployee={currentEmployee}
        onLogin={handleEmpLogin}
        onLogout={handleEmpLogout}
        onNavigate={navigate}
      />
    );
  }

  // Route: Employee Digital Visiting Card (/card/:slug)
  if (route.startsWith('/card/')) {
    const slug = decodeURIComponent(route.slice('/card/'.length)).split('?')[0];
    const emp = employees.find(
      (e) =>
        e.qrToken?.toLowerCase() === slug.toLowerCase() ||
        e.id?.toLowerCase() === slug.toLowerCase()
    );

    if (!emp || emp.active === false) {
      return (
        <div className="relative flex min-h-screen flex-col items-center justify-center px-4 text-center text-stone-900">
          <div className="marble-bg pointer-events-none fixed inset-0 -z-10" />
          <div className="glass-card w-full max-w-sm rounded-3xl p-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-800">
              <ShieldAlert className="h-7 w-7" />
            </div>
            <h1 className="text-xl font-bold text-stone-900">
              {emp ? 'Card Currently Inactive' : 'Digital Card Not Found'}
            </h1>
            <p className="mt-2 text-sm text-stone-600">
              {emp
                ? 'This employee visiting card has been temporarily disabled by the administrator.'
                : 'The link you opened may be incorrect or the employee profile was removed.'}
            </p>
            <button
              onClick={() => navigate('/')}
              className="gold-btn mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition"
            >
              <ArrowLeft className="h-4 w-4" />
              Go to Almas Perfume Card
            </button>
          </div>
        </div>
      );
    }

    return (
      <VisitingCard
        profile={{
          ...emp,
          isCompany: false,
          companyName: emp.companyName || company.companyName || 'Almas Perfume',
          logo: emp.logo || company.logo || '/logo.png',
        }}
        onNavigate={navigate}
      />
    );
  }

  // Default Route: Almas Perfume Company Digital Visiting Card
  return <VisitingCard profile={company} onNavigate={navigate} />;
}
