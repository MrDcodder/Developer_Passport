import { ReactNode, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Mail,
  Printer,
  RefreshCw,
  Stamp,
  Upload,
} from 'lucide-react';
import {
  buildMrzLines,
  formatPassportDate,
  PASSPORT_ASSETS,
} from '../data/defaultProfile';
import {
  GitHubRepo,
  GitHubUser,
  PortraitSource,
  ResumeProfile,
  VisaStamp as VisaStampType,
} from '../types/passport';
import { VisaStamp } from './VisaStamp';
import { VisaSticker } from './VisaSticker';

interface PageShellProps {
  side: 'left' | 'right';
  pageNo: string;
  sectionTitle: string;
  hindiTitle?: string;
  passportNo: string;
  uvMode: boolean;
  children: ReactNode;
}

export function PassportPageShell({
  side,
  pageNo,
  sectionTitle,
  hindiTitle,
  passportNo,
  uvMode,
  children,
}: PageShellProps) {
  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden text-[#162138] ${
        side === 'left'
          ? 'rounded-l-[10px] border-r border-[#c8beaa]'
          : 'rounded-r-[10px] border-l border-[#c8beaa]'
      } ${uvMode ? 'bg-[#171530] text-[#e6eeff]' : 'bg-[#f6f2e8]'}`}
    >
      {/* Official Guilloche Paper Texture */}
      {!uvMode && (
        <img
          src={PASSPORT_ASSETS.paperGuilloche}
          alt=""
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
        />
      )}

      {/* Subtle bright center scrim so official grid text stays ultra-crisp */}
      {!uvMode && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(246,242,232,0.82) 45%, rgba(246,242,232,0.28) 100%)',
          }}
        />
      )}

      {/* Micro-printed Inner Official Border Rule */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[10px] rounded-[4px] border ${
          uvMode ? 'border-[#4ff8d2]/25' : 'border-[#162138]/14'
        }`}
      />

      {/* UV Security Overlay */}
      {uvMode && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(68,62,190,0.28),rgba(13,12,30,0.92))]" />
          <div className="uv-security-thread absolute inset-y-0 left-[14%] w-[3px] opacity-85" />
          <div className="absolute inset-4 rounded border border-dashed border-[#4ff8d2]/35" />
          <div className="absolute right-6 top-16 h-32 w-32 rounded-full border border-[#ffd066]/35 opacity-60 shadow-[inset_0_0_24px_rgba(255,208,102,0.22)]" />
          <p className="absolute bottom-11 right-6 font-mono-tabular text-[9px] tracking-[0.26em] text-[#4ff8d2]/60">
            VERIFIED · {passportNo} · IND
          </p>
        </div>
      )}

      {/* Spine Binding Shadow */}
      <div
        className={`pointer-events-none absolute inset-y-0 z-10 w-10 ${
          side === 'left' ? 'right-0 spine-shadow-left' : 'left-0 spine-shadow-right'
        }`}
      />

      {/* Running Official Passport Header */}
      <div
        className={`relative z-20 flex items-center justify-between gap-3 border-b px-6 pb-2 pt-4 ${
          uvMode ? 'border-[#4ff8d2]/25' : 'border-[#162138]/20'
        }`}
      >
        <div className="flex min-w-0 items-baseline gap-2 truncate">
          <span
            className={`font-mono-tabular text-[10px] font-bold tracking-[0.14em] ${
              uvMode ? 'text-[#ffd066]' : 'text-[#8c5a1f]'
            }`}
          >
            {pageNo}
          </span>
          <span
            className={`truncate font-display text-[10.5px] font-bold tracking-[0.14em] ${
              uvMode ? 'text-[#ffd066]' : 'text-[#0b1734]'
            }`}
          >
            {sectionTitle}
          </span>
          {hindiTitle && (
            <span
              className={`hidden font-devanagari text-[10.5px] font-medium sm:inline ${
                uvMode ? 'text-[#4ff8d2]/90' : 'text-[#4b5568]'
              }`}
            >
              · {hindiTitle}
            </span>
          )}
        </div>
        <span
          className={`font-mono-tabular text-[9px] font-semibold tracking-[0.14em] shrink-0 ${
            uvMode ? 'text-[#4ff8d2]' : 'text-[#5b6577]'
          }`}
        >
          IND · {passportNo.slice(-4)}
        </span>
      </div>

      {/* Main Scrollable Content Area */}
      <div className="passport-scroll relative z-20 flex-1 overflow-y-auto px-6 py-3.5">
        {children}
      </div>

      {/* Perforated-Style Official Footer Strip */}
      <div
        className={`relative z-20 flex items-center justify-between border-t px-6 py-1.5 font-mono-tabular text-[8.5px] tracking-[0.16em] ${
          uvMode
            ? 'border-[#4ff8d2]/20 text-[#9eb4e8]'
            : 'border-[#162138]/14 text-[#5c6475]'
        }`}
      >
        <span>{passportNo}</span>
        <span>• • • • • •</span>
        <span>REPUBLIC OF CODE</span>
      </div>
    </div>
  );
}

/* ---------------- SPREAD 1: OFFICIAL ISSUANCE & BIO-DATA ---------------- */

