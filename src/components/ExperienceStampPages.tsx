import { useMemo } from 'react';
import { PROJECT_DOSSIERS } from '../data/defaultProfile';
import {
  GitHubRepo,
  RepoLanguageMap,
  ResumeProfile,
  StampShape,
  StampTone,
} from '../types/passport';
import { PassportPageShell } from './PassportPages';

interface StampTileProps {
  code: string;
  title: string;
  metric: string;
  subtitle: string;
  footer: string;
  shape: StampShape;
  tone: StampTone;
  rotation: number;
  uvMode: boolean;
  onClick?: () => void;
}

const TONE_MAP: Record<StampTone, { normal: string; uv: string }> = {
  navy: {
    normal: 'text-[#1c3568] border-[#1c3568]',
    uv: 'text-[#4ff8d2] border-[#4ff8d2] drop-shadow-[0_0_8px_rgba(79,248,210,0.75)]',
  },
  crimson: {
    normal: 'text-[#8c2332] border-[#8c2332]',
    uv: 'text-[#ff78a5] border-[#ff78a5] drop-shadow-[0_0_8px_rgba(255,120,165,0.75)]',
  },
  emerald: {
    normal: 'text-[#1c5e4a] border-[#1c5e4a]',
    uv: 'text-[#7dffb3] border-[#7dffb3] drop-shadow-[0_0_8px_rgba(125,255,179,0.75)]',
  },
  saffron: {
    normal: 'text-[#9e5214] border-[#9e5214]',
    uv: 'text-[#ffd066] border-[#ffd066] drop-shadow-[0_0_8px_rgba(255,208,102,0.75)]',
  },
  indigo: {
    normal: 'text-[#39306b] border-[#39306b]',
    uv: 'text-[#9cb8ff] border-[#9cb8ff] drop-shadow-[0_0_8px_rgba(156,184,255,0.75)]',
  },
};

function InkStampTile({
  code,
  title,
  metric,
  subtitle,
  footer,
  shape,
  tone,
  rotation,
  uvMode,
  onClick,
}: StampTileProps) {
  const toneClass = uvMode ? TONE_MAP[tone].uv : TONE_MAP[tone].normal;
  const shapeClass =
    shape === 'round'
      ? 'h-[116px] w-[116px] rounded-full border-2 border-dashed'
      : shape === 'oval'
        ? 'h-[98px] w-[144px] rounded-[999px] border-2'
        : shape === 'hex'
          ? 'min-h-[96px] w-[142px] rounded-md border-2 border-double'
          : 'min-h-[94px] w-[142px] rounded-sm border-2';

  const innerClass =
    shape === 'round'
      ? 'rounded-full border border-solid'
      : shape === 'oval'
        ? 'rounded-[999px] border border-dashed'
        : 'rounded-[2px] border border-dotted';

  const content = (
    <div
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`relative flex flex-col items-center justify-center px-2 py-2 text-center transition-transform duration-200 ${shapeClass} ${toneClass} ${
        uvMode ? 'opacity-95' : 'opacity-85 mix-blend-multiply'
      } ${onClick ? 'cursor-pointer hover:scale-[1.06] hover:opacity-100' : ''}`}
    >
      <div className={`pointer-events-none absolute inset-[3px] border-current opacity-55 ${innerClass}`} />
      <span className="font-mono-tabular text-[8.5px] font-semibold tracking-[0.14em]">
        {code}
      </span>
      <span className="mt-0.5 font-display text-[10.5px] font-bold leading-tight tracking-[0.06em]">
        {title}
      </span>
      <span className="mt-0.5 font-mono-tabular text-[12px] font-bold leading-none">
        {metric}
      </span>
      <span className="mt-0.5 text-[8.5px] font-medium leading-tight opacity-90">
        {subtitle}
      </span>
      <span className="mt-1 border-t border-current/40 pt-0.5 font-mono-tabular text-[7.5px] tracking-[0.08em] opacity-85">
        {footer}
      </span>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="flex items-center justify-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b1734]"
        title={`Inspect ${title} dossier`}
      >
        {content}
      </button>
    );
  }

  return <div className="flex items-center justify-center">{content}</div>;
}

