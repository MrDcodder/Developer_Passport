import { PROJECT_DOSSIERS, formatPassportDate } from '../data/defaultProfile';
import { GitHubRepo } from '../types/passport';

interface VisaStickerProps {
  repo: GitHubRepo;
  onClick: () => void;
  uvMode: boolean;
  index: number;
}

interface VisaTheme {
  bg: string;
  headerBg: string;
  accent: string;
  border: string;
  stampColor: string;
  zoneLabel: string;
  tilt: string;
  stampAngle: string;
}

const VISA_THEMES: VisaTheme[] = [
  {
    bg: 'from-[#e9f2f4] via-[#f4f8f9] to-[#dfecee]',
    headerBg: 'bg-[#123d52]',
    accent: 'text-[#123d52]',
    border: 'border-[#123d52]/40',
    stampColor: 'text-[#1c3568] border-[#1c3568]',
    zoneLabel: 'SCHENGEN-STYLE · AI & 3D',
    tilt: '-rotate-[0.8deg]',
    stampAngle: 'rotate-[12deg]',
  },
  {
    bg: 'from-[#f8f0e2] via-[#fcf8f0] to-[#f1e4cb]',
    headerBg: 'bg-[#6c3f15]',
    accent: 'text-[#6c3f15]',
    border: 'border-[#6c3f15]/40',
    stampColor: 'text-[#8c2332] border-[#8c2332]',
    zoneLabel: 'COMMONWEALTH · INTERNSHIP',
    tilt: 'rotate-[0.7deg]',
    stampAngle: '-rotate-[10deg]',
  },
  {
    bg: 'from-[#e8f2ec] via-[#f3f9f5] to-[#daeae0]',
    headerBg: 'bg-[#184b38]',
    accent: 'text-[#184b38]',
    border: 'border-[#184b38]/40',
    stampColor: 'text-[#184b38] border-[#184b38]',
    zoneLabel: 'TECH-PORT · LIVE WEB',
    tilt: '-rotate-[0.5deg]',
    stampAngle: 'rotate-[9deg]',
  },
  {
    bg: 'from-[#f3eaf0] via-[#faf5f8] to-[#ebd9e5]',
    headerBg: 'bg-[#5a2240]',
    accent: 'text-[#5a2240]',
    border: 'border-[#5a2240]/40',
    stampColor: 'text-[#39306b] border-[#39306b]',
    zoneLabel: 'FULL-STACK · TRANSIT',
    tilt: 'rotate-[0.9deg]',
    stampAngle: '-rotate-[13deg]',
  },
];

function shortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '00JAN00';
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const yy = String(d.getUTCFullYear()).slice(-2);
  return `${dd}${months[d.getUTCMonth()]}${yy}`;
}

function buildVisaMrz(repo: GitHubRepo, code: string): [string, string] {
  const clean = (s: string) =>
    s
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '<')
      .replace(/<+/g, '<');

  const namePart = clean(repo.name).slice(0, 26);
  const line1 = `V<IND${namePart}`.padEnd(36, '<').slice(0, 36);
  const idPart = String(repo.id).slice(-8).padStart(8, '0');
  const langPart = clean(repo.language || 'CODE').replace(/</g, '').slice(0, 6).padEnd(6, '<');
  const cPart = clean(code).replace(/</g, '').slice(0, 5).padEnd(5, '<');
  const line2 = `${idPart}9IND${cPart}M${langPart}MULT<<04`.padEnd(36, '<').slice(0, 36);
  return [line1, line2];
}

