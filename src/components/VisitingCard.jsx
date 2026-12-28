import { useState } from 'react';
import {
  Phone,
  Mail,
  MessageSquare,
  MessageCircle,
  MapPin,
  Globe,
  QrCode,
  Share2,
  Plus,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  UserCheck,
  Sparkles,
  ArrowLeft,
  Check,
} from 'lucide-react';
import QrModal from './QrModal';
import ShareModal from './ShareModal';
import {
  cleanTel,
  downloadVCard,
  getCardUrl,
  getInitials,
  getMapsUrl,
  getWhatsAppUrl,
  normalizeUrl,
} from '../utils/cardUtils';

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

function LinkedinIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
    </svg>
  );
}

function YoutubeIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function TwitterIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const SOCIAL_META = [
  {
    key: 'instagram',
    label: 'Instagram',
    sub: 'Follow us on Instagram',
    icon: InstagramIcon,
    accent: 'bg-gradient-to-br from-fuchsia-500/15 via-pink-500/15 to-amber-500/15 text-pink-700',
  },
  {
    key: 'facebook',
    label: 'Facebook',
    sub: 'Like us on Facebook',
    icon: FacebookIcon,
    accent: 'bg-blue-500/15 text-blue-700',
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    sub: 'Connect on LinkedIn',
    icon: LinkedinIcon,
    accent: 'bg-sky-500/15 text-sky-700',
  },
  {
    key: 'youtube',
    label: 'YouTube',
    sub: 'Watch on YouTube',
    icon: YoutubeIcon,
    accent: 'bg-red-500/15 text-red-600',
  },
  {
    key: 'twitter',
    label: 'X (Twitter)',
    sub: 'Follow updates on X',
    icon: TwitterIcon,
    accent: 'bg-stone-800/10 text-stone-800',
  },
];

