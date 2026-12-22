import { useEffect, useState } from 'react';
import { Check, Copy, Download, FileText, Printer, X } from 'lucide-react';
import {
  GitHubRepo,
  GitHubUser,
  RepoLanguageMap,
  ResumeProfile,
} from '../types/passport';
import { downloadStandalonePassportHtml } from '../utils/exportPassportHtml';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
  profile: ResumeProfile;
  ghUser: GitHubUser;
  repos: GitHubRepo[];
  repoLanguages: RepoLanguageMap;
  onPrintPassportPdf: () => void;
  onPrintAtsResume: () => void;
}

export function ExportModal({
  open,
  onClose,
  profile,
  ghUser,
  repos,
  repoLanguages,
  onPrintPassportPdf,
  onPrintAtsResume,
}: ExportModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadHtml = async () => {
    setDownloading(true);
    try {
      await downloadStandalonePassportHtml(profile, ghUser, repos, repoLanguages);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3000);
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Safe no-op
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[520px] overflow-hidden rounded-lg border border-[#d6b267]/45 bg-[#f6f2e8] text-[#162138] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between bg-[#0b1734] px-6 py-4 text-[#f4f1ea]">
          <div>
            <p className="font-mono-tabular text-[10px] tracking-[0.16em] text-[#d6b267]">
              {profile.passportNo} · RECRUITER DISTRIBUTION
            </p>
            <h2 id="export-modal-title" className="mt-0.5 font-display text-base font-bold tracking-[0.08em]">
              SHARE &amp; EXPORT PASSPORT
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export dialog"
            className="rounded border border-white/20 p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 p-6">
          {/* Option 1: Standalone Animated HTML */}
          <button
            type="button"
            onClick={handleDownloadHtml}
            disabled={downloading}
            className="flex w-full items-start gap-3.5 rounded-md border border-[#0b1734]/25 bg-white p-4 text-left transition-colors hover:border-[#0b1734] hover:bg-[#fcfaf5] disabled:opacity-60"
          >
            <div className="rounded bg-[#0b1734] p-2.5 text-[#f2da9c] shrink-0">
              {downloaded ? <Check className="h-4 w-4" /> : <Download className="h-4 w-4" />}
            </div>
            <div className="min-w-0">
              <p className="font-display text-xs font-bold tracking-[0.06em] text-[#0b1734]">
                {downloading
                  ? 'BUILDING INTERACTIVE FILE…'
                  : downloaded
                    ? 'DOWNLOADED INTERACTIVE HTML'
                    : 'ANIMATED INTERACTIVE HTML (RECOMMENDED)'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5568]">
                Single offline file you can email directly to recruiters. Keeps the 3D cover tilt,
                page animations, visa stickers, language stamps, UV mode, and clickable links.
              </p>
            </div>
          </button>

          {/* Option 2: Styled Passport Booklet PDF */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onPrintPassportPdf();
            }}
            className="flex w-full items-start gap-3.5 rounded-md border border-[#162138]/20 bg-white/80 p-4 text-left transition-colors hover:border-[#0b1734] hover:bg-white"
          >
            <div className="rounded bg-[#8c5a1f] p-2.5 text-white shrink-0">
              <Printer className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-xs font-bold tracking-[0.06em] text-[#0b1734]">
                DESIGNED PASSPORT BOOKLET PDF
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5568]">
                Opens print preview with your full navy cover, bio-data MRZ, visa stickers, and
                stamps. Choose &ldquo;Save as PDF&rdquo; with Background Graphics enabled.
              </p>
            </div>
          </button>

          {/* Option 3: ATS Resume PDF */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onPrintAtsResume();
            }}
            className="flex w-full items-start gap-3.5 rounded-md border border-[#162138]/20 bg-white/80 p-4 text-left transition-colors hover:border-[#0b1734] hover:bg-white"
          >
            <div className="rounded bg-[#123d52] p-2.5 text-white shrink-0">
              <FileText className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-xs font-bold tracking-[0.06em] text-[#0b1734]">
                CLASSIC 1-PAGE ATS RESUME PDF
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5568]">
                Clean text-first A4 resume formatted for automated recruiter portals.
              </p>
            </div>
          </button>

          {/* Copy Web Link */}
          <div className="flex items-center justify-between border-t border-[#162138]/15 pt-3 text-xs">
            <span className="text-[#4b5568]">Or share the live interactive web link</span>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded border border-[#162138]/30 px-3 py-1.5 font-semibold text-[#0b1734] hover:bg-black/5 whitespace-nowrap"
            >
              {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedLink ? 'Copied' : 'Copy Link'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
