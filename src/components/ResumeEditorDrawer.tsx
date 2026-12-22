import { useEffect, useState } from 'react';
import { RotateCcw, Save, Upload, X } from 'lucide-react';
import { ResumeProfile } from '../types/passport';

interface ResumeEditorDrawerProps {
  open: boolean;
  profile: ResumeProfile;
  onClose: () => void;
  onSave: (next: ResumeProfile) => void;
  onReset: () => void;
}

export function ResumeEditorDrawer({
  open,
  profile,
  onClose,
  onSave,
  onReset,
}: ResumeEditorDrawerProps) {
  const [draft, setDraft] = useState<ResumeProfile>(profile);
  const [expText, setExpText] = useState('');
  const [eduScore, setEduScore] = useState('');
  const [eduInstitution, setEduInstitution] = useState('');
  const [eduDegree, setEduDegree] = useState('');
  const [eduPeriod, setEduPeriod] = useState('');
  const [certsText, setCertsText] = useState('');

  useEffect(() => {
    if (open) {
      setDraft(profile);
      setEduInstitution(profile.education[0]?.institution ?? '');
      setEduDegree(profile.education[0]?.degree ?? '');
      setEduPeriod(profile.education[0]?.period ?? '');
      setEduScore(profile.education[0]?.score ?? '');
      setCertsText(profile.certifications.join('\n'));
      setExpText(
        profile.experience
          .map(
            (e) =>
              `${e.role} | ${e.organization} | ${e.period}\n${e.highlights
                .map((h) => `- ${h}`)
                .join('\n')}`
          )
          .join('\n\n')
      );
    }
  }, [open, profile]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handlePhotoUpload = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({
          ...prev,
          portraitSource: 'custom',
          customPortraitDataUrl: reader.result as string,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const parsedExp = expText
      .split(/\n{2,}/)
      .map((block) => block.trim())
      .filter(Boolean)
      .map((block, i) => {
        const lines = block.split('\n').map((l) => l.trim());
        const [role = 'Role', organization = 'Organization', period = ''] = lines[0]
          .split('|')
          .map((s) => s.trim());
        const highlights = lines
          .slice(1)
          .map((l) => l.replace(/^[-•*]\s*/, '').trim())
          .filter(Boolean);
        return {
          id: `exp-edit-${i}`,
          role,
          organization,
          period,
          location: draft.placeOfBase,
          highlights: highlights.length > 0 ? highlights : ['Contributed to engineering delivery.'],
        };
      });

    const nextEdu = [...draft.education];
    if (nextEdu[0]) {
      nextEdu[0] = {
        ...nextEdu[0],
        institution: eduInstitution.trim() || nextEdu[0].institution,
        degree: eduDegree.trim() || nextEdu[0].degree,
        period: eduPeriod.trim() || nextEdu[0].period,
        score: eduScore.trim() || nextEdu[0].score,
      };
    }

    onSave({
      ...draft,
      education: nextEdu,
      experience: parsedExp.length > 0 ? parsedExp : draft.experience,
      certifications: certsText
        .split('\n')
        .map((c) => c.trim())
        .filter(Boolean),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Edit Resume Details"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-[460px] flex-col border-l border-[#d6b267]/35 bg-[#0e1422] text-[#f4f1ea] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <h2 className="font-display text-sm font-bold tracking-[0.14em] text-[#f2da9c]">
              EDIT RESUME DETAILS
            </h2>
            <p className="mt-0.5 text-xs text-[#9aa5bd]">
              Changes save automatically in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume editor"
            className="rounded border border-white/15 p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-xs">
          {/* Identity */}
          <section className="space-y-3">
            <h3 className="font-display text-[10px] font-bold tracking-[0.16em] text-[#d6b267]">
              Identity & Cover
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="text-[#b8c0d4]">Full Name</span>
                <input
                  value={draft.fullName}
                  onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 text-white focus:border-[#d6b267] focus:outline-none"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#b8c0d4]">GitHub Handle</span>
                <input
                  value={draft.handle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      handle: e.target.value.replace(/^@/, ''),
                      githubUrl: `https://github.com/${e.target.value.replace(/^@/, '')}`,
                    })
                  }
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 font-mono-tabular text-white focus:border-[#d6b267] focus:outline-none"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#b8c0d4]">Surname (MRZ)</span>
                <input
                  value={draft.surname}
                  onChange={(e) => setDraft({ ...draft, surname: e.target.value.toUpperCase() })}
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 font-mono-tabular text-white focus:border-[#d6b267] focus:outline-none"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#b8c0d4]">Given Names (MRZ)</span>
                <input
                  value={draft.givenNames}
                  onChange={(e) => setDraft({ ...draft, givenNames: e.target.value.toUpperCase() })}
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 font-mono-tabular text-white focus:border-[#d6b267] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-[#b8c0d4]">Role / Headline</span>
              <input
                value={draft.roleTitle}
                onChange={(e) => setDraft({ ...draft, roleTitle: e.target.value })}
                className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 text-white focus:border-[#d6b267] focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-[#b8c0d4]">Professional Summary</span>
              <textarea
                rows={3}
                value={draft.summary}
                onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 leading-relaxed text-white focus:border-[#d6b267] focus:outline-none"
              />
            </label>

            <div className="flex items-center gap-3 pt-1">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#d6b267]/50 px-3 py-1.5 text-[11px] font-semibold text-[#f2da9c] hover:bg-[#d6b267]/15">
                <Upload className="h-3.5 w-3.5" />
                Upload Passport Photo
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handlePhotoUpload(e.target.files?.[0])}
                />
              </label>
              <span className="text-[11px] text-[#9aa5bd]">
                Active: {draft.portraitSource}
              </span>
            </div>
          </section>

          {/* Contact */}
          <section className="space-y-3 border-t border-white/10 pt-4">
            <h3 className="font-display text-[10px] font-bold tracking-[0.16em] text-[#d6b267]">
              Contact Channels
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="text-[#b8c0d4]">Email</span>
                <input
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 text-white focus:border-[#d6b267] focus:outline-none"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#b8c0d4]">Phone (optional)</span>
                <input
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 text-white focus:border-[#d6b267] focus:outline-none"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-[#b8c0d4]">LinkedIn URL</span>
              <input
                value={draft.linkedinUrl}
                onChange={(e) => setDraft({ ...draft, linkedinUrl: e.target.value })}
                className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 text-white focus:border-[#d6b267] focus:outline-none"
              />
            </label>
          </section>

          {/* Education */}
          <section className="space-y-3 border-t border-white/10 pt-4">
            <h3 className="font-display text-[10px] font-bold tracking-[0.16em] text-[#d6b267]">
              Education
            </h3>
            <label className="block space-y-1">
              <span className="text-[#b8c0d4]">Institution</span>
              <input
                value={eduInstitution}
                onChange={(e) => setEduInstitution(e.target.value)}
                className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 text-white focus:border-[#d6b267] focus:outline-none"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="text-[#b8c0d4]">Degree</span>
                <input
                  value={eduDegree}
                  onChange={(e) => setEduDegree(e.target.value)}
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 text-white focus:border-[#d6b267] focus:outline-none"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[#b8c0d4]">Years</span>
                <input
                  value={eduPeriod}
                  onChange={(e) => setEduPeriod(e.target.value)}
                  className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 text-white focus:border-[#d6b267] focus:outline-none"
                />
              </label>
            </div>
            <label className="block space-y-1">
              <span className="text-[#b8c0d4]">CGPA / Roll No.</span>
              <input
                value={eduScore}
                onChange={(e) => setEduScore(e.target.value)}
                className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 text-white focus:border-[#d6b267] focus:outline-none"
              />
            </label>
          </section>

          {/* Experience */}
          <section className="space-y-2 border-t border-white/10 pt-4">
            <h3 className="font-display text-[10px] font-bold tracking-[0.16em] text-[#d6b267]">
              Experience Entries
            </h3>
            <p className="text-[11px] text-[#9aa5bd]">
              Format: <code className="text-[#f2da9c]">Role | Company | Dates</code> followed by{' '}
              <code className="text-[#f2da9c]">- bullet</code> lines. Separate entries with a blank
              line.
            </p>
            <textarea
              rows={8}
              value={expText}
              onChange={(e) => setExpText(e.target.value)}
              className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 font-mono-tabular text-[11px] leading-relaxed text-white focus:border-[#d6b267] focus:outline-none"
            />
          </section>

          {/* Certifications */}
          <section className="space-y-2 border-t border-white/10 pt-4">
            <h3 className="font-display text-[10px] font-bold tracking-[0.16em] text-[#d6b267]">
              Certifications (one per line)
            </h3>
            <textarea
              rows={3}
              value={certsText}
              onChange={(e) => setCertsText(e.target.value)}
              className="w-full rounded border border-white/15 bg-white/5 px-2.5 py-2 text-white focus:border-[#d6b267] focus:outline-none"
            />
          </section>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#0a0f1c] px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#b8c0d4] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 rounded bg-[#d6b267] px-4 py-2 text-xs font-semibold text-[#0b1734] hover:bg-[#e5c67f]"
            >
              <Save className="h-3.5 w-3.5" />
              Save Changes
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