export function SpreadOneLeft({
  profile,
  uvMode,
  onOpenEditor,
}: {
  profile: ResumeProfile;
  uvMode: boolean;
  onOpenEditor: () => void;
}) {
  return (
    <PassportPageShell
      side="left"
      pageNo="01"
      sectionTitle="ISSUANCE & OBSERVATION"
      hindiTitle="जारीकर्ता"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="flex h-full flex-col justify-between gap-3">
        {/* Official Crest Header Plate */}
        <div
          className={`flex flex-col items-center rounded-[4px] border px-4 py-3 text-center ${
            uvMode ? 'border-[#4ff8d2]/30 bg-white/5' : 'border-[#162138]/20 bg-white/45'
          }`}
        >
          <img
            src={PASSPORT_ASSETS.indiaEmblem}
            alt="Developer Crest"
            referrerPolicy="no-referrer"
            className={`h-14 w-14 rounded-full object-contain ${
              uvMode
                ? 'opacity-90 drop-shadow-[0_0_12px_rgba(255,208,102,0.75)]'
                : 'opacity-85 grayscale contrast-125 mix-blend-multiply'
            }`}
          />
          <p
            className={`mt-1.5 font-devanagari text-[11px] font-semibold tracking-[0.1em] ${
              uvMode ? 'text-[#ffd066]' : 'text-[#8c5a1f]'
            }`}
          >
            आधिकारिक बिल्डर पासपोर्ट · भारत
          </p>
          <p className="font-display text-[11px] font-bold tracking-[0.18em]">
            OFFICIAL BUILDER CREDENTIAL
          </p>
        </div>

        {/* Boxed Official Mandate */}
        <div
          className={`border-y px-2 py-2.5 text-center text-[11px] leading-[1.58] ${
            uvMode ? 'border-[#4ff8d2]/25 text-[#dce5ff]' : 'border-[#162138]/20 text-[#222d44]'
          }`}
        >
          This document certifies that <strong>{profile.fullName.toUpperCase()}</strong> (
          <span className="font-mono-tabular">@{profile.handle}</span>) is authorized to architect,
          ship, and collaborate on web, AI, and full-stack software systems without hindrance.
        </div>

        {/* Ruled Passport Issuance Grid (Form Style) */}
        <dl
          className={`grid grid-cols-2 border text-[10px] ${
            uvMode ? 'border-[#4ff8d2]/30' : 'border-[#162138]/22 bg-white/40'
          }`}
        >
          <div className="border-b border-r border-current/15 p-2">
            <dt className="text-[7.5px] font-semibold tracking-[0.12em] opacity-65">
              ISSUING AUTHORITY
            </dt>
            <dd className="mt-0.5 font-semibold leading-tight">{profile.issuingAuthority}</dd>
          </div>
          <div className="border-b border-current/15 p-2">
            <dt className="text-[7.5px] font-semibold tracking-[0.12em] opacity-65">
              DATE OF ISSUE
            </dt>
            <dd className="mt-0.5 font-mono-tabular font-semibold">{profile.dateOfIssue}</dd>
          </div>
          <div className="border-b border-r border-current/15 p-2">
            <dt className="text-[7.5px] font-semibold tracking-[0.12em] opacity-65">
              PLACE OF BASE
            </dt>
            <dd className="mt-0.5 font-semibold leading-tight">{profile.placeOfBase}</dd>
          </div>
          <div className="border-b border-current/15 p-2">
            <dt className="text-[7.5px] font-semibold tracking-[0.12em] opacity-65">
              DOCUMENT CLASS
            </dt>
            <dd className="mt-0.5 font-mono-tabular font-semibold">DEV / TYPE-P</dd>
          </div>
          <div className="col-span-2 p-2">
            <dt className="text-[7.5px] font-semibold tracking-[0.12em] opacity-65">
              BEARER SUMMARY
            </dt>
            <dd className="mt-0.5 text-[10px] leading-snug opacity-90">{profile.summary}</dd>
          </div>
        </dl>

        {/* Framed Bearer Signature Box */}
        <div
          className={`rounded-[3px] border px-3 py-2 ${
            uvMode ? 'border-[#4ff8d2]/35 bg-[#100e26]/70' : 'border-[#162138]/25 bg-white/60'
          }`}
        >
          <div className="flex items-center justify-between text-[7.5px] font-mono-tabular font-semibold tracking-[0.14em] opacity-70">
            <span>SIGNATURE OF BEARER</span>
            <button
              type="button"
              onClick={onOpenEditor}
              className={`underline underline-offset-2 ${
                uvMode ? 'text-[#ffd066]' : 'text-[#0b1734]'
              }`}
            >
              EDIT RECORD
            </button>
          </div>
          <div className="mt-1 flex items-center justify-center">
            <svg
              viewBox="0 0 240 42"
              className={`h-8 w-44 ${uvMode ? 'text-[#4ff8d2]' : 'text-[#1b2e59]'}`}
              fill="none"
              aria-label={`Signature of ${profile.fullName}`}
            >
              <path
                d="M12 30 C 18 9, 32 7, 28 27 C 25 37, 12 32, 38 21 C 44 18, 44 29, 52 26 C 56 25, 61 14, 63 28 C 65 33, 71 19, 77 26 C 81 30, 88 20, 95 24 C 102 28, 108 16, 114 27 C 122 19, 128 30, 138 21 C 145 13, 152 32, 160 21 C 166 14, 174 27, 182 23 C 194 18, 206 22, 228 18"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </PassportPageShell>
  );
}