export default function VisitingCard({ profile, onNavigate }) {
  const [qrOpen, setQrOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const isCompany = Boolean(profile?.isCompany);
  const companyName = profile?.companyName || 'Almas Perfume';
  const cardUrl = getCardUrl(isCompany ? 'company' : profile?.qrToken);
  const telHref = profile?.phone ? `tel:${cleanTel(profile.phone)}` : '';
  const smsHref = profile?.phone ? `sms:${cleanTel(profile.phone)}` : '';
  const mailHref = profile?.email ? `mailto:${profile.email}` : '';
  const waHref = getWhatsAppUrl(
    profile?.whatsapp || profile?.phone,
    `Hello ${profile?.name || companyName}, I got your digital visiting card.`
  );
  const mapsHref = getMapsUrl(profile?.address);
  const webHref = normalizeUrl(profile?.website);

  const activeSocials = SOCIAL_META.filter((item) =>
    Boolean(profile?.socials?.[item.key]?.trim())
  );

  const handleSaveContact = () => {
    downloadVCard(profile);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2200);
  };

  return (
    <div className="relative min-h-screen text-stone-900 sm:px-4 sm:py-8">
      {/* Mobile-safe fixed marble backdrop */}
      <div className="marble-bg pointer-events-none fixed inset-0 -z-10" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-white/10" />

      {/* Main 60% Transparent Glossy Mobile-Style Card */}
      <main className="glass-shell relative mx-auto flex min-h-screen w-full max-w-[430px] flex-col overflow-hidden sm:min-h-[820px] sm:rounded-[38px]">
        {/* Top Floating Nav Controls */}
        <div className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between">
          {!isCompany ? (
            <button
              onClick={() => onNavigate('/')}
              className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-stone-800 transition hover:text-amber-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Almas Card
            </button>
          ) : (
            <div className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider text-amber-800">
              <Sparkles className="h-3 w-3" />
              OFFICIAL CARD
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('/employee')}
              className="glass-pill rounded-full px-3 py-1.5 text-xs font-semibold text-stone-800 transition hover:text-amber-900"
            >
              Staff Login
            </button>
            <button
              onClick={() => onNavigate('/admin')}
              className="glass-pill rounded-full px-3 py-1.5 text-xs font-semibold text-stone-800 transition hover:text-amber-900"
            >
              Admin
            </button>
          </div>
        </div>

        {/* Hero Section */}
        {isCompany ? (
          <section className="relative flex min-h-[370px] flex-col items-center justify-end overflow-hidden px-6 pb-7 pt-20 text-center">
            {/* Glossy light gold halo behind logo */}
            <div className="pointer-events-none absolute left-1/2 top-24 h-56 w-56 -translate-x-1/2 rounded-full bg-amber-300/20 blur-3xl" />

            <div className="glass-card relative mb-6 flex h-36 w-56 items-center justify-center rounded-3xl p-5">
              <img
                src={profile.logo || '/logo.png'}
                alt={companyName}
                className="logo-on-light max-h-full max-w-full object-contain"
              />
            </div>

            <h1 className="relative text-3xl font-extrabold uppercase tracking-tight text-stone-900">
              {companyName}
            </h1>
            <p className="relative mt-1.5 text-sm font-semibold tracking-wide text-amber-800">
              {profile.role || 'Fine Fragrances • Attars • Oud'}
            </p>
            {profile.tagline && (
              <p className="relative mt-2 max-w-xs text-xs leading-relaxed text-stone-600">
                {profile.tagline}
              </p>
            )}
          </section>
        ) : (
          <section className="relative h-[430px] w-full overflow-hidden">
            {profile?.photo ? (
              <img
                src={profile.photo}
                alt={profile.name}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-100/70 via-white/40 to-amber-50/70">
                <span className="text-7xl font-extrabold tracking-tight text-amber-800/45">
                  {getInitials(profile?.name)}
                </span>
              </div>
            )}

            {/* Soft luminous ivory fade at bottom so name pops crisply */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#faf5eb] via-[#faf5eb]/35 to-transparent" />

            <div className="absolute bottom-5 left-6 right-6 z-10">
              <h1 className="text-[32px] font-extrabold uppercase leading-[1.05] tracking-tight text-stone-900 drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]">
                {profile?.name}
              </h1>
              <p className="mt-1.5 text-sm font-semibold text-amber-800">
                {profile?.role}
              </p>

              {/* Company Logo Badge */}
              <div className="glass-pill mt-3.5 inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-3.5">
                <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-white/90 p-1 ring-1 ring-amber-400/50">
                  <img
                    src={profile?.logo || '/logo.png'}
                    alt={companyName}
                    className="logo-on-light h-full w-full object-contain"
                  />
                </div>
                <span className="text-xs font-bold tracking-wide text-stone-900">
                  {companyName}
                </span>
              </div>
            </div>
          </section>
        )}

        {/* Content Body */}
        <div className="flex-1 space-y-4 px-5 pb-28 pt-2">
          {/* 4 Circular Quick Action Buttons */}
          <div className="grid grid-cols-4 gap-3 py-2">
            <a
              href={telHref || undefined}
              aria-label="Call"
              className={`group flex flex-col items-center gap-1.5 ${!telHref ? 'pointer-events-none opacity-40' : ''}`}
            >
              <span className="glass-pill flex h-13 w-13 items-center justify-center rounded-full text-amber-900 transition group-hover:scale-105 group-hover:bg-white">
                <Phone className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-semibold text-stone-700">Call</span>
            </a>

            <a
              href={mailHref || undefined}
              aria-label="Email"
              className={`group flex flex-col items-center gap-1.5 ${!mailHref ? 'pointer-events-none opacity-40' : ''}`}
            >
              <span className="glass-pill flex h-13 w-13 items-center justify-center rounded-full text-amber-900 transition group-hover:scale-105 group-hover:bg-white">
                <Mail className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-semibold text-stone-700">Email</span>
            </a>

            <a
              href={smsHref || undefined}
              aria-label="SMS"
              className={`group flex flex-col items-center gap-1.5 ${!smsHref ? 'pointer-events-none opacity-40' : ''}`}
            >
              <span className="glass-pill flex h-13 w-13 items-center justify-center rounded-full text-amber-900 transition group-hover:scale-105 group-hover:bg-white">
                <MessageSquare className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-semibold text-stone-700">SMS</span>
            </a>

            <a
              href={waHref || undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={`group flex flex-col items-center gap-1.5 ${!waHref ? 'pointer-events-none opacity-40' : ''}`}
            >
              <span className="glass-pill flex h-13 w-13 items-center justify-center rounded-full text-emerald-700 transition group-hover:scale-105 group-hover:bg-emerald-50/90">
                <MessageCircle className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-semibold text-stone-700">WhatsApp</span>
            </a>
          </div>

          {/* About Me / About Us Glass Card */}
          {profile?.bio && (
            <section className="glass-card rounded-3xl p-5 text-center">
              <h2 className="text-lg font-bold tracking-tight text-stone-900">
                {isCompany ? `About ${companyName}` : 'About Me'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                {profile.bio}
              </p>
            </section>
          )}

          {/* Contact Details & Address */}
          <section className="glass-card overflow-hidden rounded-3xl">
            <div className="border-b border-amber-900/10 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-amber-800">
              Contact Information
            </div>
            <div className="divide-y divide-amber-900/10">
              {profile?.phone && (
                <a
                  href={telHref}
                  className="flex items-center gap-3.5 px-5 py-3.5 transition hover:bg-white/45"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-800">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium text-stone-500">Phone</div>
                    <div className="truncate text-sm font-semibold text-stone-900">
                      {profile.phone}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-amber-800/60" />
                </a>
              )}

              {profile?.email && (
                <a
                  href={mailHref}
                  className="flex items-center gap-3.5 px-5 py-3.5 transition hover:bg-white/45"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-800">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium text-stone-500">Email</div>
                    <div className="truncate text-sm font-semibold text-stone-900">
                      {profile.email}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-amber-800/60" />
                </a>
              )}

              {profile?.address && (
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 px-5 py-3.5 transition hover:bg-white/45"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-800">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium text-stone-500">Address</div>
                    <div className="text-sm font-semibold leading-snug text-stone-900">
                      {profile.address}
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-amber-800/60" />
                </a>
              )}

              {webHref && (
                <a
                  href={webHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 px-5 py-3.5 transition hover:bg-white/45"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-800">
                    <Globe className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium text-stone-500">Our Website</div>
                    <div className="truncate text-sm font-semibold text-stone-900">
                      {profile.website.replace(/^https?:\/\//i, '')}
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-amber-800/60" />
                </a>
              )}
            </div>
          </section>

          {/* Social Links */}
          {activeSocials.length > 0 && (
            <section className="glass-card overflow-hidden rounded-3xl">
              <div className="border-b border-amber-900/10 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-amber-800">
                Social Profiles
              </div>
              <div className="divide-y divide-amber-900/10">
                {activeSocials.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.key}
                      href={normalizeUrl(profile.socials[item.key])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 px-5 py-3.5 transition hover:bg-white/45"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${item.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-stone-900">
                          {item.label}
                        </div>
                        <div className="text-xs text-stone-600">{item.sub}</div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-amber-800/60" />
                    </a>
                  );
                })}
              </div>
            </section>
          )}

          {/* Subtle Footer Navigation */}
          <footer className="pt-3 text-center">
            <div className="mb-2 flex items-center justify-center gap-2 text-xs font-medium text-stone-600">
              <img
                src={profile?.logo || '/logo.png'}
                alt={companyName}
                className="logo-on-light h-5 w-auto object-contain"
              />
              <span>Digital Visiting Card</span>
            </div>
            <div className="flex items-center justify-center gap-4 text-[11px] font-semibold text-stone-600">
              <button
                onClick={() => onNavigate('/employee')}
                className="inline-flex items-center gap-1 transition hover:text-amber-800"
              >
                <UserCheck className="h-3 w-3" />
                Employee Login
              </button>
              <span className="text-amber-800/40">•</span>
              <button
                onClick={() => onNavigate('/admin')}
                className="inline-flex items-center gap-1 transition hover:text-amber-800"
              >
                <ShieldCheck className="h-3 w-3" />
                Admin Panel
              </button>
            </div>
          </footer>
        </div>

        {/* Sticky Floating Glossy Bottom Bar */}
        <div className="fixed bottom-4 left-1/2 z-30 flex w-[calc(100%-2rem)] max-w-[396px] -translate-x-1/2 items-center justify-between gap-2.5 sm:sticky sm:bottom-4 sm:left-0 sm:mx-auto sm:translate-x-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQrOpen(true)}
              aria-label="Show QR Code"
              className="glass-pill flex h-12 w-12 items-center justify-center rounded-full text-amber-900 transition hover:scale-105 hover:bg-white"
            >
              <QrCode className="h-5 w-5" />
            </button>
            <button
              onClick={() => setShareOpen(true)}
              aria-label="Share Card"
              className="glass-pill flex h-12 w-12 items-center justify-center rounded-full text-amber-900 transition hover:scale-105 hover:bg-white"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>

          <button
            onClick={handleSaveContact}
            className="gold-btn flex h-12 items-center gap-3 rounded-full pl-5 pr-2 text-sm font-bold transition hover:scale-[1.02]"
          >
            <span>{savedToast ? 'Contact Saved!' : 'Add to Contact'}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-amber-900 shadow-sm">
              {savedToast ? (
                <Check className="h-4 w-4 text-emerald-600" />
              ) : (
                <Plus className="h-4 w-4" />
              )}
            </span>
          </button>
        </div>
      </main>

      <QrModal
        isOpen={qrOpen}
        onClose={() => setQrOpen(false)}
        profile={profile}
        cardUrl={cardUrl}
      />
      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        profile={profile}
        cardUrl={cardUrl}
      />
    </div>
  );
}
