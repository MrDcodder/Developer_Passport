import { SpreadIndex } from '../types/passport';

interface TopBarProps {
  currentSpread: SpreadIndex;
  onNavigate: (spread: SpreadIndex) => void;
  onOpenEditor: () => void;
  fullName: string;
}

const NAV_ITEMS: { label: string; spread: SpreadIndex }[] = [
  { label: 'Cover', spread: 0 },
  { label: 'Bio-Data', spread: 1 },
  { label: 'Resume', spread: 2 },
  { label: 'Projects', spread: 3 },
  { label: 'Experience', spread: 4 },
];

export function TopBar({ currentSpread, onNavigate, onOpenEditor, fullName }: TopBarProps) {
  return (
    <header className="screen-passport-only relative z-30 flex h-16 w-full items-center justify-between gap-8 border-b border-white/10 bg-[#0b0e14]/80 px-5 backdrop-blur-md md:px-10">
      <button
        type="button"
        onClick={() => onNavigate(0)}
        className="font-display text-base font-semibold tracking-[0.06em] text-[#f4f1ea] transition-opacity hover:opacity-85 whitespace-nowrap shrink-0 md:text-lg"
      >
        {fullName}
      </button>

      <nav className="hidden items-center gap-6 md:flex">
        {NAV_ITEMS.map((item) => {
          const isActive = currentSpread === item.spread;
          return (
            <button
              key={item.spread}
              type="button"
              onClick={() => onNavigate(item.spread)}
              className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive ? 'text-[#f2da9c]' : 'text-[#c2c7d4] hover:text-white'
              }`}
            >
              {item.label}
              <span
                className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#d6b267] transition-transform duration-200 ${
                  isActive ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </button>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onOpenEditor}
          className="rounded-md border border-[#d6b267]/50 bg-[#d6b267] px-4 py-2 text-xs font-semibold tracking-wide text-[#0b1734] transition-colors hover:bg-[#e5c67f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2da9c] whitespace-nowrap shrink-0"
        >
          Edit Resume
        </button>
      </div>
    </header>
  );
}