export function SpreadOneRight({
  profile,
  ghUser,
  uvMode,
  onPortraitChange,
  onUploadPortrait,
}: {
  profile: ResumeProfile;
  ghUser: GitHubUser;
  uvMode: boolean;
  onPortraitChange: (src: PortraitSource) => void;
  onUploadPortrait: (dataUrl: string) => void;
}) {
  const [mrz1, mrz2] = useMemo(() => buildMrzLines(profile), [profile]);
  const [photoFailed, setPhotoFailed] = useState(false);

  const portraitSrc =
    profile.portraitSource === 'custom' && profile.customPortraitDataUrl
      ? profile.customPortraitDataUrl
      : profile.portraitSource === 'github' && !photoFailed
        ? ghUser.avatar_url
        : PASSPORT_ASSETS.developerPortrait;

  const handleFilePick = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadPortrait(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <PassportPageShell
      side="right"
      pageNo="02"
      sectionTitle="IDENTITY & BIO-DATA"
      hindiTitle="पहचान पत्र"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="flex h-full flex-col justify-between gap-2.5">
        {/* Top Laminated Polycarbonate Banner */}
        <div
          className={`flex items-center justify-between border-b pb-1.5 font-mono-tabular text-[9.5px] font-bold tracking-[0.14em] ${
            uvMode ? 'border-[#4ff8d2]/30 text-[#ffd066]' : 'border-[#162138]/20 text-[#0b1734]'
          }`}
        >
          <span>REPUBLIC OF CODE · INDIA</span>
          <span className="opacity-75">CODE: IND</span>
        </div>

        {/* Main Photo + Ruled Official Bio-Data Matrix */}
        <div className="grid grid-cols-[112px_1fr] gap-3 sm:grid-cols-[124px_1fr]">
          {/* Photo Frame */}
          <div className="space-y-1.5">
            <div
              className={`relative aspect-[3/3.9] w-full overflow-hidden rounded-[3px] border-2 ${
                uvMode ? 'border-[#4ff8d2]/60' : 'border-[#0b1734]/45 bg-[#e4e7ec]'
              }`}
            >
              <img
                src={portraitSrc}
                alt={`Portrait of ${profile.fullName}`}
                referrerPolicy="no-referrer"
                onError={() => setPhotoFailed(true)}
                className={`h-full w-full object-cover object-top ${
                  uvMode ? 'brightness-90 contrast-115 saturate-50' : ''
                }`}
              />
              {/* Official clipped security seal */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-3 -right-3 h-11 w-11 rounded-full border-2 border-dashed ${
                  uvMode ? 'border-[#ffd066]/80' : 'border-[#1c3568]/50'
                }`}
              />
            </div>

            <div className="flex items-center justify-between text-[9.5px]">
              <button
                type="button"
                onClick={() => onPortraitChange('github')}
                className={`font-medium ${
                  profile.portraitSource === 'github'
                    ? 'font-bold underline underline-offset-2'
                    : 'opacity-65 hover:opacity-100'
                }`}
              >
                GitHub
              </button>
              <span aria-hidden="true" className="opacity-35">
                ·
              </span>
              <button
                type="button"
                onClick={() => onPortraitChange('studio')}
                className={`font-medium ${
                  profile.portraitSource === 'studio'
                    ? 'font-bold underline underline-offset-2'
                    : 'opacity-65 hover:opacity-100'
                }`}
              >
                Studio
              </button>
              <span aria-hidden="true" className="opacity-35">
                ·
              </span>
              <label className="inline-flex cursor-pointer items-center gap-0.5 font-medium opacity-75 hover:opacity-100">
                <Upload className="h-2.5 w-2.5" />
                Up
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleFilePick(e.target.files?.[0])}
                />
              </label>
            </div>
          </div>

          {/* Boxed Bio-Data Form Grid */}
          <dl
            className={`grid grid-cols-2 border text-[10px] ${
              uvMode ? 'border-[#4ff8d2]/30 bg-white/5' : 'border-[#162138]/22 bg-white/55'
            }`}
          >
            <div className="border-b border-r border-current/15 p-1.5">
              <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">TYPE / CODE</dt>
              <dd className="font-mono-tabular font-bold">P / IND</dd>
            </div>
            <div className="border-b border-current/15 p-1.5">
              <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                PASSPORT NO.
              </dt>
              <dd className="font-mono-tabular font-bold">{profile.passportNo}</dd>
            </div>

            <div className="col-span-2 border-b border-current/15 px-1.5 py-1">
              <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                SURNAME / उपनाम
              </dt>
              <dd className="font-display text-[13px] font-bold tracking-[0.06em]">
                {profile.surname}
              </dd>
            </div>

            <div className="col-span-2 border-b border-current/15 px-1.5 py-1">
              <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                GIVEN NAMES / दिया गया नाम
              </dt>
              <dd className="font-display text-[13px] font-bold tracking-[0.06em]">
                {profile.givenNames}
              </dd>
            </div>

            <div className="border-b border-r border-current/15 p-1.5">
              <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">NATIONALITY</dt>
              <dd className="font-bold">{profile.nationality}</dd>
            </div>
            <div className="border-b border-current/15 p-1.5">
              <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                GITHUB ID
              </dt>
              <dd className="font-mono-tabular font-bold">@{profile.handle}</dd>
            </div>

            <div className="border-b border-r border-current/15 p-1.5">
              <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                DATE OF ISSUE
              </dt>
              <dd className="font-mono-tabular font-semibold">
                {formatPassportDate(ghUser.created_at)}
              </dd>
            </div>
            <div className="border-b border-current/15 p-1.5">
              <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                REPOS / FLW
              </dt>
              <dd className="font-mono-tabular font-bold">
                {ghUser.public_repos} / {ghUser.followers}
              </dd>
            </div>

            <div className="col-span-2 p-1.5">
              <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                PLACE OF STUDY & BASE
              </dt>
              <dd className="truncate font-semibold">{profile.placeOfBase} (AIEM)</dd>
            </div>
          </dl>
        </div>

        {/* Status Band */}
        <div
          className={`flex items-center justify-between border px-2.5 py-1.5 font-mono-tabular text-[9px] font-semibold tracking-[0.1em] ${
            uvMode
              ? 'border-[#4ff8d2]/35 bg-[#4ff8d2]/10 text-[#4ff8d2]'
              : 'border-[#0b1734]/25 bg-[#0b1734]/5 text-[#0b1734]'
          }`}
        >
          <span>STATUS: {profile.statusLabel}</span>
          <span>IND-DEV</span>
        </div>

        {/* Official Two-Line Machine Readable Zone (MRZ) */}
        <div
          className={`-mx-6 -mb-3.5 border-t px-5 py-3 font-mono-tabular text-[10.5px] leading-[1.55] tracking-[0.1em] sm:text-[11px] ${
            uvMode
              ? 'border-[#4ff8d2]/40 bg-[#0e0c24] text-[#4ff8d2]'
              : 'border-[#162138]/25 bg-[#ebe5d5] text-[#141c2c]'
          }`}
        >
          <div className="truncate">{mrz1}</div>
          <div className="truncate">{mrz2}</div>
        </div>
      </div>
    </PassportPageShell>
  );
}

/* ---------------- SPREAD 2: OFFICIAL ACADEMIC & SERVICE REGISTRY ---------------- */

export function SpreadTwoLeft({
  profile,
  uvMode,
}: {
  profile: ResumeProfile;
  uvMode: boolean;
}) {
  return (
    <PassportPageShell
      side="left"
      pageNo="03"
      sectionTitle="ACADEMIC & CLEARANCE LOG"
      hindiTitle="शिक्षा पंजीकरण"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="space-y-3.5">
        {/* Official Academic Registration Box */}
        <section
          className={`border ${
            uvMode ? 'border-[#4ff8d2]/30 bg-white/5' : 'border-[#162138]/24 bg-white/55'
          }`}
        >
          <div
            className={`flex items-center justify-between border-b px-3 py-1.5 font-mono-tabular text-[9px] font-bold tracking-[0.14em] ${
              uvMode
                ? 'border-[#4ff8d2]/25 bg-[#2a2461] text-[#ffd066]'
                : 'border-[#162138]/20 bg-[#0b1734] text-[#f2da9c]'
            }`}
          >
            <span>ENTRY 01 · EDUCATION REGISTRATION</span>
            <span>IND-GOA</span>
          </div>
          {profile.education.map((edu) => (
            <dl key={edu.id} className="grid grid-cols-2 text-[10.5px]">
              <div className="col-span-2 border-b border-current/12 px-3 py-2">
                <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                  DEGREE & DISCIPLINE
                </dt>
                <dd className="font-display text-[12px] font-bold">{edu.degree}</dd>
              </div>
              <div className="col-span-2 border-b border-current/12 px-3 py-2">
                <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                  INSTITUTION / AFFILIATION
                </dt>
                <dd className="font-semibold">{edu.institution}</dd>
              </div>
              <div className="border-r border-current/12 px-3 py-1.5">
                <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">PERIOD</dt>
                <dd className="font-mono-tabular font-semibold">{edu.period}</dd>
              </div>
              <div className="px-3 py-1.5">
                <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                  REGISTRATION / SCORE
                </dt>
                <dd className="font-mono-tabular font-semibold">{edu.score}</dd>
              </div>
            </dl>
          ))}
        </section>

        {/* Technical Clearance Table */}
        <section
          className={`border ${
            uvMode ? 'border-[#4ff8d2]/30 bg-white/5' : 'border-[#162138]/24 bg-white/55'
          }`}
        >
          <div
            className={`flex items-center justify-between border-b px-3 py-1.5 font-mono-tabular text-[9px] font-bold tracking-[0.14em] ${
              uvMode
                ? 'border-[#4ff8d2]/25 bg-[#2a2461] text-[#ffd066]'
                : 'border-[#162138]/20 bg-[#123d52] text-white'
            }`}
          >
            <span>ENTRY 02 · TECHNICAL CLEARANCES</span>
            <span>STACK</span>
          </div>
          <table className="w-full border-collapse text-[10px]">
            <tbody>
              {profile.skills.map((group) => (
                <tr key={group.category} className="border-b border-current/12 last:border-b-0">
                  <th className="w-[100px] border-r border-current/12 px-2.5 py-2 text-left font-mono-tabular text-[8.5px] font-bold tracking-[0.06em] opacity-75">
                    {group.category.toUpperCase()}
                  </th>
                  <td className="px-2.5 py-2 font-medium leading-snug">
                    {group.items.join(' · ')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Authorized Specializations Strip */}
        <section
          className={`border px-3 py-2 ${
            uvMode ? 'border-[#4ff8d2]/30 bg-white/5' : 'border-[#162138]/20 bg-white/45'
          }`}
        >
          <p className="font-mono-tabular text-[8px] font-bold tracking-[0.14em] opacity-65">
            AUTHORIZED ENGINEERING DOMAINS
          </p>
          <p className="mt-1 text-[10.5px] font-medium leading-relaxed opacity-90">
            {profile.interests.join(' · ')}
          </p>
        </section>
      </div>
    </PassportPageShell>
  );
}

export function SpreadTwoRight({
  profile,
  uvMode,
  onOpenEditor,
}: {
  profile: ResumeProfile;
  uvMode: boolean;
  onOpenEditor: () => void;
}) {
  return (
    <PassportPageShell
      side="right"
      pageNo="04"
      sectionTitle="SERVICE ENDORSEMENTS"
      hindiTitle="सेवा अभिलेख"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between font-mono-tabular text-[9px] tracking-[0.12em]">
          <span className="opacity-70">OFFICIAL INTERNSHIP & BUILD LOG</span>
          <button
            type="button"
            onClick={onOpenEditor}
            className={`font-bold underline underline-offset-2 ${
              uvMode ? 'text-[#ffd066]' : 'text-[#0b1734]'
            }`}
          >
            UPDATE RECORD
          </button>
        </div>

        {/* Official Numbered Endorsement Stamp Boxes */}
        {profile.experience.map((exp, idx) => (
          <div
            key={exp.id}
            className={`relative overflow-hidden border ${
              uvMode ? 'border-[#4ff8d2]/30 bg-white/5' : 'border-[#162138]/24 bg-white/58'
            }`}
          >
            <div
              className={`flex items-center justify-between border-b px-2.5 py-1 font-mono-tabular text-[8.5px] font-bold tracking-[0.12em] ${
                uvMode
                  ? 'border-[#4ff8d2]/25 bg-[#1f2950] text-[#4ff8d2]'
                  : idx === 0
                    ? 'border-[#162138]/18 bg-[#6c3f15]/12 text-[#5c3410]'
                    : idx === 1
                      ? 'border-[#162138]/18 bg-[#184b38]/12 text-[#164231]'
                      : 'border-[#162138]/18 bg-[#123d52]/12 text-[#123d52]'
              }`}
            >
              <span>ENDORSEMENT 0{idx + 1} · {exp.organization.toUpperCase()}</span>
              <span className="shrink-0">{exp.period}</span>
            </div>

            <div className="px-2.5 py-2">
              <p className="font-display text-[11.5px] font-bold tracking-[0.04em]">
                {exp.role.toUpperCase()}
              </p>
              <ul className="mt-1 space-y-1 text-[10px] leading-[1.45] opacity-88">
                {exp.highlights.slice(0, 2).map((h, i) => (
                  <li key={i} className="flex gap-1.5">
                    <span className="font-mono-tabular opacity-50">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subtle Verified Mini Stamp in Bottom-Right */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-1 right-2 -rotate-6 rounded border border-dashed px-1.5 py-0.5 font-mono-tabular text-[6.5px] font-bold tracking-[0.1em] ${
                uvMode
                  ? 'border-[#ffd066]/70 text-[#ffd066]'
                  : 'border-[#1c3568]/40 text-[#1c3568]/60'
              }`}
            >
              VERIFIED
            </span>
          </div>
        ))}

        {profile.certifications.length > 0 && (
          <div
            className={`border px-2.5 py-2 ${
              uvMode ? 'border-[#4ff8d2]/30 bg-white/5' : 'border-[#162138]/20 bg-white/45'
            }`}
          >
            <p className="font-mono-tabular text-[8px] font-bold tracking-[0.14em] opacity-65">
              CREDENTIALS & CLEARANCES
            </p>
            <p className="mt-1 text-[10px] font-medium opacity-90">
              {profile.certifications.join(' · ')}
            </p>
          </div>
        )}
      </div>
    </PassportPageShell>
  );
}