export function VisaSticker({ repo, onClick, uvMode, index }: VisaStickerProps) {
  const dossier = PROJECT_DOSSIERS[repo.name];
  const theme = VISA_THEMES[index % VISA_THEMES.length];
  const visaCode = dossier?.stampCode || `GH-${String(repo.id).slice(-3)}`;
  const [mrz1, mrz2] = buildVisaMrz(repo, visaCode);
  const title = (dossier?.title || repo.name).replace(/\s*\(.*?\)\s*/g, '');
  const category = dossier?.category || (repo.fork ? 'Forked Repository' : 'Public Repository');
  const visaNo = `V${String(repo.id).slice(-7)}`;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative block w-full overflow-hidden rounded-[6px] border text-left shadow-[0_6px_14px_-6px_rgba(11,23,52,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_22px_-8px_rgba(11,23,52,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b1734] ${theme.tilt} ${
        uvMode
          ? 'border-[#4ff8d2]/55 bg-[#1a183b] text-[#e6f2ff]'
          : `${theme.border} bg-gradient-to-br ${theme.bg} text-[#162138]`
      }`}
    >
      {/* Anti-counterfeit Diagonal Security Guilloche Lines */}
      {!uvMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(-32deg, #162138 0px, #162138 1px, transparent 1px, transparent 6px)',
          }}
        />
      )}

      {/* Metallic Foil Hologram Security Strip (Right Edge) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-[10px] ${
          uvMode
            ? 'bg-gradient-to-b from-[#4ff8d2] via-[#ffd066] to-[#ff78a5] opacity-75'
            : 'bg-gradient-to-b from-[#d6b267]/75 via-[#f4e5b8]/85 via-[#a5d3cf]/70 to-[#c59b47]/80 opacity-80'
        }`}
      />

      {/* Top Official Visa Banner */}
      <div
        className={`relative flex items-center justify-between gap-2 px-3 py-1.5 text-white ${
          uvMode ? 'bg-[#2a2461] text-[#ffd066]' : theme.headerBg
        }`}
      >
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="font-display text-[11px] font-bold tracking-[0.18em]">VISA</span>
          <span className="truncate font-mono-tabular text-[8.5px] tracking-[0.12em] opacity-85">
            {visaCode} · {dossier?.year || new Date(repo.pushed_at).getUTCFullYear()}
          </span>
        </div>
        <span className="pr-2 font-mono-tabular text-[9px] font-semibold tracking-[0.14em] opacity-90 shrink-0">
          {visaNo}
        </span>
      </div>

      {/* Main Adhesive Visa Body */}
      <div className="relative grid grid-cols-[54px_1fr] gap-2.5 px-3 pb-2 pr-4 pt-2">
        {/* Left Miniature Seal / Country Code Box */}
        <div
          className={`flex flex-col items-center justify-center rounded-[3px] border px-1 py-2 text-center ${
            uvMode ? 'border-[#4ff8d2]/40 bg-[#4ff8d2]/10' : 'border-current/25 bg-white/55'
          }`}
        >
          <span className={`font-display text-[13px] font-bold leading-none ${uvMode ? 'text-[#ffd066]' : theme.accent}`}>
            {(repo.language || 'DEV').slice(0, 2).toUpperCase()}
          </span>
          <span className="mt-1 font-mono-tabular text-[7.5px] font-semibold tracking-[0.1em] opacity-70">
            {repo.fork ? 'FORK' : 'IND'}
          </span>
          <span className="mt-1.5 h-px w-6 bg-current/25" />
          <span className="mt-1 font-mono-tabular text-[7.5px] opacity-80">
            {repo.stargazers_count}★ {repo.forks_count}⑂
          </span>
        </div>

        {/* Right Official Visa Data Fields */}
        <div className="min-w-0 space-y-1.5">
          <div className="flex items-baseline justify-between gap-2 border-b border-current/15 pb-1">
            <div className="min-w-0">
              <p className="text-[7px] font-semibold tracking-[0.14em] opacity-60">
                VALID FOR / PROJECT
              </p>
              <p className="truncate font-display text-[12px] font-bold leading-tight tracking-[0.04em] group-hover:underline">
                {title.toUpperCase()}
              </p>
            </div>
            <span
              className={`font-mono-tabular text-[8.5px] font-bold shrink-0 ${
                uvMode ? 'text-[#4ff8d2]' : theme.accent
              }`}
            >
              {repo.fork ? 'REF' : 'MULT'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-x-2 gap-y-1 text-[8.5px]">
            <div>
              <p className="text-[6.5px] font-semibold tracking-[0.12em] opacity-55">FROM</p>
              <p className="font-mono-tabular font-semibold">{shortDate(repo.created_at)}</p>
            </div>
            <div>
              <p className="text-[6.5px] font-semibold tracking-[0.12em] opacity-55">UPDATED</p>
              <p className="font-mono-tabular font-semibold">{shortDate(repo.pushed_at)}</p>
            </div>
            <div>
              <p className="text-[6.5px] font-semibold tracking-[0.12em] opacity-55">TYPE / LANG</p>
              <p className="truncate font-mono-tabular font-semibold">
                {(repo.language || 'CODE').toUpperCase()}
              </p>
            </div>
          </div>

          <p className="truncate text-[8px] font-medium opacity-75">
            {category} · {formatPassportDate(repo.pushed_at)}
          </p>
        </div>

        {/* Overlapping Immigration Ink Cancel Stamp (clipped corner) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-1 right-3.5 rounded-full border-[1.5px] border-dashed px-2 py-1 text-center font-mono-tabular text-[7px] font-bold leading-tight ${theme.stampAngle} ${
            uvMode
              ? 'border-[#ffd066] text-[#ffd066] opacity-90 drop-shadow-[0_0_6px_rgba(255,208,102,0.85)]'
              : `${theme.stampColor} opacity-60 mix-blend-multiply`
          }`}
        >
          <div>IND · GH</div>
          <div className="text-[6px]">{shortDate(repo.pushed_at)}</div>
        </div>
      </div>

      {/* Authentic 2-Line Machine Readable Visa Zone (MRZ) */}
      <div
        className={`border-t px-3 py-1 font-mono-tabular text-[8.5px] leading-[1.35] tracking-[0.08em] ${
          uvMode
            ? 'border-[#4ff8d2]/30 bg-[#110f29] text-[#4ff8d2]'
            : 'border-[#162138]/15 bg-white/75 text-[#1c2536]'
        }`}
      >
        <div className="truncate">{mrz1}</div>
        <div className="truncate">{mrz2}</div>
      </div>
    </button>
  );
}
