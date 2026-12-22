import { MouseEvent, useState } from 'react';
import { PASSPORT_ASSETS } from '../data/defaultProfile';
import { ResumeProfile } from '../types/passport';

interface PassportCoverProps {
  profile: ResumeProfile;
  onOpen: () => void;
  totalRepos: number;
}

function EPassportChip({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 26"
      fill="none"
      aria-label="Digital Developer Passport Chip Symbol"
      className={className}
    >
      <rect x="1.5" y="1.5" width="41" height="23" rx="2.5" stroke="currentColor" strokeWidth="2" />
      <line x1="1.5" y1="13" x2="15" y2="13" stroke="currentColor" strokeWidth="2" />
      <line x1="29" y1="13" x2="42.5" y2="13" stroke="currentColor" strokeWidth="2" />
      <circle cx="22" cy="13" r="6.8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function PassportFrontCover({ profile, onOpen, totalRepos }: PassportCoverProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35, hovered: false });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35, hovered: false });
  };

  return (
    <div className="passport-stage flex w-full items-center justify-center">
      <button
        type="button"
        onClick={onOpen}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label="Open Diwyesh Nerkar Builder Passport"
        className="group relative aspect-[3/4.25] w-full max-w-[390px] rounded-l-[6px] rounded-r-[18px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2da9c]"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.hovered
            ? 'transform 90ms ease-out'
            : 'transform 600ms cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: tilt.hovered
            ? '0 34px 70px -18px rgba(0,0,0,0.85), -6px 0 18px rgba(0,0,0,0.5), 14px 12px 0 -4px #ebe4d2, 17px 14px 0 -4px #09132c'
            : '0 26px 56px -16px rgba(0,0,0,0.8), -5px 0 14px rgba(0,0,0,0.5), 10px 8px 0 -3px #ebe4d2, 13px 10px 0 -3px #09132c',
        }}
      >
        {/* Leatherette Base Texture */}
        <div className="absolute inset-0 overflow-hidden rounded-l-[6px] rounded-r-[18px] bg-[#0b1734]">
          <img
            src={PASSPORT_ASSETS.coverTexture}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-85"
          />
          {/* Deep midnight indigo royal tint matching Indian passport aesthetic */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b1838]/72 via-[#091532]/62 to-[#050c1f]/88" />

          {/* Dynamic Specular Gold Foil Glint */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.hovered ? 0.42 : 0.16,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(242,218,156,0.38) 0%, rgba(214,178,103,0.12) 28%, transparent 62%)`,
            }}
          />

          {/* Book Spine Crease */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/65 via-white/8 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-[22px] w-px bg-black/45 shadow-[1px_0_0_rgba(242,218,156,0.12)]" />
        </div>

        {/* Gold Foil Embossed Inner Frame */}
        <div className="pointer-events-none absolute inset-[14px] left-[28px] rounded-r-[10px] border border-[#d6b267]/50" />
        <div className="pointer-events-none absolute inset-[19px] left-[33px] rounded-r-[7px] border border-[#d6b267]/25" />

        {/* Subtle Tricolor Heritage Hairline at Very Top Inside Frame */}
        <div className="pointer-events-none absolute left-[46px] right-[32px] top-[28px] flex h-[2px] overflow-hidden opacity-70">
          <span className="h-full flex-1 bg-[#e38f3d]" />
          <span className="h-full flex-1 bg-[#f4f1ea]" />
          <span className="h-full flex-1 bg-[#2c8a56]" />
        </div>

        {/* Official Embossed Cover Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-between py-10 pl-10 pr-7 text-center">
          {/* Top Bilingual Title Block */}
          <div className="w-full space-y-1.5 pt-2">
            <p className="font-devanagari text-xl font-semibold tracking-[0.06em] gold-foil-text md:text-[22px]">
              बिल्डर पासपोर्ट
            </p>
            <h1 className="font-display text-[22px] font-bold tracking-[0.18em] gold-foil-text md:text-[26px]">
              BUILDER PASSPORT
            </h1>
            <div className="mx-auto flex max-w-[260px] items-center gap-2.5 pt-1">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d6b267]/65" />
              <span className="font-devanagari text-[11px] font-medium tracking-[0.1em] text-[#e8cf91]/90">
                भारतीय मूल के डेवलपर
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d6b267]/65" />
            </div>
          </div>

          {/* Center Gold-Foil Emblem (Indian Lotus + 24-Spoke Chakra + Circuit Shield) */}
          <div className="relative flex flex-col items-center justify-center py-2">
            <div className="relative h-44 w-44 md:h-48 md:w-48">
              <img
                src={PASSPORT_ASSETS.indiaEmblem}
                alt="Gold foil embossed Indian-origin developer crest featuring a 24-spoke chakra wheel and circuit shield"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-contain mix-blend-lighten contrast-125 brightness-110 transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-2 font-devanagari text-[11px] font-medium tracking-[0.14em] text-[#e8cf91]/90">
              कोड · निर्माण · समर्पण
            </p>
          </div>

          {/* Lower Holder Identification Block */}
          <div className="w-full space-y-2 pb-1">
            <p className="font-display text-sm font-semibold tracking-[0.22em] gold-foil-text md:text-[15px]">
              REPUBLIC OF CODE · INDIA
            </p>
            <p className="font-display text-[17px] font-bold tracking-[0.14em] text-[#f2da9c]">
              {profile.fullName.toUpperCase()}
            </p>
            <p className="font-mono-tabular text-[11px] tracking-[0.16em] text-[#d6b267]/85">
              @{profile.handle.toUpperCase()} · {profile.originTag} · {totalRepos} REPOS
            </p>

            {/* e-Passport Biometric Chip Glyph */}
            <div className="flex flex-col items-center gap-2 pt-3">
              <EPassportChip className="h-6 w-10 text-[#d6b267]/90 transition-colors group-hover:text-[#f2da9c]" />
              <span className="font-mono-tabular text-[10px] tracking-[0.18em] text-[#d6b267]/70 transition-colors group-hover:text-[#f2da9c]">
                CLICK TO OPEN
              </span>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}

interface PassportBackCoverProps {
  profile: ResumeProfile;
  onReturnFront: () => void;
  onFlipBack: () => void;
}

export function PassportBackCover({ profile, onReturnFront, onFlipBack }: PassportBackCoverProps) {
  return (
    <div className="passport-stage flex w-full items-center justify-center">
      <div
        className="relative aspect-[3/4.25] w-full max-w-[390px] overflow-hidden rounded-l-[18px] rounded-r-[6px] bg-[#0b1734]"
        style={{
          boxShadow:
            '0 26px 56px -16px rgba(0,0,0,0.8), 6px 0 14px rgba(0,0,0,0.5), -10px 8px 0 -3px #ebe4d2, -13px 10px 0 -3px #09132c',
        }}
      >
        <img
          src={PASSPORT_ASSETS.coverTexture}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-bl from-[#0b1838]/78 via-[#08122b]/70 to-[#040a1a]/92" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/65 via-white/8 to-transparent" />
        <div className="pointer-events-none absolute inset-[14px] right-[28px] rounded-l-[10px] border border-[#d6b267]/40" />

        <div className="relative z-10 flex h-full flex-col items-center justify-between py-12 pl-7 pr-11 text-center">
          <div className="space-y-1.5">
            <p className="font-devanagari text-sm tracking-[0.14em] text-[#d6b267]/85">
              आधिकारिक बिल्डर दस्तावेज़
            </p>
            <p className="font-display text-xs tracking-[0.22em] text-[#d6b267]/75">
              OFFICIAL DEVELOPER PORTFOLIO
            </p>
          </div>

          <div className="space-y-4">
            <img
              src={PASSPORT_ASSETS.indiaEmblem}
              alt="Embossed developer crest"
              referrerPolicy="no-referrer"
              className="mx-auto h-24 w-24 rounded-full object-contain opacity-45 mix-blend-lighten grayscale-[20%]"
            />
            <div className="space-y-1">
              <p className="font-mono-tabular text-xs tracking-[0.18em] text-[#f2da9c]/90">
                DOC NO. {profile.passportNo}
              </p>
              <p className="font-mono-tabular text-[11px] tracking-[0.14em] text-[#d6b267]/70">
                ISSUED AT {profile.issuingAuthority}
              </p>
            </div>
            <p className="mx-auto max-w-[260px] text-xs leading-relaxed text-[#c9d0de]/80">
              This interactive portfolio document is styled after an official passport for
              presentation purposes. It is not a government-issued travel document.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="flex h-8 items-end gap-[2px] opacity-75" aria-hidden="true">
              {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 3, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2].map((w, i) => (
                <span
                  key={i}
                  className="bg-[#d6b267]"
                  style={{ width: `${w * 2}px`, height: i % 5 === 0 ? '100%' : '82%' }}
                />
              ))}
            </div>
            <p className="font-mono-tabular text-[10px] tracking-[0.22em] text-[#d6b267]/75">
              IN · MRDCODDER · 22CO73
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onFlipBack}
                className="rounded-md border border-[#d6b267]/45 px-3.5 py-1.5 text-xs font-medium text-[#f2da9c] transition-colors hover:bg-[#d6b267]/15 whitespace-nowrap"
              >
                Reopen Last Page
              </button>
              <button
                type="button"
                onClick={onReturnFront}
                className="rounded-md bg-[#d6b267] px-3.5 py-1.5 text-xs font-semibold text-[#0b1734] transition-colors hover:bg-[#e5c67f] whitespace-nowrap"
              >
                Front Cover
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
