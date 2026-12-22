import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ScanEye } from 'lucide-react';
import {
  GitHubRepo,
  GitHubUser,
  PortraitSource,
  RepoLanguageMap,
  ResumeProfile,
  SpreadIndex,
  VisaStamp,
} from '../types/passport';
import { DevAndAppsStampPage, LanguageExperienceStampPage } from './ExperienceStampPages';
import { PassportBackCover, PassportFrontCover } from './PassportCover';
import {
  SpreadFiveLeft,
  SpreadFiveRight,
  SpreadFourLeft,
  SpreadFourRight,
  SpreadOneLeft,
  SpreadOneRight,
  SpreadThreeLeft,
  SpreadThreeRight,
  SpreadTwoLeft,
  SpreadTwoRight,
} from './PassportPages';

interface PassportBookProps {
  currentSpread: SpreadIndex;
  onSpreadChange: (spread: SpreadIndex) => void;
  profile: ResumeProfile;
  ghUser: GitHubUser;
  repos: GitHubRepo[];
  repoLanguages: RepoLanguageMap;
  loading: boolean;
  error: string | null;
  lastSyncedAt: Date | null;
  isLive: boolean;
  onRefreshGitHub: () => void;
  stamps: VisaStamp[];
  onAddStamp: (stamp: VisaStamp) => void;
  onRemoveStamp: (id: string) => void;
  onSelectRepo: (repo: GitHubRepo) => void;
  onOpenEditor: () => void;
  onPortraitChange: (src: PortraitSource) => void;
  onUploadPortrait: (dataUrl: string) => void;
  onPrintResume: () => void;
  onOpenExport: () => void;
}

const SPREAD_LABELS: { spread: SpreadIndex; label: string }[] = [
  { spread: 0, label: 'Cover' },
  { spread: 1, label: '01 Bio' },
  { spread: 2, label: '02 Resume' },
  { spread: 3, label: '03 Projects' },
  { spread: 4, label: '04 Skills' },
  { spread: 5, label: '05 Stamps' },
  { spread: 6, label: '06 Ledger' },
  { spread: 7, label: 'Back' },
];

interface FlipState {
  from: SpreadIndex;
  to: SpreadIndex;
  direction: 'next' | 'prev';
}

const FLIP_DURATION_MS = 640;

