import { useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Download, Copy, Check } from 'lucide-react';
import { copyToClipboard, downloadQrFromSvg } from '../utils/cardUtils';

export default function QrModal({ isOpen, onClose, profile, cardUrl }) {
  const qrWrapRef = useRef(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    const ok = await copyToClipboard(cardUrl);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = () => {
    const svg = qrWrapRef.current?.querySelector('svg');
    const safeName = String(profile?.name || profile?.companyName || 'almas-perfume')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    downloadQrFromSvg(svg, `${safeName}-qr.png`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2a2112]/30 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-modal relative w-full max-w-sm rounded-3xl p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close QR code"
          className="glass-pill absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-stone-700 transition hover:text-amber-800"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-1 text-xs font-semibold uppercase tracking-[0.22em] text-amber-800">
          Scan to Open Card
        </div>
        <h3 className="text-xl font-bold text-stone-900">
          {profile?.name || profile?.companyName}
        </h3>
        {profile?.role && (
          <p className="mt-0.5 text-sm text-stone-600">{profile.role}</p>
        )}

        <div
          ref={qrWrapRef}
          className="mx-auto my-5 inline-flex items-center justify-center rounded-2xl border border-amber-200/70 bg-white/95 p-4 shadow-md"
        >
          <QRCodeSVG
            value={cardUrl}
            size={196}
            level="M"
            bgColor="#FFFFFF"
            fgColor="#2B2111"
          />
        </div>

        <p className="glass-input mb-4 truncate rounded-xl px-3 py-2 text-xs text-stone-600">
          {cardUrl}
        </p>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={handleCopy}
            className="glass-pill flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-stone-800 transition hover:text-amber-900"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Link
              </>
            )}
          </button>
          <button
            onClick={handleDownload}
            className="gold-btn flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition"
          >
            <Download className="h-4 w-4" />
            Save QR
          </button>
        </div>
      </div>
    </div>
  );
}
