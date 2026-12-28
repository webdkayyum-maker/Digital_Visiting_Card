import { useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  MessageCircle,
  Share2,
  User,
  Contact,
} from 'lucide-react';
import {
  copyToClipboard,
  downloadQrFromSvg,
  downloadVCard,
  getCardUrl,
  getInitials,
} from '../utils/cardUtils';

export default function EmployeePortal({
  employees,
  currentEmployee,
  onLogin,
  onLogout,
  onNavigate,
}) {
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const qrWrapRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const matched = employees.find(
      (emp) =>
        String(emp.loginId || emp.id).toLowerCase() === loginId.trim().toLowerCase() &&
        emp.password === password
    );
    if (!matched) {
      setError('Invalid Employee ID or password. Please check with your Admin.');
      return;
    }
    if (matched.active === false) {
      setError('Your digital card account is currently deactivated. Please contact Admin.');
      return;
    }
    onLogin(matched.id);
    setPassword('');
  };

  if (!currentEmployee) {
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
            <img
              src="/logo.png"
              alt="Almas Perfume"
              className="logo-on-light mx-auto mb-4 h-16 w-auto object-contain"
            />
            <h1 className="text-2xl font-bold text-stone-900">Employee Login</h1>
            <p className="mt-1 text-sm text-stone-600">
              Sign in to access and share your digital visiting card
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                Employee ID / Login ID
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-800/60" />
                <input
                  type="text"
                  required
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="e.g. ALM001"
                  className="glass-input w-full rounded-2xl py-3 pl-10 pr-4 text-sm placeholder-stone-400 outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-stone-600">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-800/60" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="glass-input w-full rounded-2xl py-3 pl-10 pr-11 text-sm placeholder-stone-400 outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-800"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-300 bg-red-50/80 px-3.5 py-2.5 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="gold-btn w-full rounded-full py-3.5 text-sm font-bold transition"
            >
              Sign In to My Card
            </button>
          </form>

          {/* <p className="mt-5 rounded-xl border border-amber-300/40 bg-white/50 px-3.5 py-2.5 text-center text-[11px] text-stone-600">
            Demo account: <span className="font-mono font-semibold text-amber-800">ALM001</span> /{' '}
            <span className="font-mono font-semibold text-amber-800">password123</span>
          </p> */}
        </div>
      </div>
    );
  }

  const cardUrl = getCardUrl(currentEmployee.qrToken);
  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Hello! Here is my digital visiting card (${currentEmployee.name}, ${currentEmployee.role} at ${currentEmployee.companyName || 'Almas Perfume'}): ${cardUrl}`
  )}`;

  const handleCopy = async () => {
    const ok = await copyToClipboard(cardUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${currentEmployee.name} — Digital Visiting Card`,
          text: `Connect with ${currentEmployee.name} at ${currentEmployee.companyName || 'Almas Perfume'}`,
          url: cardUrl,
        });
      } catch {
        // Cancelled
      }
    } else {
      handleCopy();
    }
  };

  const handleDownloadQr = () => {
    const svg = qrWrapRef.current?.querySelector('svg');
    downloadQrFromSvg(svg, `${currentEmployee.id.toLowerCase()}-qr.png`);
  };

  return (
    <div className="relative min-h-screen px-4 py-6 text-stone-900 sm:py-10">
      <div className="marble-bg pointer-events-none fixed inset-0 -z-10" />

      <div className="mx-auto max-w-2xl space-y-5">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => onNavigate('/')}
            className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-stone-800 transition hover:text-amber-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Almas Perfume Card
          </button>

          <button
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-red-300/70 bg-red-50/75 px-4 py-2 text-xs font-semibold text-red-700 backdrop-blur-md transition hover:bg-red-100/90"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>

        {/* Profile Summary Card */}
        <div className="glass-card rounded-3xl p-6">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            {currentEmployee.photo ? (
              <img
                src={currentEmployee.photo}
                alt={currentEmployee.name}
                className="h-20 w-20 rounded-2xl object-cover object-top ring-2 ring-amber-400/60 shadow-md"
              />
            ) : (
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-500/15 text-2xl font-extrabold text-amber-800 ring-2 ring-amber-400/40">
                {getInitials(currentEmployee.name)}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-900">
                  {currentEmployee.id}
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                  Active Card
                </span>
              </div>
              <h1 className="mt-1.5 text-2xl font-bold text-stone-900">
                {currentEmployee.name}
              </h1>
              <p className="text-sm text-stone-600">
                {currentEmployee.role} • {currentEmployee.companyName || 'Almas Perfume'}
              </p>
            </div>

            <button
              onClick={() => onNavigate(`/card/${currentEmployee.qrToken}`)}
              className="gold-btn inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Open My Card
            </button>
          </div>
        </div>

        {/* Share Link & QR Grid */}
        <div className="grid gap-5 md:grid-cols-5">
          <div className="glass-card space-y-4 rounded-3xl p-6 md:col-span-3">
            <div>
              <h2 className="text-lg font-bold text-stone-900">Share With Clients</h2>
              <p className="mt-0.5 text-xs text-stone-600">
                Send this link so clients can view your profile, call, chat on WhatsApp, email, visit your socials, and save your contact.
              </p>
            </div>

            <div className="glass-input flex items-center gap-2 rounded-2xl p-2 pl-3.5">
              <span className="min-w-0 flex-1 truncate text-xs text-stone-700">
                {cardUrl}
              </span>
              <button
                onClick={handleCopy}
                className="gold-btn inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={waShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/15 py-3 text-xs font-bold text-emerald-800 backdrop-blur-sm transition hover:bg-emerald-500/25"
              >
                <MessageCircle className="h-4 w-4" />
                Share on WhatsApp
              </a>
              <button
                onClick={handleShare}
                className="glass-pill flex items-center justify-center gap-2 rounded-2xl py-3 text-xs font-bold text-stone-800 transition hover:bg-white"
              >
                <Share2 className="h-4 w-4" />
                Share Profile
              </button>
            </div>

            <button
              onClick={() => downloadVCard(currentEmployee)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-amber-500/35 bg-amber-500/10 py-3 text-xs font-bold text-amber-900 transition hover:bg-amber-500/20"
            >
              <Contact className="h-4 w-4" />
              Download My Contact (.vcf)
            </button>
          </div>

          <div className="glass-card flex flex-col items-center justify-center rounded-3xl p-6 text-center md:col-span-2">
            <div ref={qrWrapRef} className="rounded-2xl border border-amber-200/80 bg-white/95 p-3 shadow-md">
              <QRCodeSVG
                value={cardUrl}
                size={150}
                level="M"
                bgColor="#FFFFFF"
                fgColor="#2B2111"
              />
            </div>
            <p className="mt-3 text-xs text-stone-600">
              Client scans to open your card
            </p>
            <button
              onClick={handleDownloadQr}
              className="glass-pill mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-amber-900 transition hover:bg-white"
            >
              <Download className="h-3.5 w-3.5" />
              Download QR PNG
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