export function PassportBook({
  currentSpread,
  onSpreadChange,
  profile,
  ghUser,
  repos,
  repoLanguages,
  loading,
  error,
  lastSyncedAt,
  isLive,
  onRefreshGitHub,
  stamps,
  onAddStamp,
  onRemoveStamp,
  onSelectRepo,
  onOpenEditor,
  onPortraitChange,
  onUploadPortrait,
  onPrintResume,
  onOpenExport,
}: PassportBookProps) {
  const [uvMode, setUvMode] = useState(false);
  const [projectFilter, setProjectFilter] = useState<
    'all' | 'original' | 'TypeScript' | 'Python' | 'Web'
  >('all');
  const [visaBatch, setVisaBatch] = useState(0);
  const [flip, setFlip] = useState<FlipState | null>(null);
  const [mobileSide, setMobileSide] = useState<'left' | 'right'>('right');
  const flipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const goTo = (next: SpreadIndex) => {
    if (next === currentSpread) return;

    const isInteriorFlip =
      currentSpread >= 1 && currentSpread <= 6 && next >= 1 && next <= 6;

    if (flipTimerRef.current) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }

    if (isInteriorFlip) {
      const direction = next > currentSpread ? 'next' : 'prev';
      setFlip({ from: currentSpread, to: next, direction });
      onSpreadChange(next);
      setMobileSide(next === 1 ? 'right' : 'left');
      flipTimerRef.current = window.setTimeout(() => {
        setFlip(null);
        flipTimerRef.current = null;
      }, FLIP_DURATION_MS);
    } else {
      setFlip(null);
      onSpreadChange(next);
      setMobileSide(next === 1 ? 'right' : 'left');
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && currentSpread < 7) {
        goTo((currentSpread + 1) as SpreadIndex);
      } else if (e.key === 'ArrowLeft' && currentSpread > 0) {
        goTo((currentSpread - 1) as SpreadIndex);
      } else if (e.key === 'Home') {
        goTo(0);
      } else if (e.key === 'End') {
        goTo(7);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const renderLeftPage = (spread: SpreadIndex) => {
    switch (spread) {
      case 1:
        return (
          <SpreadOneLeft profile={profile} uvMode={uvMode} onOpenEditor={onOpenEditor} />
        );
      case 2:
        return <SpreadTwoLeft profile={profile} uvMode={uvMode} />;
      case 3:
        return (
          <SpreadThreeLeft
            profile={profile}
            repos={repos}
            filter={projectFilter}
            visaBatch={visaBatch}
            onVisaBatchChange={setVisaBatch}
            onFilterChange={setProjectFilter}
            onSelectRepo={onSelectRepo}
            uvMode={uvMode}
          />
        );
      case 4:
        return (
          <LanguageExperienceStampPage
            profile={profile}
            repos={repos}
            repoLanguages={repoLanguages}
            uvMode={uvMode}
          />
        );
      case 5:
        return <SpreadFourLeft profile={profile} stamps={stamps} uvMode={uvMode} />;
      case 6:
        return (
          <SpreadFiveLeft
            profile={profile}
            repos={repos}
            loading={loading}
            error={error}
            lastSyncedAt={lastSyncedAt}
            isLive={isLive}
            onRefresh={onRefreshGitHub}
            onSelectRepo={onSelectRepo}
            uvMode={uvMode}
          />
        );
      default:
        return null;
    }
  };

  const renderRightPage = (spread: SpreadIndex) => {
    switch (spread) {
      case 1:
        return (
          <SpreadOneRight
            profile={profile}
            ghUser={ghUser}
            uvMode={uvMode}
            onPortraitChange={onPortraitChange}
            onUploadPortrait={onUploadPortrait}
          />
        );
      case 2:
        return (
          <SpreadTwoRight profile={profile} uvMode={uvMode} onOpenEditor={onOpenEditor} />
        );
      case 3:
        return (
          <SpreadThreeRight
            profile={profile}
            repos={repos}
            filter={projectFilter}
            visaBatch={visaBatch}
            onSelectRepo={onSelectRepo}
            uvMode={uvMode}
          />
        );
      case 4:
        return (
          <DevAndAppsStampPage
            profile={profile}
            repos={repos}
            onSelectRepo={onSelectRepo}
            uvMode={uvMode}
          />
        );
      case 5:
        return (
          <SpreadFourRight
            profile={profile}
            stamps={stamps}
            uvMode={uvMode}
            onAddStamp={onAddStamp}
            onRemoveStamp={onRemoveStamp}
          />
        );
      case 6:
        return (
          <SpreadFiveRight
            profile={profile}
            uvMode={uvMode}
            onPrintResume={onPrintResume}
          />
        );
      default:
        return null;
    }
  };

  const pageLabels =
    currentSpread === 1
      ? ['01 Preamble', '02 Bio-Data']
      : currentSpread === 2
        ? ['03 Academics', '04 Experience']
        : currentSpread === 3
          ? ['05 Featured', '06 Directory']
          : currentSpread === 4
            ? ['07 Languages', '08 Dev & Apps']
            : currentSpread === 5
              ? ['09 Visas', '10 Stamp Pad']
              : ['11 Ledger', '12 Contact'];

  // Determine static underlying left/right pages during a 3D hinged leaf flip
  const baseLeftSpread = flip
    ? flip.direction === 'next'
      ? flip.from
      : flip.to
    : currentSpread;

  const baseRightSpread = flip
    ? flip.direction === 'next'
      ? flip.to
      : flip.from
    : currentSpread;

  return (
    <div className="flex w-full flex-col items-center gap-6">
      {/* Main Interactive Book Stage */}
      <div className="passport-stage relative flex w-full max-w-[1100px] items-center justify-center">
        {/* Previous Floating Arrow (Desktop) */}
        {currentSpread > 0 && (
          <button
            type="button"
            onClick={() => goTo((currentSpread - 1) as SpreadIndex)}
            aria-label="Previous passport page"
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#d6b267]/35 bg-[#0b1734]/80 text-[#f2da9c] shadow-lg backdrop-blur transition-colors hover:bg-[#d6b267] hover:text-[#0b1734] lg:mr-5 lg:flex shrink-0"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        {/* Active Spread Frame */}
        <div className="w-full">
          {currentSpread === 0 ? (
            <div className="passport-cover-transition">
              <PassportFrontCover
                profile={profile}
                onOpen={() => goTo(1)}
                totalRepos={ghUser.public_repos}
              />
            </div>
          ) : currentSpread === 7 ? (
            <div className="passport-cover-transition">
              <PassportBackCover
                profile={profile}
                onReturnFront={() => goTo(0)}
                onFlipBack={() => goTo(6)}
              />
            </div>
          ) : (
            <div className="mx-auto w-full max-w-[940px]">
              {/* Mobile single-page toggle bar */}
              <div className="mb-3 flex items-center justify-center gap-1 rounded-lg bg-[#0b1734]/75 p-1 lg:hidden">
                <button
                  type="button"
                  onClick={() => setMobileSide('left')}
                  className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    mobileSide === 'left'
                      ? 'bg-[#d6b267] text-[#0b1734]'
                      : 'text-[#d4dae8] hover:text-white'
                  }`}
                >
                  {pageLabels[0]}
                </button>
                <button
                  type="button"
                  onClick={() => setMobileSide('right')}
                  className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    mobileSide === 'right'
                      ? 'bg-[#d6b267] text-[#0b1734]'
                      : 'text-[#d4dae8] hover:text-white'
                  }`}
                >
                  {pageLabels[1]}
                </button>
              </div>

              {/* Open Leather Passport Outer Jacket + True 3D Hinged Leaf Flip */}
              <div
                className="passport-cover-transition relative rounded-[16px] bg-[#0b1734] p-2.5 sm:p-3.5"
                style={{
                  boxShadow:
                    '0 32px 72px -18px rgba(0,0,0,0.85), inset 0 0 0 1px rgba(214,178,103,0.38)',
                  perspective: '2200px',
                }}
              >
                <div className="relative grid grid-cols-1 overflow-visible rounded-[10px] lg:h-[600px] lg:grid-cols-2">
                  {/* Left Static Page */}
                  <div
                    className={`relative h-[560px] lg:h-full ${
                      mobileSide === 'left' ? 'block' : 'hidden lg:block'
                    }`}
                  >
                    {renderLeftPage(baseLeftSpread)}

                    {/* Clickable Bottom-Left Page Turn Corner (Desktop) */}
                    {currentSpread > 0 && !flip && (
                      <button
                        type="button"
                        onClick={() => goTo((currentSpread - 1) as SpreadIndex)}
                        aria-label="Turn to previous page"
                        title="Previous page"
                        className="group absolute bottom-0 left-0 z-30 hidden h-12 w-12 items-end justify-start overflow-hidden rounded-bl-[10px] lg:flex"
                      >
                        <span className="block h-full w-full bg-gradient-to-tr from-[#0b1734]/22 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                        <ChevronLeft className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 text-[#162138]/55 transition-transform group-hover:-translate-x-0.5 group-hover:text-[#0b1734]" />
                      </button>
                    )}
                  </div>

                  {/* Right Static Page */}
                  <div
                    className={`relative h-[560px] lg:h-full ${
                      mobileSide === 'right' ? 'block' : 'hidden lg:block'
                    }`}
                  >
                    {renderRightPage(baseRightSpread)}

                    {/* Clickable Bottom-Right Page Turn Corner (Desktop) */}
                    {currentSpread < 7 && !flip && (
                      <button
                        type="button"
                        onClick={() => goTo((currentSpread + 1) as SpreadIndex)}
                        aria-label="Turn to next page"
                        title="Next page"
                        className="group absolute bottom-0 right-0 z-30 hidden h-12 w-12 items-end justify-end overflow-hidden rounded-br-[10px] lg:flex"
                      >
                        <span className="block h-full w-full bg-gradient-to-tl from-[#0b1734]/22 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                        <ChevronRight className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 text-[#162138]/55 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0b1734]" />
                      </button>
                    )}
                  </div>

                  {/* Physical 3D Hinged Flipping Leaf Overlay (Desktop) */}
                  {flip && (
                    <div
                      key={`${flip.from}-${flip.to}`}
                      className={`pointer-events-none absolute inset-y-0 z-40 hidden w-1/2 lg:block ${
                        flip.direction === 'next'
                          ? 'left-1/2 passport-flip-leaf-next'
                          : 'left-0 passport-flip-leaf-prev'
                      }`}
                    >
                      {flip.direction === 'next' ? (
                        <>
                          {/* Front of flipping right leaf = outgoing right page */}
                          <div className="flip-face absolute inset-0 overflow-hidden rounded-r-[10px] shadow-[-12px_0_28px_rgba(0,0,0,0.28)]">
                            {renderRightPage(flip.from)}
                            <div className="absolute inset-0 bg-gradient-to-l from-black/10 via-transparent to-black/18" />
                          </div>
                          {/* Back of flipping leaf = incoming left page */}
                          <div className="flip-face flip-face-back absolute inset-0 overflow-hidden rounded-l-[10px] shadow-[12px_0_28px_rgba(0,0,0,0.28)]">
                            {renderLeftPage(flip.to)}
                            <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/18" />
                          </div>
                        </>
                      ) : (
                        <>
                          {/* Front of flipping left leaf = outgoing left page */}
                          <div className="flip-face absolute inset-0 overflow-hidden rounded-l-[10px] shadow-[12px_0_28px_rgba(0,0,0,0.28)]">
                            {renderLeftPage(flip.from)}
                            <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-black/18" />
                          </div>
                          {/* Back of flipping leaf = incoming right page */}
                          <div className="flip-face flip-face-back absolute inset-0 overflow-hidden rounded-r-[10px] shadow-[-12px_0_28px_rgba(0,0,0,0.28)]">
                            {renderRightPage(flip.to)}
                            <div className="absolute inset-0 bg-gradient-to-l from-black/10 via-transparent to-black/18" />
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* Center Binding Stitch Line (Desktop) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-4 left-1/2 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#162138]/40 to-transparent lg:block"
                />
              </div>
            </div>
          )}
        </div>

        {/* Next Floating Arrow (Desktop) */}
        {currentSpread < 7 && (
          <button
            type="button"
            onClick={() => goTo((currentSpread + 1) as SpreadIndex)}
            aria-label="Next passport page"
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-[#d6b267]/35 bg-[#0b1734]/80 text-[#f2da9c] shadow-lg backdrop-blur transition-colors hover:bg-[#d6b267] hover:text-[#0b1734] lg:ml-5 lg:flex shrink-0"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Bottom Passport Spread Toolbar */}
      <div className="flex w-full max-w-[940px] flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0b0e14]/75 px-4 py-2.5 backdrop-blur-md">
        {/* Spread Pagination Buttons */}
        <div className="flex flex-wrap items-center gap-1">
          {SPREAD_LABELS.map((item) => {
            const active = currentSpread === item.spread;
            return (
              <button
                key={item.spread}
                type="button"
                onClick={() => goTo(item.spread)}
                className={`rounded px-2.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#d6b267] font-semibold text-[#0b1734]'
                    : 'text-[#c2c7d4] hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* UV Inspection Mode + Share/Export + Mobile Prev/Next */}
        <div className="flex items-center gap-2 shrink-0">
          {currentSpread >= 1 && currentSpread <= 6 && (
            <button
              type="button"
              onClick={() => setUvMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                uvMode
                  ? 'border-[#4ff8d2] bg-[#4ff8d2]/15 text-[#4ff8d2]'
                  : 'border-white/20 text-[#d4dae8] hover:border-[#d6b267]/60 hover:text-[#f2da9c]'
              }`}
            >
              <ScanEye className="h-3.5 w-3.5" />
              {uvMode ? 'UV Light: On' : 'UV Light'}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenExport}
            className="inline-flex items-center gap-1.5 rounded border border-[#d6b267]/50 bg-[#d6b267]/15 px-3 py-1.5 text-[11px] font-semibold text-[#f2da9c] transition-colors hover:bg-[#d6b267] hover:text-[#0b1734] whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            Export
          </button>

          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => goTo(Math.max(0, currentSpread - 1) as SpreadIndex)}
              disabled={currentSpread === 0}
              aria-label="Previous spread"
              className="rounded border border-white/20 p-1.5 text-white disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(Math.min(7, currentSpread + 1) as SpreadIndex)}
              disabled={currentSpread === 7}
              aria-label="Next spread"
              className="rounded border border-white/20 p-1.5 text-white disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
