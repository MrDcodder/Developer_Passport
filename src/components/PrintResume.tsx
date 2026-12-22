import { PROJECT_DOSSIERS } from '../data/defaultProfile';
import { GitHubRepo, ResumeProfile } from '../types/passport';

interface PrintResumeProps {
  profile: ResumeProfile;
  repos: GitHubRepo[];
}

export function PrintResume({ profile, repos }: PrintResumeProps) {
  const featured = repos.filter((r) => !r.fork).slice(0, 6);

  return (
    <div className="print-resume-only mx-auto max-w-[800px] bg-white font-sans text-[#111827]">
      <header className="border-b-2 border-[#0b1734] pb-4">
        <h1 className="font-display text-2xl font-bold tracking-wider text-[#0b1734]">
          {profile.fullName.toUpperCase()}
        </h1>
        <p className="mt-1 text-sm font-medium text-[#374151]">{profile.roleTitle}</p>
        <p className="mt-2 text-xs text-[#4b5563]">
          {profile.placeOfBase} · {profile.email}
          {profile.phone ? ` · ${profile.phone}` : ''} · github.com/{profile.handle} ·{' '}
          {profile.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '')}
        </p>
      </header>

      <section className="mt-5">
        <h2 className="font-display text-xs font-bold tracking-[0.16em] text-[#0b1734]">
          SUMMARY
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#374151]">{profile.summary}</p>
      </section>

      <section className="mt-5">
        <h2 className="font-display text-xs font-bold tracking-[0.16em] text-[#0b1734]">
          EDUCATION
        </h2>
        <div className="mt-2 space-y-2">
          {profile.education.map((edu) => (
            <div key={edu.id}>
              <div className="flex justify-between text-xs font-bold">
                <span>
                  {edu.degree} — {edu.institution}
                </span>
                <span>{edu.period}</span>
              </div>
              <p className="text-[11px] text-[#4b5563]">
                {edu.location} · {edu.score}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="font-display text-xs font-bold tracking-[0.16em] text-[#0b1734]">
          EXPERIENCE
        </h2>
        <div className="mt-2 space-y-3">
          {profile.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between text-xs font-bold">
                <span>
                  {exp.role} · {exp.organization}
                </span>
                <span>{exp.period}</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] leading-relaxed text-[#374151]">
                {exp.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="font-display text-xs font-bold tracking-[0.16em] text-[#0b1734]">
          SELECTED PROJECTS
        </h2>
        <div className="mt-2 space-y-2">
          {featured.map((repo) => {
            const d = PROJECT_DOSSIERS[repo.name];
            return (
              <div key={repo.id} className="text-[11px]">
                <span className="font-bold text-[#111827]">{d?.title || repo.name}</span>
                {repo.language ? <span className="text-[#4b5563]"> ({repo.language})</span> : null}
                <span> — {d?.summary || repo.description}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="font-display text-xs font-bold tracking-[0.16em] text-[#0b1734]">
          TECHNICAL SKILLS
        </h2>
        <div className="mt-1.5 space-y-1 text-[11px]">
          {profile.skills.map((s) => (
            <p key={s.category}>
              <span className="font-bold">{s.category}:</span> {s.items.join(', ')}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
