import {
  buildMrzLines,
  formatPassportDate,
  PASSPORT_ASSETS,
  PROJECT_DOSSIERS,
} from '../data/defaultProfile';
import {
  GitHubRepo,
  GitHubUser,
  RepoLanguageMap,
  ResumeProfile,
} from '../types/passport';
import { VisaSticker } from './VisaSticker';

interface PrintPassportBookletProps {
  profile: ResumeProfile;
  ghUser: GitHubUser;
  repos: GitHubRepo[];
  repoLanguages: RepoLanguageMap;
}

function formatKb(bytes: number): string {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(2)} MB`;
  return `${Math.max(1, Math.round(bytes / 1000))} KB`;
}

export function PrintPassportBooklet({
  profile,
  ghUser,
  repos,
  repoLanguages,
}: PrintPassportBookletProps) {
  const [mrz1, mrz2] = buildMrzLines(profile);
  const originalRepos = repos.filter((r) => !r.fork);
  const portraitSrc =
    profile.portraitSource === 'custom' && profile.customPortraitDataUrl
      ? profile.customPortraitDataUrl
      : profile.portraitSource === 'github'
        ? ghUser.avatar_url
        : PASSPORT_ASSETS.developerPortrait;

  // Language shares
  const originalNames = new Set(originalRepos.map((r) => r.name));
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
  const totalBytes = [...byteTotals.values()].reduce((s, v) => s + v, 0) || 1;
  const langEntries = [...byteTotals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <div className="print-passport-only bg-white text-[#162138]">
      {/* PAGE 1: FULL-COLOR OFFICIAL FRONT COVER */}
      <section className="passport-print-page relative flex min-h-[268mm] flex-col items-center justify-between overflow-hidden rounded-lg bg-[#0b1734] px-12 py-16 text-center text-[#f2da9c]">
        <img
          src={PASSPORT_ASSETS.coverTexture}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="pointer-events-none absolute inset-6 rounded-md border-2 border-[#d6b267]/60" />
        <div className="relative z-10 space-y-2">
          <p className="font-devanagari text-3xl font-semibold text-[#f2da9c]">बिल्डर पासपोर्ट</p>
          <h1 className="font-display text-4xl font-bold tracking-[0.2em] text-[#f2da9c]">
            BUILDER PASSPORT
          </h1>
          <p className="font-devanagari text-sm tracking-[0.14em] text-[#e8cf91]">
            भारतीय मूल के डेवलपर · REPUBLIC OF CODE · INDIA
          </p>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <img
            src={PASSPORT_ASSETS.indiaEmblem}
            alt="Developer Crest"
            className="h-64 w-64 rounded-full object-contain mix-blend-lighten"
          />
          <p className="mt-4 font-devanagari text-base tracking-[0.16em] text-[#e8cf91]">
            कोड · निर्माण · समर्पण
          </p>
        </div>

        <div className="relative z-10 space-y-2">
          <p className="font-display text-2xl font-bold tracking-[0.16em] text-white">
            {profile.fullName.toUpperCase()}
          </p>
          <p className="font-mono-tabular text-sm tracking-[0.18em] text-[#d6b267]">
            @{profile.handle.toUpperCase()} · {profile.passportNo} · {profile.originTag}
          </p>
          <p className="pt-2 text-xs text-[#c9d2e6]">
            {profile.email} · github.com/{profile.handle}
          </p>
        </div>
      </section>

      {/* PAGE 2: BIO-DATA, MRZ & ACADEMICS / EXPERIENCE */}
      <section className="passport-print-page space-y-5 bg-[#f6f2e8] p-8">
        <div className="flex items-center justify-between border-b-2 border-[#0b1734] pb-2">
          <h2 className="font-display text-lg font-bold tracking-[0.16em] text-[#0b1734]">
            01. IDENTITY, BIO-DATA &amp; SERVICE RECORD
          </h2>
          <span className="font-mono-tabular text-xs font-bold text-[#8c5a1f]">
            {profile.passportNo}
          </span>
        </div>

        <div className="grid grid-cols-[135px_1fr] gap-5 border border-[#162138]/30 bg-white/75 p-4">
          <img
            src={portraitSrc}
            alt={profile.fullName}
            className="aspect-[3/3.9] w-full border-2 border-[#0b1734]/45 object-cover object-top"
          />
          <dl className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-[9px] font-bold tracking-[0.12em] text-[#5c6475]">SURNAME</dt>
              <dd className="font-display text-sm font-bold">{profile.surname}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold tracking-[0.12em] text-[#5c6475]">GIVEN NAMES</dt>
              <dd className="font-display text-sm font-bold">{profile.givenNames}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold tracking-[0.12em] text-[#5c6475]">NATIONALITY</dt>
              <dd className="font-bold">{profile.nationality}</dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold tracking-[0.12em] text-[#5c6475]">GITHUB</dt>
              <dd className="font-mono-tabular font-bold">
                @{profile.handle} ({ghUser.public_repos} repos)
              </dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold tracking-[0.12em] text-[#5c6475]">ISSUED</dt>
              <dd className="font-mono-tabular font-semibold">
                {formatPassportDate(ghUser.created_at)}
              </dd>
            </div>
            <div>
              <dt className="text-[9px] font-bold tracking-[0.12em] text-[#5c6475]">BASE</dt>
              <dd className="font-semibold">{profile.placeOfBase}</dd>
            </div>
            <div className="col-span-2 border-t border-[#162138]/15 pt-2">
              <p className="font-mono-tabular text-[11px] tracking-[0.1em]">{mrz1}</p>
              <p className="font-mono-tabular text-[11px] tracking-[0.1em]">{mrz2}</p>
            </div>
          </dl>
        </div>

        <div className="border border-[#162138]/25 bg-white/75 p-4">
          <p className="font-mono-tabular text-[10px] font-bold tracking-[0.14em] text-[#8c5a1f]">
            EDUCATION REGISTRATION
          </p>
          {profile.education.map((edu) => (
            <div key={edu.id} className="mt-1.5 text-xs">
              <p className="font-display font-bold">
                {edu.degree} — {edu.institution} ({edu.period})
              </p>
              <p className="text-[#4b5568]">
                {edu.location} · {edu.score}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <p className="font-mono-tabular text-[10px] font-bold tracking-[0.14em] text-[#8c5a1f]">
            OFFICIAL SERVICE &amp; INTERNSHIP ENDORSEMENTS
          </p>
          {profile.experience.map((exp, i) => (
            <div key={exp.id} className="border border-[#162138]/25 bg-white/75">
              <div className="flex justify-between bg-[#0b1734] px-3 py-1 font-mono-tabular text-[10px] font-bold text-[#f2da9c]">
                <span>
                  0{i + 1}. {exp.organization.toUpperCase()}
                </span>
                <span>{exp.period}</span>
              </div>
              <div className="px-3 py-2 text-xs">
                <p className="font-bold">{exp.role}</p>
                <ul className="mt-1 space-y-0.5 text-[11px] text-[#283349]">
                  {exp.highlights.map((h, hi) => (
                    <li key={hi}>• {h}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="border border-[#162138]/25 bg-white/75 p-3 text-xs">
          <p className="font-mono-tabular text-[10px] font-bold tracking-[0.14em] text-[#8c5a1f]">
            TECHNICAL CLEARANCES
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-2 text-[11px]">
            {profile.skills.map((s) => (
              <p key={s.category}>
                <strong>{s.category}:</strong> {s.items.join(' · ')}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 3: FULL COUNTRY-VISA STICKERS FOR ALL GITHUB REPOS */}
      <section className="passport-print-page space-y-4 bg-[#f6f2e8] p-8">
        <div className="flex items-center justify-between border-b-2 border-[#0b1734] pb-2">
          <h2 className="font-display text-lg font-bold tracking-[0.16em] text-[#0b1734]">
            02. GITHUB REPOSITORY VISAS
          </h2>
          <span className="font-mono-tabular text-xs font-bold text-[#8c5a1f]">
            {originalRepos.length} ORIGINAL REPOS
          </span>
        </div>

        <div className="grid grid-cols-2 gap-5">
          {originalRepos.slice(0, 8).map((repo, idx) => (
            <VisaSticker
              key={repo.id}
              repo={repo}
              index={idx}
              uvMode={false}
              onClick={() => undefined}
            />
          ))}
        </div>

        <div className="border-t border-[#162138]/20 pt-3">
          <p className="font-mono-tabular text-[10px] font-bold tracking-[0.14em] text-[#8c5a1f]">
            LANGUAGE EXPERIENCE STAMPS ({formatKb(totalBytes)} ANALYZED)
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {langEntries.map(([lang, bytes]) => (
              <div
                key={lang}
                className="rounded border-2 border-dashed border-[#1c3568] px-3 py-2 text-center text-[#1c3568]"
              >
                <p className="font-display text-xs font-bold">{lang.toUpperCase()}</p>
                <p className="font-mono-tabular text-sm font-bold">
                  {((bytes / totalBytes) * 100).toFixed(bytes / totalBytes < 0.02 ? 1 : 0)}%
                </p>
                <p className="font-mono-tabular text-[9px]">
                  {formatKb(bytes)} · {repoCounts.get(lang) ?? 1} repo
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#162138]/25 bg-white/80 p-3 text-[11px]">
          <strong>Contact &amp; Links:</strong> {profile.email}
          {profile.phone ? ` · ${profile.phone}` : ''} · {profile.githubUrl} · {profile.linkedinUrl}{' '}
          · Projects: {originalRepos.slice(0, 4).map((r) => PROJECT_DOSSIERS[r.name]?.title || r.name).join(', ')}
        </div>
      </section>
    </div>
  );
}