/* ---------------- SPREAD 3: GITHUB REPOS AS COUNTRY VISA STICKERS ---------------- */

type ProjectFilter = 'all' | 'original' | 'TypeScript' | 'Python' | 'Web';

export function SpreadThreeLeft({
  profile,
  repos,
  filter,
  visaBatch,
  onVisaBatchChange,
  onFilterChange,
  onSelectRepo,
  uvMode,
}: {
  profile: ResumeProfile;
  repos: GitHubRepo[];
  filter: ProjectFilter;
  visaBatch: number;
  onVisaBatchChange: (next: number) => void;
  onFilterChange: (f: ProjectFilter) => void;
  onSelectRepo: (repo: GitHubRepo) => void;
  uvMode: boolean;
}) {
  const filters: { key: ProjectFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'original', label: 'Original' },
    { key: 'TypeScript', label: 'TS' },
    { key: 'Python', label: 'Python' },
    { key: 'Web', label: 'Web' },
  ];

  const filtered = useMemo(() => {
    return repos.filter((r) => {
      if (filter === 'all') return true;
      if (filter === 'original') return !r.fork;
      if (filter === 'Web') return ['HTML', 'CSS', 'JavaScript'].includes(r.language ?? '');
      return r.language === filter;
    });
  }, [repos, filter]);

  const totalBatches = Math.max(1, Math.ceil(filtered.length / 4));
  const safeBatch = Math.min(visaBatch, totalBatches - 1);
  const leftSlice = filtered.slice(safeBatch * 4, safeBatch * 4 + 2);

  return (
    <PassportPageShell
      side="left"
      pageNo="05"
      sectionTitle="REPOSITORY VISAS"
      hindiTitle="वीज़ा पृष्ठ"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="space-y-3">
        {/* Clean Interactive Visa Filter & Batch Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-0.5 rounded bg-black/5 p-0.5">
            {filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => {
                    onFilterChange(f.key);
                    onVisaBatchChange(0);
                  }}
                  className={`rounded px-2 py-1 text-[9.5px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? uvMode
                        ? 'bg-[#4ff8d2] text-[#0b1734]'
                        : 'bg-[#0b1734] text-[#f2da9c]'
                      : uvMode
                        ? 'text-[#dce5ff] hover:bg-white/10'
                        : 'text-[#39445b] hover:bg-black/5'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {totalBatches > 1 && (
            <div className="flex items-center gap-1 font-mono-tabular text-[9.5px]">
              <button
                type="button"
                onClick={() => onVisaBatchChange(Math.max(0, safeBatch - 1))}
                disabled={safeBatch === 0}
                aria-label="Previous visa batch"
                className="rounded border border-current/25 p-0.5 disabled:opacity-30"
              >
                <ChevronLeft className="h-3 w-3" />
              </button>
              <span className="font-semibold">
                {safeBatch + 1}/{totalBatches}
              </span>
              <button
                type="button"
                onClick={() => onVisaBatchChange(Math.min(totalBatches - 1, safeBatch + 1))}
                disabled={safeBatch >= totalBatches - 1}
                aria-label="Next visa batch"
                className="rounded border border-current/25 p-0.5 disabled:opacity-30"
              >
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>

        {/* Full Country-Style Visa Stickers */}
        {leftSlice.length === 0 ? (
          <div className="flex h-64 items-center justify-center rounded border border-dashed border-current/25 text-center text-xs opacity-65">
            No visas match this filter.
          </div>
        ) : (
          <div className="space-y-4 pt-1">
            {leftSlice.map((repo, idx) => (
              <VisaSticker
                key={repo.id}
                repo={repo}
                index={safeBatch * 4 + idx}
                uvMode={uvMode}
                onClick={() => onSelectRepo(repo)}
              />
            ))}
          </div>
        )}

        <p className="pt-0.5 text-center font-mono-tabular text-[8.5px] tracking-[0.12em] opacity-60">
          TAP ANY VISA STICKER TO INSPECT FULL DOSSIER
        </p>
      </div>
    </PassportPageShell>
  );
}

