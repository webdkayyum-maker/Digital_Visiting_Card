import { useState } from 'react';
import { X, Copy, Check, Share2, MessageCircle, Mail, MessageSquare } from 'lucide-react';
import { copyToClipboard } from '../utils/cardUtils';

export default function ShareModal({ isOpen, onClose, profile, cardUrl }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const displayName = profile?.name || profile?.companyName || 'Almas Perfume';
  const shareText = profile?.isCompany
    ? `Check out ${displayName}'s digital visiting card: ${cardUrl}`
    : `Connect with ${displayName} (${profile?.role || 'Team Member'}) at ${profile?.companyName || 'Almas Perfume'}: ${cardUrl}`;

  const handleCopy = async () => {
    const ok = await copyToClipboard(cardUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${displayName} — Digital Visiting Card`,
          text: shareText,
          url: cardUrl,
        });
      } catch {
        // User dismissed share sheet
      }
    } else {
      handleCopy();
    }
  };

  const waShare = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const emailShare = `mailto:?subject=${encodeURIComponent(`${displayName} — Digital Visiting Card`)}&body=${encodeURIComponent(shareText)}`;
  const smsShare = `sms:?body=${encodeURIComponent(shareText)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#2a2112]/30 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="glass-modal w-full max-w-sm rounded-t-3xl p-6 sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-stone-900">Share Digital Card</h3>
            <p className="text-xs text-stone-600">Send {displayName}'s profile to anyone</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close share dialog"
            className="glass-pill flex h-9 w-9 items-center justify-center rounded-full text-stone-700 transition hover:text-amber-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="glass-input mb-4 flex items-center gap-2 rounded-2xl p-2 pl-3.5">
          <span className="min-w-0 flex-1 truncate text-xs text-stone-700">{cardUrl}</span>
          <button
            onClick={handleCopy}
            className="gold-btn inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition"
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

        <div className="grid grid-cols-3 gap-2.5">
          <a
            href={waShare}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card flex flex-col items-center gap-2 rounded-2xl p-3.5 text-xs font-semibold text-stone-800 transition hover:bg-emerald-50/75"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700">
              <MessageCircle className="h-5 w-5" />
            </span>
            WhatsApp
          </a>
          <a
            href={smsShare}
            className="glass-card flex flex-col items-center gap-2 rounded-2xl p-3.5 text-xs font-semibold text-stone-800 transition hover:bg-sky-50/75"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500/15 text-sky-700">
              <MessageSquare className="h-5 w-5" />
            </span>
            SMS
          </a>
          <a
            href={emailShare}
            className="glass-card flex flex-col items-center gap-2 rounded-2xl p-3.5 text-xs font-semibold text-stone-800 transition hover:bg-amber-50/80"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/15 text-amber-800">
              <Mail className="h-5 w-5" />
            </span>
            Email
          </a>
        </div>

        {typeof navigator !== 'undefined' && navigator.share && (
          <button
            onClick={handleNativeShare}
            className="glass-pill mt-3 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold text-amber-900 transition hover:bg-white/90"
          >
            <Share2 className="h-4 w-4" />
            More Share Options
          </button>
        )}
      </div>
    </div>
  );
}
