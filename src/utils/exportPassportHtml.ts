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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeUrl(url: string | null | undefined): string {
  if (!url) return '#';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return '#';
}

async function imageToCompactDataUrl(src: string, maxDim: number, quality: number): Promise<string> {
  try {
    const res = await fetch(src);
    if (!res.ok) return '';
    const blob = await res.blob();
    const bitmap = await createImageBitmap(blob);
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas.toDataURL('image/jpeg', quality);
  } catch {
    return '';
  }
}

function shortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '00JAN00';
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return `${String(d.getUTCDate()).padStart(2, '0')}${months[d.getUTCMonth()]}${String(d.getUTCFullYear()).slice(-2)}`;
}

function formatKb(bytes: number): string {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(2)} MB`;
  return `${Math.max(1, Math.round(bytes / 1000))} KB`;
}

export async function downloadStandalonePassportHtml(
  profile: ResumeProfile,
  ghUser: GitHubUser,
  repos: GitHubRepo[],
  repoLanguages: RepoLanguageMap
): Promise<void> {
  // Embed compact local images so the exported HTML opens beautifully offline
  const portraitSrc =
    profile.portraitSource === 'custom' && profile.customPortraitDataUrl
      ? profile.customPortraitDataUrl
      : profile.portraitSource === 'github'
        ? ghUser.avatar_url
        : PASSPORT_ASSETS.developerPortrait;

  const [emblemData, coverData, paperData, portraitData] = await Promise.all([
    imageToCompactDataUrl(PASSPORT_ASSETS.indiaEmblem, 420, 0.82),
    imageToCompactDataUrl(PASSPORT_ASSETS.coverTexture, 520, 0.72),
    imageToCompactDataUrl(PASSPORT_ASSETS.paperGuilloche, 520, 0.72),
    portraitSrc.startsWith('data:')
      ? Promise.resolve(portraitSrc)
      : imageToCompactDataUrl(portraitSrc, 320, 0.8),
  ]);

  const [mrz1, mrz2] = buildMrzLines(profile);

  // Calculate language breakdown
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
  const totalBytes = [...byteTotals.values()].reduce((s, v) => s + v, 0) || 1;
  const langEntries = [...byteTotals.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([lang, bytes], i) => ({
      lang,
      bytes,
      pct: ((bytes / totalBytes) * 100).toFixed(bytes / totalBytes < 0.02 ? 1 : 0),
      count: repoCounts.get(lang) ?? 1,
      tone: ['navy', 'indigo', 'saffron', 'emerald', 'crimson', 'indigo'][i % 6],
      rot: [-6, 5, -4, 6, -5, 7][i % 6],
      shape: ['round', 'rect', 'oval', 'hex', 'rect', 'round'][i % 6],
    }));

  const featuredRepos = repos.filter((r) => !r.fork).slice(0, 8);
  const visaPalettes = [
    { head: '#123d52', bg: '#ecf4f6', border: 'rgba(18,61,82,.42)', accent: '#123d52', rot: '-0.7deg' },
    { head: '#6c3f15', bg: '#f8f1e4', border: 'rgba(108,63,21,.42)', accent: '#6c3f15', rot: '0.6deg' },
    { head: '#184b38', bg: '#eaf3ee', border: 'rgba(24,75,56,.42)', accent: '#184b38', rot: '-0.5deg' },
    { head: '#5a2240', bg: '#f4ebf1', border: 'rgba(90,34,64,.42)', accent: '#5a2240', rot: '0.8deg' },
  ];

  const renderVisa = (r: GitHubRepo, idx: number) => {
    const d = PROJECT_DOSSIERS[r.name];
    const pal = visaPalettes[idx % visaPalettes.length];
    const code = d?.stampCode || `GH-${String(r.id).slice(-3)}`;
    const title = (d?.title || r.name).replace(/\s*\(.*?\)\s*/g, '').toUpperCase();
    const clean = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '<').replace(/<+/g, '<');
    const vm1 = `V<IND${clean(r.name).slice(0, 26)}`.padEnd(36, '<').slice(0, 36);
    const vm2 = `${String(r.id).slice(-8).padStart(8, '0')}9IND${clean(code).replace(/</g, '').slice(0, 5).padEnd(5, '<')}M${clean(r.language || 'CODE').replace(/</g, '').slice(0, 6).padEnd(6, '<')}MULT<<04`.slice(0, 36);
    return `<a class="visa" href="${safeUrl(r.html_url)}" target="_blank" rel="noopener noreferrer" style="background:${pal.bg};border-color:${pal.border};transform:rotate(${pal.rot})">
      <div class="visa-head" style="background:${pal.head}"><span><b>VISA</b> &nbsp;${escapeHtml(code)} · ${escapeHtml(d?.year || String(new Date(r.pushed_at).getUTCFullYear()))}</span><span>V${String(r.id).slice(-7)}</span></div>
      <div class="visa-body">
        <div class="visa-code" style="color:${pal.accent}"><b>${escapeHtml((r.language || 'DV').slice(0, 2).toUpperCase())}</b><small>IND</small><small>${r.stargazers_count}★ ${r.forks_count}⑂</small></div>
        <div class="visa-fields">
          <div class="vf-title"><small>VALID FOR / PROJECT</small><div>${escapeHtml(title)}</div></div>
          <div class="vf-row">
            <div><small>FROM</small><b>${shortDate(r.created_at)}</b></div>
            <div><small>UPDATED</small><b>${shortDate(r.pushed_at)}</b></div>
            <div><small>CLASS</small><b>${escapeHtml((r.language || 'CODE').toUpperCase())}</b></div>
          </div>
          <div class="vf-cat">${escapeHtml(d?.category || 'Public Repository')} · ${formatPassportDate(r.pushed_at)}</div>
        </div>
        <span class="visa-cancel">IND · GH<br>${shortDate(r.pushed_at)}</span>
      </div>
      <div class="visa-mrz">${escapeHtml(vm1)}<br>${escapeHtml(vm2)}</div>
      <div class="visa-foil"></div>
    </a>`;
  };

  const edu = profile.education[0];
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${escapeHtml(profile.fullName)} — Builder Passport (@${escapeHtml(profile.handle)})</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Serif+Devanagari:wght@600&family=Public+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;background:radial-gradient(circle at 50% 35%,#1a2540 0%,#0b0e14 72%);color:#f4f1ea;font-family:"Public Sans",system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 16px 40px}
.display{font-family:"Cinzel","Noto Serif Devanagari",Georgia,serif}
.deva{font-family:"Noto Serif Devanagari",serif}
.mono{font-family:"IBM Plex Mono",monospace;font-variant-numeric:tabular-nums}
.top-meta{text-align:center;margin-bottom:18px}
.top-meta p{margin:0;font-size:11px;letter-spacing:.2em;color:#d6b267}
.top-meta h1{margin:6px 0 0;font-size:24px;letter-spacing:.08em}
.stage{perspective:2000px;width:100%;max-width:960px;display:flex;align-items:center;justify-content:center;gap:18px}
.nav-arrow{width:42px;height:42px;border-radius:999px;border:1px solid rgba(214,178,103,.4);background:rgba(11,23,52,.85);color:#f2da9c;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.nav-arrow:hover{background:#d6b267;color:#0b1734}
.nav-arrow:disabled{opacity:.25;cursor:default}
.cover{position:relative;width:min(390px,92vw);aspect-ratio:3/4.25;border-radius:6px 18px 18px 6px;background:#0b1734 ${coverData ? `url('${coverData}') center/cover` : ''};box-shadow:0 30px 66px -16px rgba(0,0,0,.85),10px 8px 0 -3px #ebe4d2,13px 10px 0 -3px #09132c;padding:38px 28px 34px 40px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;cursor:pointer;transition:transform 260ms cubic-bezier(.16,1,.3,1);overflow:hidden;border:none;color:inherit}
.cover::before{content:"";position:absolute;inset:0;background:linear-gradient(145deg,rgba(11,24,56,.78),rgba(5,12,31,.88));pointer-events:none}
.cover::after{content:"";position:absolute;inset:14px 14px 14px 28px;border:1px solid rgba(214,178,103,.55);border-radius:0 10px 10px 0;pointer-events:none}
.cover>*{position:relative;z-index:2}
.tricolor{position:absolute!important;top:24px;left:42px;right:26px;height:2px;display:flex;opacity:.75}
.tricolor span:nth-child(1){flex:1;background:#e38f3d}.tricolor span:nth-child(2){flex:1;background:#fff}.tricolor span:nth-child(3){flex:1;background:#2c8a56}
.gold{background:linear-gradient(135deg,#b7903e,#f1da9a,#d6b267,#f9eac1,#a98032);-webkit-background-clip:text;background-clip:text;color:transparent}
.emblem{width:170px;height:170px;object-fit:contain;border-radius:50%;mix-blend-mode:lighten;filter:contrast(1.2) brightness(1.08)}
.book{width:100%;max-width:920px;background:#0b1734;border-radius:16px;padding:12px;box-shadow:0 30px 70px -18px rgba(0,0,0,.85),inset 0 0 0 1px rgba(214,178,103,.4)}
.spread{display:grid;grid-template-columns:1fr 1fr;gap:0;border-radius:10px;overflow:hidden;min-height:560px;animation:pageIn 440ms cubic-bezier(.22,1,.36,1)}
@keyframes pageIn{from{opacity:.55;transform:rotateY(-8deg) scale(.985)}to{opacity:1;transform:rotateY(0) scale(1)}}
.page{position:relative;background:#f6f2e8 ${paperData ? `url('${paperData}') center/cover` : ''};color:#162138;padding:16px 22px 14px;display:flex;flex-direction:column;overflow:hidden;border:1px solid #c9bfab}
.page::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(246,242,232,.86) 45%,rgba(246,242,232,.34) 100%);pointer-events:none}
.page>*{position:relative;z-index:2}
.page.left{border-radius:9px 0 0 9px;box-shadow:inset -16px 0 24px -18px rgba(11,23,52,.4)}
.page.right{border-radius:0 9px 9px 0;box-shadow:inset 16px 0 24px -18px rgba(11,23,52,.4)}
.p-head{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid rgba(22,33,56,.2);padding-bottom:7px;margin-bottom:12px;font-size:10px;letter-spacing:.14em;font-weight:700}
.p-head span:first-child b{color:#8c5a1f;margin-right:6px}
.p-body{flex:1;display:flex;flex-direction:column;gap:10px}
.p-foot{display:flex;justify-content:space-between;border-top:1px solid rgba(22,33,56,.14);padding-top:6px;margin-top:10px;font-size:8.5px;letter-spacing:.14em;color:#5b6577}
.box{border:1px solid rgba(22,33,56,.24);background:rgba(255,255,255,.55)}
.box-head{background:#0b1734;color:#f2da9c;padding:5px 9px;font-size:8.5px;font-weight:700;letter-spacing:.14em}
.grid2{display:grid;grid-template-columns:1fr 1fr}
.cell{padding:7px 9px;border-bottom:1px solid rgba(22,33,56,.14);border-right:1px solid rgba(22,33,56,.14);font-size:10.5px}
.cell small{display:block;font-size:7px;font-weight:700;letter-spacing:.12em;opacity:.62;margin-bottom:2px}
.photo-row{display:grid;grid-template-columns:116px 1fr;gap:12px;align-items:start}
.photo{width:116px;aspect-ratio:3/3.8;object-fit:cover;object-position:top;border:2px solid rgba(11,23,52,.45);border-radius:3px;background:#e4e7ec}
.mrz{background:#ebe5d5;border-top:1px solid rgba(22,33,56,.25);padding:10px 14px;margin:auto -22px -14px;font-size:10.5px;line-height:1.5;letter-spacing:.09em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.visa{position:relative;display:block;text-decoration:none;color:#162138;border:1px solid;border-radius:6px;overflow:hidden;box-shadow:0 6px 14px -6px rgba(11,23,52,.35);transition:transform 180ms ease}
.visa:hover{transform:translateY(-2px) scale(1.01)!important}
.visa-head{display:flex;justify-content:space-between;color:#fff;padding:5px 12px 5px 10px;font-size:9.5px;letter-spacing:.12em}
.visa-body{position:relative;display:grid;grid-template-columns:48px 1fr;gap:8px;padding:8px 16px 8px 10px}
.visa-code{border:1px solid rgba(22,33,56,.25);background:rgba(255,255,255,.65);border-radius:3px;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 2px;font-size:11px;gap:2px}
.visa-code small{font-size:7px;opacity:.75}
.visa-fields{min-width:0}
.vf-title small{font-size:6.5px;font-weight:700;letter-spacing:.12em;opacity:.6}
.vf-title div{font-family:"Cinzel",serif;font-weight:700;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vf-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:5px}
.vf-row small{display:block;font-size:6px;font-weight:700;letter-spacing:.1em;opacity:.55}
.vf-row b{font-family:"IBM Plex Mono",monospace;font-size:8.5px}
.vf-cat{margin-top:4px;font-size:8px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.visa-cancel{position:absolute;bottom:4px;right:14px;border:1.5px dashed #1c3568;color:#1c3568;border-radius:999px;padding:3px 6px;font-size:6.5px;font-weight:700;text-align:center;line-height:1.15;opacity:.62;transform:rotate(-10deg)}
.visa-mrz{border-top:1px solid rgba(22,33,56,.16);background:rgba(255,255,255,.78);padding:4px 10px;font-family:"IBM Plex Mono",monospace;font-size:8px;line-height:1.35;letter-spacing:.08em}
.visa-foil{position:absolute;top:0;bottom:0;right:0;width:8px;background:linear-gradient(180deg,#d6b267,#f4e5b8,#a5d3cf,#c59b47);opacity:.82}
.stamp-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px;place-items:center;padding-top:4px}
.stamp{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border:2px solid;padding:8px;opacity:.86;mix-blend-mode:multiply;font-size:9px;width:136px;min-height:92px}
.stamp.round{border-radius:999px;border-style:dashed;width:112px;height:112px}
.stamp.oval{border-radius:999px;height:94px}
.stamp.hex{border-radius:6px;border-style:double}
.stamp.rect{border-radius:3px}
.stamp.navy{color:#1c3568;border-color:#1c3568}.stamp.indigo{color:#39306b;border-color:#39306b}
.stamp.saffron{color:#9e5214;border-color:#9e5214}.stamp.emerald{color:#1c5e4a;border-color:#1c5e4a}
.stamp.crimson{color:#8c2332;border-color:#8c2332}
.stamp b{font-family:"Cinzel",serif;font-size:10.5px;margin:2px 0}.stamp .big{font-family:"IBM Plex Mono",monospace;font-size:12px;font-weight:700}
.bar{margin-top:16px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center;background:rgba(11,14,20,.82);border:1px solid rgba(255,255,255,.12);padding:8px 12px;border-radius:8px}
.bar button{border:none;background:transparent;color:#c2c7d4;padding:6px 11px;border-radius:5px;font-size:11px;font-weight:600;cursor:pointer}
.bar button.active{background:#d6b267;color:#0b1734}
.bar button:hover:not(.active){background:rgba(255,255,255,.1);color:#fff}
body.uv .page{background:#171530!important;color:#e6eeff!important}
body.uv .page::before{background:radial-gradient(circle at 50% 40%,rgba(68,62,190,.3),rgba(13,12,30,.94))!important}
body.uv .stamp{color:#4ff8d2!important;border-color:#4ff8d2!important;mix-blend-mode:normal!important;filter:drop-shadow(0 0 6px rgba(79,248,210,.7))}
body.uv .visa{background:#1a183b!important;color:#e6eeff!important;border-color:#4ff8d2!important}
body.uv .mrz{background:#0e0c24!important;color:#4ff8d2!important}
.hidden{display:none!important}
@media(max-width:780px){.spread{grid-template-columns:1fr}.page.left{border-radius:9px 9px 0 0}.page.right{border-radius:0 0 9px 9px}.nav-arrow{display:none}}
</style>
</head>
<body>
<div class="top-meta">
  <p class="mono">${escapeHtml(profile.originTag)} · @${escapeHtml(profile.handle)} · ${escapeHtml(profile.passportNo)}</p>
  <h1 class="display">${escapeHtml(profile.fullName)} — Builder Passport</h1>
</div>

<div class="stage">
  <button class="nav-arrow" id="prevBtn" aria-label="Previous spread">‹</button>

  <button id="coverView" class="cover" aria-label="Open Passport">
    <div class="tricolor"><span></span><span></span><span></span></div>
    <div>
      <div class="deva gold" style="font-size:21px;font-weight:700">बिल्डर पासपोर्ट</div>
      <div class="display gold" style="font-size:23px;font-weight:700;letter-spacing:.18em;margin-top:4px">BUILDER PASSPORT</div>
      <div class="deva" style="font-size:11px;color:#e8cf91;margin-top:6px">भारतीय मूल के डेवलपर</div>
    </div>
    <div>
      ${emblemData ? `<img class="emblem" src="${emblemData}" alt="Developer crest" />` : `<div style="width:150px;height:150px;border-radius:50%;border:2px solid #d6b267;display:flex;align-items:center;justify-content:center;color:#f2da9c" class="display">IND</div>`}
      <div class="deva" style="font-size:11px;color:#e8cf91;margin-top:6px;letter-spacing:.14em">कोड · निर्माण · समर्पण</div>
    </div>
    <div>
      <div class="display gold" style="font-size:13px;letter-spacing:.2em">REPUBLIC OF CODE · INDIA</div>
      <div class="display" style="font-size:17px;font-weight:700;color:#f2da9c;letter-spacing:.14em;margin-top:6px">${escapeHtml(profile.fullName.toUpperCase())}</div>
      <div class="mono" style="font-size:10px;color:#d6b267;margin-top:6px;letter-spacing:.14em">CLICK TO OPEN PASSPORT</div>
    </div>
  </button>

  <div id="bookView" class="book hidden">
    <!-- Spread 1 -->
    <div class="spread" data-spread="1">
      <section class="page left">
        <div class="p-head"><span><b>01</b>ISSUANCE &amp; OBSERVATION</span><span class="mono">IND</span></div>
        <div class="p-body">
          <div class="box" style="text-align:center;padding:12px">
            <div class="deva" style="font-size:12px;color:#8c5a1f;font-weight:700">आधिकारिक बिल्डर पासपोर्ट · भारत</div>
            <div class="display" style="font-size:11px;font-weight:700;letter-spacing:.16em;margin-top:3px">OFFICIAL BUILDER CREDENTIAL</div>
          </div>
          <p style="font-size:11px;line-height:1.55;margin:4px 0;text-align:center">This document certifies that <b>${escapeHtml(profile.fullName.toUpperCase())}</b> (<span class="mono">@${escapeHtml(profile.handle)}</span>) is authorized to architect, ship, and collaborate on web, AI, and full-stack software systems.</p>
          <div class="box grid2">
            <div class="cell"><small>ISSUING AUTHORITY</small><b>${escapeHtml(profile.issuingAuthority)}</b></div>
            <div class="cell"><small>DATE OF ISSUE</small><b class="mono">${escapeHtml(profile.dateOfIssue)}</b></div>
            <div class="cell"><small>BASE</small><b>${escapeHtml(profile.placeOfBase)}</b></div>
            <div class="cell"><small>CLASS</small><b class="mono">DEV / TYPE-P</b></div>
            <div class="cell" style="grid-column:1/-1;border-bottom:none"><small>SUMMARY</small>${escapeHtml(profile.summary)}</div>
          </div>
          <div class="box" style="padding:10px;margin-top:auto">
            <div style="font-size:8px;letter-spacing:.14em;opacity:.65">EMAIL · GITHUB · LINKEDIN</div>
            <div class="mono" style="font-size:10px;margin-top:4px">${escapeHtml(profile.email)} · github.com/${escapeHtml(profile.handle)}</div>
          </div>
        </div>
        <div class="p-foot mono"><span>${escapeHtml(profile.passportNo)}</span><span>REPUBLIC OF CODE</span></div>
      </section>
      <section class="page right">
        <div class="p-head"><span><b>02</b>IDENTITY &amp; BIO-DATA</span><span class="mono">IND</span></div>
        <div class="p-body">
          <div class="photo-row">
            ${portraitData ? `<img class="photo" src="${portraitData}" alt="${escapeHtml(profile.fullName)}" />` : `<div class="photo" style="display:flex;align-items:center;justify-content:center;font-weight:700;color:#0b1734">${escapeHtml(profile.givenNames.slice(0,1)+profile.surname.slice(0,1))}</div>`}
            <div class="box grid2">
              <div class="cell"><small>TYPE</small><b class="mono">P / IND</b></div>
              <div class="cell"><small>PASSPORT NO</small><b class="mono">${escapeHtml(profile.passportNo)}</b></div>
              <div class="cell" style="grid-column:1/-1"><small>SURNAME</small><b class="display">${escapeHtml(profile.surname)}</b></div>
              <div class="cell" style="grid-column:1/-1"><small>GIVEN NAMES</small><b class="display">${escapeHtml(profile.givenNames)}</b></div>
              <div class="cell"><small>NATIONALITY</small><b>${escapeHtml(profile.nationality)}</b></div>
              <div class="cell"><small>REPOS</small><b class="mono">${ghUser.public_repos}</b></div>
              <div class="cell" style="grid-column:1/-1;border-bottom:none"><small>EDUCATION</small><b>${escapeHtml(edu?.degree || 'B.E. Computer Engineering')}</b></div>
            </div>
          </div>
          <div class="box" style="padding:8px 10px;font-size:10px">
            <div style="font-size:7px;font-weight:700;letter-spacing:.12em;opacity:.6">SERVICE &amp; INTERNSHIPS</div>
            ${profile.experience.slice(0,2).map(e => `<div style="margin-top:5px"><b>${escapeHtml(e.role)}</b> · ${escapeHtml(e.organization)} <span class="mono" style="opacity:.7">(${escapeHtml(e.period)})</span></div>`).join('')}
          </div>
          <div class="mrz mono">${escapeHtml(mrz1)}<br>${escapeHtml(mrz2)}</div>
        </div>
        <div class="p-foot mono" style="border:none"><span></span><span></span></div>
      </section>
    </div>

    <!-- Spread 2: Country-Style GitHub Repo Visas -->
    <div class="spread hidden" data-spread="2">
      <section class="page left">
        <div class="p-head"><span><b>03</b>REPOSITORY VISAS</span><span class="mono">IND</span></div>
        <div class="p-body">${featuredRepos.slice(0,2).map((r,i)=>renderVisa(r,i)).join('')}</div>
        <div class="p-foot mono"><span>${escapeHtml(profile.passportNo)}</span><span>TAP ANY VISA TO OPEN REPO</span></div>
      </section>
      <section class="page right">
        <div class="p-head"><span><b>04</b>VISAS · CONTINUED</span><span class="mono">IND</span></div>
        <div class="p-body">${featuredRepos.slice(2,4).map((r,i)=>renderVisa(r,i+2)).join('')}</div>
        <div class="p-foot mono"><span>${escapeHtml(profile.passportNo)}</span><span>GITHUB.COM/${escapeHtml(profile.handle.toUpperCase())}</span></div>
      </section>
    </div>

    <!-- Spread 3: More Visas + Language Experience Stamps -->
    <div class="spread hidden" data-spread="3">
      <section class="page left">
        <div class="p-head"><span><b>05</b>VISAS · CONTINUED</span><span class="mono">IND</span></div>
        <div class="p-body">${featuredRepos.slice(4,6).map((r,i)=>renderVisa(r,i+1)).join('')}</div>
        <div class="p-foot mono"><span>${escapeHtml(profile.passportNo)}</span><span>SOURCE: GITHUB</span></div>
      </section>
      <section class="page right">
        <div class="p-head"><span><b>06</b>LANGUAGE EXPERIENCE</span><span class="mono">${formatKb(totalBytes)}</span></div>
        <div class="p-body">
          <div class="stamp-grid">
            ${langEntries.map(l => `<div class="stamp ${l.shape} ${l.tone}" style="transform:rotate(${l.rot}deg)"><span class="mono">${escapeHtml(l.lang.slice(0,3).toUpperCase())} · IND</span><b>${escapeHtml(l.lang.toUpperCase())}</b><span class="big">${l.pct}%</span><span>${formatKb(l.bytes)}</span></div>`).join('')}
          </div>
          <div class="box" style="margin-top:auto;padding:8px 10px;font-size:10px">
            <div style="font-size:7.5px;font-weight:700;letter-spacing:.12em;opacity:.65">DIRECT CHANNELS</div>
            <div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:12px">
              <a href="${safeUrl(`mailto:${profile.email}`)}" style="color:#0b1734;font-weight:700">${escapeHtml(profile.email)}</a>
              <a href="${safeUrl(profile.githubUrl)}" target="_blank" rel="noopener noreferrer" style="color:#0b1734;font-weight:700">GitHub</a>
              <a href="${safeUrl(profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" style="color:#0b1734;font-weight:700">LinkedIn</a>
            </div>
          </div>
        </div>
        <div class="p-foot mono"><span>${escapeHtml(profile.passportNo)}</span><span>REPUBLIC OF CODE</span></div>
      </section>
    </div>
  </div>

  <button class="nav-arrow" id="nextBtn" aria-label="Next spread">›</button>
</div>

<div class="bar">
  <button data-go="0" class="active">Cover</button>
  <button data-go="1">01 Bio-Data</button>
  <button data-go="2">02 Repo Visas</button>
  <button data-go="3">03 Skills &amp; Contact</button>
  <button id="uvBtn">UV Light</button>
</div>

<script>
let idx = 0;
const cover = document.getElementById('coverView');
const book = document.getElementById('bookView');
const spreads = [...document.querySelectorAll('.spread')];
const navBtns = [...document.querySelectorAll('.bar button[data-go]')];
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
function show(n){
  idx = Math.max(0, Math.min(3, n));
  cover.classList.toggle('hidden', idx !== 0);
  book.classList.toggle('hidden', idx === 0);
  spreads.forEach(s => s.classList.toggle('hidden', Number(s.dataset.spread) !== idx));
  navBtns.forEach(b => b.classList.toggle('active', Number(b.dataset.go) === idx));
  prevBtn.disabled = idx === 0;
  nextBtn.disabled = idx === 3;
}
cover.addEventListener('click', () => show(1));
cover.addEventListener('mousemove', e => {
  const r = cover.getBoundingClientRect();
  const rx = (0.5 - (e.clientY - r.top)/r.height)*10;
  const ry = ((e.clientX - r.left)/r.width - 0.5)*12;
  cover.style.transform = 'rotateX('+rx+'deg) rotateY('+ry+'deg)';
});
cover.addEventListener('mouseleave', () => cover.style.transform = '');
navBtns.forEach(b => b.addEventListener('click', () => show(Number(b.dataset.go))));
prevBtn.addEventListener('click', () => show(idx - 1));
nextBtn.addEventListener('click', () => show(idx + 1));
document.getElementById('uvBtn').addEventListener('click', e => {
  document.body.classList.toggle('uv');
  e.target.textContent = document.body.classList.contains('uv') ? 'UV Light: On' : 'UV Light';
});
window.addEventListener('keydown', e => {
  if(e.key==='ArrowRight') show(idx+1);
  if(e.key==='ArrowLeft') show(idx-1);
});
show(0);
</script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.fullName.replace(/\s+/g, '-')}-Builder-Passport.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