export function SpreadThreeRight({
  profile,
  repos,
  filter,
  visaBatch,
  onSelectRepo,
  uvMode,
}: {
  profile: ResumeProfile;
  repos: GitHubRepo[];
  filter: ProjectFilter;
  visaBatch: number;
  onSelectRepo: (repo: GitHubRepo) => void;
  uvMode: boolean;
}) {
  const filtered = useMemo(() => {
    return repos.filter((r) => {
      if (filter === 'all') return true;
      if (filter === 'original') return !r.fork;
      if (filter === 'Web') return ['HTML', 'CSS', 'JavaScript'].includes(r.language ?? '');
      return r.language === filter;
    });
  }, [repos, filter]);

  const totalBatches = Math.max(1, Math.ceil(filtered.length / 4));
  const safeBatch = Math.min(visaBatch, totalBatches - 1);
  const rightSlice = filtered.slice(safeBatch * 4 + 2, safeBatch * 4 + 4);

  return (
    <PassportPageShell
      side="right"
      pageNo="06"
      sectionTitle="VISAS · CONTINUED"
      hindiTitle="वीज़ा पृष्ठ"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="flex h-full flex-col justify-between gap-3">
        <p className="font-mono-tabular text-[9px] tracking-[0.12em] opacity-70">
          ISSUANCE SHEET {safeBatch + 1} OF {totalBatches} · {filtered.length} REPOSITORIES
        </p>

        {rightSlice.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center rounded border border-dashed border-current/25 p-6 text-center opacity-60">
            <p className="font-display text-xs tracking-[0.16em]">OPEN VISA SPACE</p>
            <p className="mt-1 text-[10px]">
              Reserved for future shipped repositories by @{profile.handle}.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {rightSlice.map((repo, idx) => (
              <VisaSticker
                key={repo.id}
                repo={repo}
                index={safeBatch * 4 + idx + 2}
                uvMode={uvMode}
                onClick={() => onSelectRepo(repo)}
              />
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-current/15 pt-2 text-[10px]">
          <span className="font-mono-tabular text-[8.5px] opacity-65">
            SOURCE: GITHUB.COM/{profile.handle.toUpperCase()}
          </span>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 font-semibold underline underline-offset-2 ${
              uvMode ? 'text-[#ffd066]' : 'text-[#0b1734]'
            }`}
          >
            All Repos <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </PassportPageShell>
  );
}

/* ---------------- SPREAD 5: OFFICIAL VISA & MILESTONE STAMPS ---------------- */

export function SpreadFourLeft({
  profile,
  stamps,
  uvMode,
}: {
  profile: ResumeProfile;
  stamps: VisaStampType[];
  uvMode: boolean;
}) {
  const coreStamps = stamps.filter((s) => !s.isCustom).slice(0, 6);

  return (
    <PassportPageShell
      side="left"
      pageNo="09"
      sectionTitle="VISAS & MILESTONES"
      hindiTitle="वीज़ा मुहरें"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="space-y-3">
        <p className="font-mono-tabular text-[9px] tracking-[0.12em] opacity-70">
          OFFICIAL ENTRY & MILESTONE INK SEALS · TOGGLE UV LIGHT TO VERIFY
        </p>

        <div className="grid grid-cols-2 place-items-center gap-x-2 gap-y-5 pt-2">
          {coreStamps.map((stamp) => (
            <VisaStamp key={stamp.id} stamp={stamp} uvMode={uvMode} />
          ))}
        </div>
      </div>
    </PassportPageShell>
  );
}

const STAMP_PRESETS: {
  label: string;
  code: string;
  title: string;
  subtitle: string;
  tone: VisaStampType['tone'];
  shape: VisaStampType['shape'];
}[] = [
  {
    label: 'Reviewed',
    code: 'REV · OK',
    title: 'PORTFOLIO REVIEWED',
    subtitle: 'Verified by Visitor',
    tone: 'navy',
    shape: 'round',
  },
  {
    label: 'Shortlisted',
    code: 'HR · PASS',
    title: 'SHORTLISTED',
    subtitle: 'Strong Engineering Fit',
    tone: 'emerald',
    shape: 'oval',
  },
  {
    label: 'Let’s Connect',
    code: 'GOA · MEET',
    title: 'COFFEE CHAT',
    subtitle: 'Collaboration Approved',
    tone: 'saffron',
    shape: 'rect',
  },
  {
    label: 'Impressed',
    code: 'TOP · DEV',
    title: 'ENDORSED',
    subtitle: 'Standout Build Quality',
    tone: 'crimson',
    shape: 'hex',
  },
];

export function SpreadFourRight({
  profile,
  stamps,
  uvMode,
  onAddStamp,
  onRemoveStamp,
}: {
  profile: ResumeProfile;
  stamps: VisaStampType[];
  uvMode: boolean;
  onAddStamp: (stamp: VisaStampType) => void;
  onRemoveStamp: (id: string) => void;
}) {
  const customStamps = stamps.filter((s) => s.isCustom);

  const handlePress = (preset: (typeof STAMP_PRESETS)[number]) => {
    const rotation = Math.floor(Math.random() * 22) - 11;
    onAddStamp({
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      code: preset.code,
      title: preset.title,
      subtitle: preset.subtitle,
      date: formatPassportDate(new Date().toISOString()),
      authority: 'Visitor Endorsement',
      shape: preset.shape,
      tone: preset.tone,
      rotation,
      isCustom: true,
    });
  };

  return (
    <PassportPageShell
      side="right"
      pageNo="10"
      sectionTitle="ENDORSEMENT STAMP PAD"
      hindiTitle="मुहर केंद्र"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="flex h-full flex-col justify-between gap-3">
        <div>
          <p className="font-mono-tabular text-[9px] tracking-[0.12em] opacity-75">
            SELECT AN OFFICIAL SEAL TO STAMP THIS PASSPORT
          </p>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {STAMP_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => handlePress(preset)}
                className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-[10px] font-semibold transition-colors whitespace-nowrap ${
                  uvMode
                    ? 'border-[#4ff8d2]/40 bg-[#4ff8d2]/10 text-[#4ff8d2] hover:bg-[#4ff8d2]/20'
                    : 'border-[#162138]/30 bg-white/75 text-[#0b1734] hover:bg-[#0b1734] hover:text-[#f2da9c]'
                }`}
              >
                <Stamp className="h-3 w-3" />
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`flex-1 rounded border border-dashed p-3 ${
            uvMode ? 'border-[#4ff8d2]/30 bg-black/15' : 'border-[#162138]/25 bg-black/[0.02]'
          }`}
        >
          {customStamps.length === 0 ? (
            <div className="flex h-full min-h-[180px] flex-col items-center justify-center text-center opacity-55">
              <Stamp className="h-7 w-7" />
              <p className="mt-2 font-display text-[11px] tracking-[0.14em]">BLANK VISA PAGE</p>
              <p className="mt-1 text-[10px]">Press any endorsement button above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 place-items-center gap-4 py-2">
              {customStamps.slice(-6).map((stamp) => (
                <VisaStamp
                  key={stamp.id}
                  stamp={stamp}
                  uvMode={uvMode}
                  animateIn
                  onRemove={onRemoveStamp}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </PassportPageShell>
  );
}

/* ---------------- SPREAD 6: MANIFEST LEDGER & CONTACT REGISTRY ---------------- */

export function SpreadFiveLeft({
  profile,
  repos,
  loading,
  error,
  lastSyncedAt,
  isLive,
  onRefresh,
  onSelectRepo,
  uvMode,
}: {
  profile: ResumeProfile;
  repos: GitHubRepo[];
  loading: boolean;
  error: string | null;
  lastSyncedAt: Date | null;
  isLive: boolean;
  onRefresh: () => void;
  onSelectRepo: (repo: GitHubRepo) => void;
  uvMode: boolean;
}) {
  const langStats = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      if (r.fork || !r.language) continue;
      counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((sum, [, n]) => sum + n, 0) || 1;
    const palette = ['#0b1734', '#9c6c24', '#1c5e4a', '#8c2332', '#394c7a'];
    return entries.map(([lang, count], i) => ({
      lang,
      count,
      pct: Math.round((count / total) * 100),
      color: palette[i % palette.length],
    }));
  }, [repos]);

  return (
    <PassportPageShell
      side="left"
      pageNo="11"
      sectionTitle="VISA MANIFEST INDEX"
      hindiTitle="संपूर्ण सूची"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 font-mono-tabular text-[9.5px]">
          <span className="opacity-75">
            {isLive && lastSyncedAt
              ? `SYNCED ${lastSyncedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
              : 'OFFLINE SNAPSHOT'}
          </span>
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className={`inline-flex items-center gap-1 font-bold underline underline-offset-2 disabled:opacity-50 ${
              uvMode ? 'text-[#4ff8d2]' : 'text-[#0b1734]'
            }`}
          >
            <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'SYNCING…' : 'SYNC GITHUB'}
          </button>
        </div>

        {error && (
          <p className="border border-[#8c2332]/40 bg-[#8c2332]/10 px-2.5 py-1.5 text-[10px] text-[#8c2332]">
            {error}
          </p>
        )}

        {langStats.length > 0 && (
          <div className="space-y-1">
            <div className="flex h-2 w-full overflow-hidden rounded-[2px] border border-current/20">
              {langStats.map((s) => (
                <div
                  key={s.lang}
                  style={{ width: `${s.pct}%`, backgroundColor: s.color }}
                  title={`${s.lang}: ${s.pct}%`}
                />
              ))}
            </div>
            <p className="font-mono-tabular text-[9px] opacity-80">
              {langStats.map((s) => `${s.lang} ${s.pct}%`).join(' · ')}
            </p>
          </div>
        )}

        {/* Ruled Passport Manifest Table */}
        <div
          className={`overflow-x-auto border ${
            uvMode ? 'border-[#4ff8d2]/30 bg-white/5' : 'border-[#162138]/24 bg-white/55'
          }`}
        >
          <table className="w-full border-collapse text-left text-[9.5px]">
            <thead>
              <tr
                className={`border-b font-mono-tabular text-[8px] font-bold tracking-[0.1em] ${
                  uvMode
                    ? 'border-[#4ff8d2]/30 bg-[#2a2461] text-[#ffd066]'
                    : 'border-[#162138]/20 bg-[#0b1734] text-[#f2da9c]'
                }`}
              >
                <th className="border-r border-white/15 px-2 py-1.5">VISA</th>
                <th className="border-r border-white/15 px-2 py-1.5">REPOSITORY</th>
                <th className="border-r border-white/15 px-2 py-1.5">LANG</th>
                <th className="px-2 py-1.5 text-right">DATE</th>
              </tr>
            </thead>
            <tbody>
              {repos.map((repo) => (
                <tr
                  key={repo.id}
                  onClick={() => onSelectRepo(repo)}
                  className={`cursor-pointer border-b border-current/12 transition-colors last:border-b-0 ${
                    uvMode ? 'hover:bg-white/10' : 'hover:bg-[#0b1734]/5'
                  }`}
                >
                  <td className="border-r border-current/12 px-2 py-1.5 font-mono-tabular opacity-70">
                    V{String(repo.id).slice(-4)}
                  </td>
                  <td className="max-w-[145px] truncate border-r border-current/12 px-2 py-1.5 font-semibold">
                    {repo.name}
                    {repo.fork ? ' *' : ''}
                  </td>
                  <td className="border-r border-current/12 px-2 py-1.5 font-mono-tabular opacity-85">
                    {repo.language || '—'}
                  </td>
                  <td className="px-2 py-1.5 text-right font-mono-tabular opacity-75 whitespace-nowrap">
                    {new Date(repo.pushed_at).toLocaleDateString('en-IN', {
                      month: 'short',
                      year: '2-digit',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PassportPageShell>
  );
}

export function SpreadFiveRight({
  profile,
  uvMode,
  onPrintResume,
}: {
  profile: ResumeProfile;
  uvMode: boolean;
  onPrintResume: () => void;
}) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Safe no-op
    }
  };

  const sharePassport = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      // Safe no-op
    }
  };

  return (
    <PassportPageShell
      side="right"
      pageNo="12"
      sectionTitle="CONTACT & DECLARATION"
      hindiTitle="संपर्क पत्र"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="flex h-full flex-col justify-between gap-3">
        {/* Structured Official Contact Form Boxes */}
        <section
          className={`border ${
            uvMode ? 'border-[#4ff8d2]/30 bg-white/5' : 'border-[#162138]/24 bg-white/55'
          }`}
        >
          <div
            className={`border-b px-3 py-1.5 font-mono-tabular text-[9px] font-bold tracking-[0.14em] ${
              uvMode
                ? 'border-[#4ff8d2]/25 bg-[#2a2461] text-[#ffd066]'
                : 'border-[#162138]/20 bg-[#0b1734] text-[#f2da9c]'
            }`}
          >
            EMERGENCY & DIRECT COMMUNICATION CHANNELS
          </div>

          <dl className="divide-y divide-current/12 text-[10.5px]">
            <div className="flex items-center justify-between gap-2 px-3 py-2">
              <div className="min-w-0">
                <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">EMAIL</dt>
                <dd className="truncate font-mono-tabular font-semibold">{profile.email}</dd>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="rounded border border-current/25 p-1 hover:bg-current/10"
                >
                  {copiedEmail ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                </button>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  className="rounded border border-current/25 p-1 hover:bg-current/10"
                >
                  <Mail className="h-3 w-3" />
                </a>
              </div>
            </div>

            {profile.phone && (
              <div className="px-3 py-2">
                <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">PHONE</dt>
                <dd className="font-mono-tabular font-semibold">{profile.phone}</dd>
              </div>
            )}

            <div className="flex items-center justify-between gap-2 px-3 py-2">
              <div className="min-w-0">
                <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">GITHUB</dt>
                <dd className="truncate font-mono-tabular font-semibold">
                  github.com/{profile.handle}
                </dd>
              </div>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-bold underline underline-offset-2 shrink-0"
              >
                Open <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="flex items-center justify-between gap-2 px-3 py-2">
              <div className="min-w-0">
                <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">LINKEDIN</dt>
                <dd className="truncate font-semibold">{profile.fullName}</dd>
              </div>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[10px] font-bold underline underline-offset-2 shrink-0"
              >
                Connect <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="px-3 py-2">
              <dt className="text-[7px] font-semibold tracking-[0.12em] opacity-60">
                REGISTERED ADDRESS / JURISDICTION
              </dt>
              <dd className="font-semibold">{profile.placeOfBase}</dd>
            </div>
          </dl>
        </section>

        {/* Official Exit Declaration & Actions */}
        <section className="space-y-2.5 border border-current/20 bg-white/45 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono-tabular text-[8px] font-bold tracking-[0.14em] opacity-70">
              OFFICIAL EXPORT & SHARE
            </span>
            <span className="rounded border border-dashed border-[#1c3568]/50 px-1.5 py-0.5 font-mono-tabular text-[7px] font-bold text-[#1c3568]">
              CLEARANCE OK
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onPrintResume}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded px-3.5 py-2 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                uvMode
                  ? 'bg-[#ffd066] text-[#0b1734] hover:bg-[#ffe094]'
                  : 'bg-[#0b1734] text-[#f2da9c] hover:bg-[#14254f]'
              }`}
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save Resume
            </button>
            <button
              type="button"
              onClick={sharePassport}
              className={`inline-flex items-center justify-center gap-1.5 rounded border px-3 py-2 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                uvMode
                  ? 'border-[#4ff8d2]/50 text-[#4ff8d2] hover:bg-[#4ff8d2]/10'
                  : 'border-[#162138]/30 text-[#0b1734] hover:bg-black/5'
              }`}
            >
              {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedLink ? 'Copied' : 'Share'}
            </button>
          </div>
        </section>
      </div>
    </PassportPageShell>
  );
}
