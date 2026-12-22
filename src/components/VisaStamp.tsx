import { CSSProperties } from 'react';
import { StampTone, VisaStamp as VisaStampType } from '../types/passport';

interface VisaStampProps {
  stamp: VisaStampType;
  uvMode?: boolean;
  onRemove?: (id: string) => void;
  animateIn?: boolean;
}

const TONE_CLASSES: Record<
  StampTone,
  { normal: string; uv: string }
> = {
  navy: {
    normal: 'text-[#1c3568] border-[#1c3568]',
    uv: 'text-[#4ff8d2] border-[#4ff8d2] drop-shadow-[0_0_8px_rgba(79,248,210,0.8)]',
  },
  crimson: {
    normal: 'text-[#8c2332] border-[#8c2332]',
    uv: 'text-[#ff78a5] border-[#ff78a5] drop-shadow-[0_0_8px_rgba(255,120,165,0.8)]',
  },
  emerald: {
    normal: 'text-[#1c5e4a] border-[#1c5e4a]',
    uv: 'text-[#7dffb3] border-[#7dffb3] drop-shadow-[0_0_8px_rgba(125,255,179,0.8)]',
  },
  saffron: {
    normal: 'text-[#a15516] border-[#a15516]',
    uv: 'text-[#ffd066] border-[#ffd066] drop-shadow-[0_0_8px_rgba(255,208,102,0.8)]',
  },
  indigo: {
    normal: 'text-[#39306b] border-[#39306b]',
    uv: 'text-[#9cb8ff] border-[#9cb8ff] drop-shadow-[0_0_8px_rgba(156,184,255,0.8)]',
  },
};

export function VisaStamp({ stamp, uvMode = false, onRemove, animateIn = false }: VisaStampProps) {
  const toneStyle = uvMode ? TONE_CLASSES[stamp.tone].uv : TONE_CLASSES[stamp.tone].normal;
  const style = {
    '--stamp-rot': `${stamp.rotation}deg`,
    transform: `rotate(${stamp.rotation}deg)`,
  } as CSSProperties;

  const baseOpacity = uvMode ? 'opacity-95' : 'opacity-82 mix-blend-multiply';

  const shapeClass =
    stamp.shape === 'round'
      ? 'h-32 w-32 rounded-full border-2 border-dashed'
      : stamp.shape === 'oval'
        ? 'h-24 w-36 rounded-[999px] border-2'
        : stamp.shape === 'hex'
          ? 'min-h-[92px] w-36 rounded-md border-2'
          : 'min-h-[88px] w-36 rounded-sm border-2';

  return (
    <div
      style={style}
      className={`group relative select-none transition-opacity duration-200 ${baseOpacity} ${
        animateIn ? 'animate-stamp-press' : ''
      }`}
    >
      <div
        className={`relative flex flex-col items-center justify-center px-2.5 py-2 text-center ${shapeClass} ${toneStyle}`}
      >
        <div
          className={`pointer-events-none absolute inset-[3px] border opacity-65 ${
            stamp.shape === 'round'
              ? 'rounded-full border-solid'
              : stamp.shape === 'oval'
                ? 'rounded-[999px] border-dashed'
                : 'rounded-[2px] border-dotted'
          } ${uvMode ? 'border-current' : 'border-current'}`}
        />

        <span className="font-mono-tabular text-[9px] font-semibold tracking-[0.14em]">
          {stamp.code}
        </span>
        <span className="mt-0.5 font-display text-[10px] font-bold leading-tight tracking-[0.06em]">
          {stamp.title}
        </span>
        <span className="mt-0.5 text-[9px] font-medium leading-tight opacity-90">
          {stamp.subtitle}
        </span>
        <span className="mt-1 border-t border-current/40 pt-0.5 font-mono-tabular text-[8.5px] font-semibold tracking-[0.08em]">
          {stamp.date}
        </span>
        <span className="text-[7.5px] tracking-[0.06em] opacity-80">{stamp.authority}</span>
      </div>

      {stamp.isCustom && onRemove && (
        <button
          type="button"
          onClick={() => onRemove(stamp.id)}
          aria-label={`Remove ${stamp.title} stamp`}
          className="absolute -right-1.5 -top-1.5 hidden h-5 w-5 items-center justify-center rounded-full bg-[#162138] text-[10px] font-bold text-white shadow hover:bg-[#8c2332] group-hover:flex"
        >
          ×
        </button>
      )}
    </div>
  );
}