const STAMP_VISUALS: { shape: StampShape; tone: StampTone; rotation: number }[] = [
  { shape: 'round', tone: 'navy', rotation: -7 },
  { shape: 'rect', tone: 'indigo', rotation: 5 },
  { shape: 'oval', tone: 'saffron', rotation: -4 },
  { shape: 'hex', tone: 'emerald', rotation: 6 },
  { shape: 'rect', tone: 'crimson', rotation: -6 },
  { shape: 'round', tone: 'indigo', rotation: 8 },
  { shape: 'oval', tone: 'navy', rotation: -5 },
  { shape: 'hex', tone: 'saffron', rotation: 4 },
];

function formatKb(bytes: number): string {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(2)} MB`;
  return `${Math.max(1, Math.round(bytes / 1000))} KB`;
}

export function LanguageExperienceStampPage({
  profile,
  repos,
  repoLanguages,
  uvMode,
}: {
  profile: ResumeProfile;
  repos: GitHubRepo[];
  repoLanguages: RepoLanguageMap;
  uvMode: boolean;
}) {
  const { entries, totalBytes, originalRepoCount } = useMemo(() => {
    const originalNames = new Set(repos.filter((r) => !r.fork).map((r) => r.name));
    const byteTotals = new Map<string, number>();
    const repoCounts = new Map<string, number>();

    for (const [repoName, langs] of Object.entries(repoLanguages)) {
      if (originalNames.size > 0 && !originalNames.has(repoName)) continue;
      for (const [lang, bytes] of Object.entries(langs)) {
        if (!bytes) continue;
        byteTotals.set(lang, (byteTotals.get(lang) ?? 0) + bytes);
        repoCounts.set(lang, (repoCounts.get(lang) ?? 0) + 1);
      }
    }

    const total = [...byteTotals.values()].reduce((sum, v) => sum + v, 0) || 1;
    const sorted = [...byteTotals.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([lang, bytes], idx) => ({
        lang,
        bytes,
        pct: ((bytes / total) * 100).toFixed(bytes / total < 0.02 ? 1 : 0),
        reposCount: repoCounts.get(lang) ?? 1,
        code: lang.slice(0, 3).toUpperCase() + ' · IND',
        visual: STAMP_VISUALS[idx % STAMP_VISUALS.length],
      }));

    return { entries: sorted, totalBytes: total, originalRepoCount: originalNames.size };
  }, [repos, repoLanguages]);

  return (
    <PassportPageShell
      side="left"
      pageNo="07"
      sectionTitle="LANGUAGE EXPERIENCE"
      hindiTitle="भाषा अनुभव"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-[10.5px] opacity-80">
          <span>
            Derived from <strong>{originalRepoCount}</strong> original GitHub repos (
            <span className="font-mono-tabular">{formatKb(totalBytes)}</span> analyzed).
          </span>
        </div>

        <div className="grid grid-cols-2 place-items-center gap-x-2 gap-y-5 pt-1">
          {entries.map((entry) => (
            <InkStampTile
              key={entry.lang}
              code={entry.code}
              title={entry.lang.toUpperCase()}
              metric={`${entry.pct}%`}
              subtitle={`${formatKb(entry.bytes)} written`}
              footer={`${entry.reposCount} ${entry.reposCount === 1 ? 'REPO' : 'REPOS'}`}
              shape={entry.visual.shape}
              tone={entry.visual.tone}
              rotation={entry.visual.rotation}
              uvMode={uvMode}
            />
          ))}
        </div>

        {/* Summary breakdown bar for crisp scannability */}
        <div
          className={`space-y-1.5 border-t pt-3 ${
            uvMode ? 'border-[#4ff8d2]/20' : 'border-[#162138]/12'
          }`}
        >
          <p className="font-mono-tabular text-[9px] font-semibold tracking-[0.12em] opacity-70">
            CODE SHARE SUMMARY
          </p>
          <p className="text-[10.5px] leading-relaxed opacity-85">
            {entries.map((e) => `${e.lang} ${e.pct}%`).join(' · ')}
          </p>
        </div>
      </div>
    </PassportPageShell>
  );
}

const DEV_EXPERIENCE_STAMPS: {
  code: string;
  title: string;
  metric: string;
  subtitle: string;
  footer: string;
  shape: StampShape;
  tone: StampTone;
  rotation: number;
}[] = [
  {
    code: 'FS · WEB',
    title: 'FULL-STACK',
    metric: '4+ APPS',
    subtitle: 'React · Express · SQL',
    footer: '2023 – 2026',
    shape: 'rect',
    tone: 'navy',
    rotation: -6,
  },
  {
    code: 'AI · 3D',
    title: 'APPLIED AI',
    metric: 'LLM + CAD',
    subtitle: 'FastAPI · Three.js',
    footer: 'GENCAD & QWEN3',
    shape: 'round',
    tone: 'saffron',
    rotation: 7,
  },
  {
    code: 'SEC · ID',
    title: 'AUTH & DATA',
    metric: 'JWT · OAUTH',
    subtitle: 'Postgres · SQLite',
    footer: 'RBAC & BCRYPT',
    shape: 'oval',
    tone: 'emerald',
    rotation: -4,
  },
  {
    code: 'OPS · GH',
    title: 'SHIP & DEPLOY',
    metric: 'DOCKER · CI',
    subtitle: 'GitHub Actions · Vite',
    footer: 'PRODUCTION READY',
    shape: 'hex',
    tone: 'indigo',
    rotation: 5,
  },
];

export function DevAndAppsStampPage({
  profile,
  repos,
  onSelectRepo,
  uvMode,
}: {
  profile: ResumeProfile;
  repos: GitHubRepo[];
  onSelectRepo: (repo: GitHubRepo) => void;
  uvMode: boolean;
}) {
  const appsBuilt = useMemo(() => {
    const preferred = [
      'GenCAD.AI',
      'BridgeAura_Inernship_Project',
      'Profile_cli',
      'Mini_Social_Media_App_URITOMO',
      'E-Commerce_Full_stack',
      'E-commerce_Site',
    ];
    const map = new Map(repos.map((r) => [r.name, r]));
    return preferred
      .map((name) => map.get(name))
      .filter((r): r is GitHubRepo => Boolean(r));
  }, [repos]);

  return (
    <PassportPageShell
      side="right"
      pageNo="08"
      sectionTitle="DEV EXPERIENCE & APPS"
      hindiTitle="निर्माण अनुभव"
      passportNo={profile.passportNo}
      uvMode={uvMode}
    >
      <div className="space-y-4">
        <section>
          <p className="font-mono-tabular text-[9px] font-semibold tracking-[0.14em] opacity-70">
            01. DEVELOPMENT EXPERIENCE STAMPS
          </p>
          <div className="mt-2.5 grid grid-cols-2 place-items-center gap-x-2 gap-y-4">
            {DEV_EXPERIENCE_STAMPS.map((s) => (
              <InkStampTile key={s.code} {...s} uvMode={uvMode} />
            ))}
          </div>
        </section>

        <section
          className={`border-t pt-3.5 ${
            uvMode ? 'border-[#4ff8d2]/20' : 'border-[#162138]/12'
          }`}
        >
          <p className="font-mono-tabular text-[9px] font-semibold tracking-[0.14em] opacity-70">
            02. APPLICATIONS BUILT (CLICK TO INSPECT)
          </p>
          <div className="mt-3 grid grid-cols-2 place-items-center gap-x-2 gap-y-4">
            {appsBuilt.map((repo, idx) => {
              const d = PROJECT_DOSSIERS[repo.name];
              const v = STAMP_VISUALS[(idx + 2) % STAMP_VISUALS.length];
              return (
                <InkStampTile
                  key={repo.id}
                  code={d?.stampCode || 'APP · IND'}
                  title={(d?.title || repo.name).replace(/\s*\(.*?\)\s*/g, '').slice(0, 14).toUpperCase()}
                  metric={(repo.language || 'WEB').toUpperCase()}
                  subtitle={d?.category.split('·')[1]?.trim() || 'Shipped App'}
                  footer={d?.year || String(new Date(repo.pushed_at).getUTCFullYear())}
                  shape={v.shape}
                  tone={v.tone}
                  rotation={v.rotation}
                  uvMode={uvMode}
                  onClick={() => onSelectRepo(repo)}
                />
              );
            })}
          </div>
        </section>
      </div>
    </PassportPageShell>
  );
}
