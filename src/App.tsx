import { useEffect, useState } from 'react';
import { ExportModal } from './components/ExportModal';
import { PassportBook } from './components/PassportBook';
import { PrintPassportBooklet } from './components/PrintPassportBooklet';
import { PrintResume } from './components/PrintResume';
import { ProjectModal } from './components/ProjectModal';
import { ResumeEditorDrawer } from './components/ResumeEditorDrawer';
import { TopBar } from './components/TopBar';
import { DEFAULT_PROFILE, INITIAL_STAMPS, PASSPORT_ASSETS } from './data/defaultProfile';
import { useGitHubData } from './hooks/useGitHubData';
import {
  GitHubRepo,
  PortraitSource,
  ResumeProfile,
  SpreadIndex,
  VisaStamp,
} from './types/passport';

const PROFILE_STORAGE_KEY = 'builder_passport_profile_v1';
const STAMPS_STORAGE_KEY = 'builder_passport_stamps_v1';

function loadSavedProfile(): ResumeProfile {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...(JSON.parse(raw) as Partial<ResumeProfile>) };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function loadSavedStamps(): VisaStamp[] {
  try {
    const raw = localStorage.getItem(STAMPS_STORAGE_KEY);
    if (!raw) return INITIAL_STAMPS;
    const parsed = JSON.parse(raw) as VisaStamp[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_STAMPS;
  } catch {
    return INITIAL_STAMPS;
  }
}

export default function App() {
  const [profile, setProfile] = useState<ResumeProfile>(loadSavedProfile);
  const [stamps, setStamps] = useState<VisaStamp[]>(loadSavedStamps);
  const [currentSpread, setCurrentSpread] = useState<SpreadIndex>(0);
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  const { user, repos, repoLanguages, loading, error, lastSyncedAt, isLive, refresh } =
    useGitHubData(profile.handle);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STAMPS_STORAGE_KEY, JSON.stringify(stamps));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [stamps]);

  const handleAddStamp = (stamp: VisaStamp) => {
    setStamps((prev) => [...prev, stamp]);
    setCurrentSpread(5);
  };

  const handleRemoveStamp = (id: string) => {
    setStamps((prev) => prev.filter((s) => s.id !== id));
  };

  const handlePortraitChange = (portraitSource: PortraitSource) => {
    setProfile((prev) => ({ ...prev, portraitSource }));
  };

  const handleUploadPortrait = (dataUrl: string) => {
    setProfile((prev) => ({
      ...prev,
      portraitSource: 'custom',
      customPortraitDataUrl: dataUrl,
    }));
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignored
    }
  };

  const triggerPrint = (mode: 'passport' | 'ats') => {
    document.body.setAttribute('data-print-mode', mode);
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  return (
    <>
      <div className="screen-passport-only relative flex min-h-screen flex-col bg-[#0b0e14] text-[#f4f1ea]">
        {/* Studio Slate / Leather Desk Surface Backdrop */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <img
            src={PASSPORT_ASSETS.deskBackdrop}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(19,29,52,0.28),rgba(8,11,17,0.88)_75%)]" />
        </div>

        <TopBar
          currentSpread={currentSpread}
          onNavigate={setCurrentSpread}
          onOpenEditor={() => setEditorOpen(true)}
          fullName={profile.fullName}
        />

        <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-8 md:px-8 md:py-10">
          {currentSpread === 0 && (
            <div className="mb-6 max-w-xl text-center">
              <p className="font-mono-tabular text-[11px] tracking-[0.2em] text-[#d6b267]">
                {profile.originTag} · @{profile.handle} · AIEM COMPUTER ENGINEERING
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[0.06em] text-[#f4f1ea] [text-wrap:balance] md:text-3xl">
                Official Developer Builder Passport
              </h2>
            </div>
          )}

          <PassportBook
            currentSpread={currentSpread}
            onSpreadChange={setCurrentSpread}
            profile={profile}
            ghUser={user}
            repos={repos}
            repoLanguages={repoLanguages}
            loading={loading}
            error={error}
            lastSyncedAt={lastSyncedAt}
            isLive={isLive}
            onRefreshGitHub={refresh}
            stamps={stamps}
            onAddStamp={handleAddStamp}
            onRemoveStamp={handleRemoveStamp}
            onSelectRepo={setSelectedRepo}
            onOpenEditor={() => setEditorOpen(true)}
            onPortraitChange={handlePortraitChange}
            onUploadPortrait={handleUploadPortrait}
            onPrintResume={() => setExportOpen(true)}
            onOpenExport={() => setExportOpen(true)}
          />

          <p className="mt-5 text-center text-[11px] text-[#9aa5bd]">
            Use arrow keys or bottom tabs to flip pages · Click any visa sticker to inspect its
            dossier · Click Export for animated HTML or PDF
          </p>
        </main>

        <ProjectModal
          repo={selectedRepo}
          onClose={() => setSelectedRepo(null)}
          onStampProject={handleAddStamp}
        />

        <ResumeEditorDrawer
          open={editorOpen}
          profile={profile}
          onClose={() => setEditorOpen(false)}
          onSave={setProfile}
          onReset={handleResetProfile}
        />

        <ExportModal
          open={exportOpen}
          onClose={() => setExportOpen(false)}
          profile={profile}
          ghUser={user}
          repos={repos}
          repoLanguages={repoLanguages}
          onPrintPassportPdf={() => triggerPrint('passport')}
          onPrintAtsResume={() => triggerPrint('ats')}
        />
      </div>

      <PrintPassportBooklet
        profile={profile}
        ghUser={user}
        repos={repos}
        repoLanguages={repoLanguages}
      />
      <PrintResume profile={profile} repos={repos} />
    </>
  );
}
