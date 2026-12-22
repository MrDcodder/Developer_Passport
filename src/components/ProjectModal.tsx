import { useEffect } from 'react';
import { ExternalLink, GitFork, Globe, Stamp, Star, X } from 'lucide-react';
import { formatPassportDate, PROJECT_DOSSIERS } from '../data/defaultProfile';
import { GitHubRepo, VisaStamp } from '../types/passport';

interface ProjectModalProps {
  repo: GitHubRepo | null;
  onClose: () => void;
  onStampProject: (stamp: VisaStamp) => void;
}

export function ProjectModal({ repo, onClose, onStampProject }: ProjectModalProps) {
  useEffect(() => {
    if (!repo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [repo, onClose]);

  if (!repo) return null;

  const dossier = PROJECT_DOSSIERS[repo.name];

  const handleStamp = () => {
    onStampProject({
      id: `proj-${repo.id}-${Date.now()}`,
      code: dossier?.stampCode || 'GH · REF',
      title: (dossier?.title || repo.name).slice(0, 18).toUpperCase(),
      subtitle: `${repo.language || 'Code'} Project Reviewed`,
      date: formatPassportDate(new Date().toISOString()),
      authority: 'Dossier Inspected',
      shape: 'rect',
      tone: 'navy',
      rotation: Math.floor(Math.random() * 16) - 8,
      isCustom: true,
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-[600px] overflow-y-auto rounded-lg border border-[#d6b267]/40 bg-[#f7f4ec] text-[#162138] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#162138]/15 bg-[#0b1734] px-6 py-4 text-[#f4f1ea]">
          <div className="min-w-0">
            <p className="font-mono-tabular text-[10px] tracking-[0.16em] text-[#d6b267]">
              {dossier?.stampCode || 'GH-DOSSIER'} · {dossier?.category || repo.language || 'Repository'}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 font-display text-lg font-bold tracking-[0.06em] text-white"
            >
              {dossier?.title || repo.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project dossier"
            className="rounded border border-white/20 p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-5 px-6 py-5">
          <div className="flex flex-wrap items-center gap-4 border-b border-[#162138]/12 pb-3 font-mono-tabular text-xs text-[#4b5568]">
            <span>{repo.language || 'Multi-language'}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Star className="h-3.5 w-3.5" /> {repo.stargazers_count} stars
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <GitFork className="h-3.5 w-3.5" /> {repo.forks_count} forks
            </span>
            <span aria-hidden="true">·</span>
            <span>Updated {formatPassportDate(repo.pushed_at)}</span>
          </div>

          <section>
            <h3 className="font-display text-[11px] font-bold tracking-[0.14em] text-[#8c5a1f]">
              Overview
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#253147]">
              {dossier?.summary || repo.description || 'Public GitHub repository authored by @MrDcodder.'}
            </p>
          </section>

          {dossier?.architecture && dossier.architecture.length > 0 && (
            <section>
              <h3 className="font-display text-[11px] font-bold tracking-[0.14em] text-[#8c5a1f]">
                Architecture & Highlights
              </h3>
              <ul className="mt-2 space-y-2 text-[13px] leading-relaxed text-[#253147]">
                {dossier.architecture.map((line, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#8c5a1f] pt-0.5">
                      0{idx + 1}.
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {dossier?.stack && dossier.stack.length > 0 && (
            <section>
              <h3 className="font-display text-[11px] font-bold tracking-[0.14em] text-[#8c5a1f]">
                Technologies Used
              </h3>
              <p className="mt-1.5 text-[13px] font-medium text-[#162138]">
                {dossier.stack.join(' · ')}
              </p>
            </section>
          )}

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-3 border-t border-[#162138]/15 pt-4">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#0b1734] px-4 py-2 text-xs font-semibold text-[#f2da9c] transition-colors hover:bg-[#14254f] whitespace-nowrap"
            >
              View Repository
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#162138]/30 px-4 py-2 text-xs font-semibold text-[#162138] transition-colors hover:bg-black/5 whitespace-nowrap"
              >
                <Globe className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}

            <button
              type="button"
              onClick={handleStamp}
              className="ml-auto inline-flex items-center gap-1.5 rounded-md border border-[#8c5a1f]/40 bg-[#d6b267]/20 px-3.5 py-2 text-xs font-semibold text-[#6f4514] transition-colors hover:bg-[#d6b267]/35 whitespace-nowrap"
            >
              <Stamp className="h-3.5 w-3.5" />
              Stamp to Passport
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
