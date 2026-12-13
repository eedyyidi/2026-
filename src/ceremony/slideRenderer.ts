import {
  AWARDS,
  CEREMONY_SUBTITLE,
  CEREMONY_TITLE,
  COMPETITION_RULES,
  MATCH_RECORDS,
  PARTICIPANT_ROSTER,
  SCRIPT_BOARDS,
  type AwardItem,
  type GalleryImageItem,
} from '../ceremony/data';

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const chars = Array.from(text);
  const lines: string[] = [];
  let current = '';
  for (const ch of chars) {
    const test = current + ch;
    if (ctx.measureText(test).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = ch;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function drawSpotlightBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  crimsonGlow: boolean
) {
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.2, 20, w * 0.5, h * 0.35, w * 0.65);
  if (crimsonGlow) {
    grad.addColorStop(0, 'rgba(200, 30, 43, 0.36)');
    grad.addColorStop(0.45, 'rgba(230, 184, 77, 0.16)');
    grad.addColorStop(1, 'rgba(9, 9, 11, 0.98)');
  } else {
    grad.addColorStop(0, 'rgba(230, 184, 77, 0.26)');
    grad.addColorStop(0.5, 'rgba(200, 30, 43, 0.09)');
    grad.addColorStop(1, 'rgba(9, 9, 11, 0.98)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Outer & inner ceremonial frame
  ctx.strokeStyle = 'rgba(230, 184, 77, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, w - 72, h - 72);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 1;
  ctx.strokeRect(48, 48, w - 96, h - 96);
}

function renderCoverSlide(w: number, h: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  drawSpotlightBackdrop(ctx, w, h, false);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6b84d';
  ctx.font = '600 22px "Noto Sans SC", sans-serif';
  ctx.fillText(`2026 ANNUAL CEREMONY · ${CEREMONY_SUBTITLE}`, w / 2, 255);

  ctx.fillStyle = '#fff9ec';
  ctx.font = '900 76px "Noto Serif SC", serif';
  ctx.fillText(CEREMONY_TITLE, w / 2, 365);

  ctx.strokeStyle = 'rgba(230, 184, 77, 0.5)';
  ctx.beginPath();
  ctx.moveTo(w / 2 - 180, 425);
  ctx.lineTo(w / 2 + 180, 425);
  ctx.stroke();

  ctx.fillStyle = '#e6b84d';
  ctx.font = '600 24px "Noto Sans SC", sans-serif';
  ctx.fillText('荣誉表彰盛典 · 正式启幕', w / 2, 480);

  return canvas.toDataURL('image/png');
}

function renderRulesSlide(w: number, h: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  drawSpotlightBackdrop(ctx, w, h, false);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6b84d';
  ctx.font = '600 20px "Noto Sans SC", sans-serif';
  ctx.fillText('PROLOGUE · 小糖人评选机制升级', w / 2, 108);

  ctx.fillStyle = '#fff9ec';
  ctx.font = '900 34px "Noto Serif SC", serif';
  const leadLines = wrapTextLines(ctx, COMPETITION_RULES.lead, 960);
  leadLines.forEach((line, i) => {
    ctx.fillText(line, w / 2, 170 + i * 48);
  });

  // Card box
  const boxX = 140;
  const boxY = 258;
  const boxW = w - 280;
  const boxH = 365;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeStyle = 'rgba(230, 184, 77, 0.32)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(boxX, boxY, boxW, boxH);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#e6b84d';
  ctx.font = '700 22px "Noto Sans SC", sans-serif';
  ctx.fillText('重点规则：', boxX + 44, boxY + 52);

  ctx.fillStyle = '#f2ece0';
  ctx.font = '500 22px "Noto Sans SC", sans-serif';
  let lineY = boxY + 102;
  for (const point of COMPETITION_RULES.points) {
    const wrapped = wrapTextLines(ctx, point, boxW - 88);
    for (const seg of wrapped) {
      ctx.fillText(seg, boxX + 44, lineY);
      lineY += 36;
    }
    lineY += 12;
  }

  return canvas.toDataURL('image/png');
}

async function renderGallerySlide(params: {
  eyebrow: string;
  title: string;
  items: GalleryImageItem[];
  w: number;
  h: number;
}): Promise<string> {
  const { eyebrow, title, items, w, h } = params;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  drawSpotlightBackdrop(ctx, w, h, false);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6b84d';
  ctx.font = '600 18px "Noto Sans SC", sans-serif';
  ctx.fillText(eyebrow, w / 2, 92);

  ctx.fillStyle = '#fff9ec';
  ctx.font = '900 40px "Noto Serif SC", serif';
  ctx.fillText(title, w / 2, 144);

  const loaded = await Promise.all(items.map((it) => loadImage(it.src)));
  const count = items.length;
  const marginX = 76;
  const gap = 22;
  const cardW = (w - marginX * 2 - gap * (count - 1)) / count;
  const cardTop = 178;
  const imgBoxH = 408;

  items.forEach((item, idx) => {
    const x = marginX + idx * (cardW + gap);
    const img = loaded[idx];

    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    ctx.fillRect(x, cardTop, cardW, imgBoxH + 68);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, cardTop, cardW, imgBoxH + 68);

    const pad = 10;
    const availW = cardW - pad * 2;
    const availH = imgBoxH - pad * 2;
    const scale = Math.min(availW / img.naturalWidth, availH / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const drawX = x + (cardW - drawW) / 2;
    const drawY = cardTop + pad + (availH - drawH) / 2;

    ctx.drawImage(img, drawX, drawY, drawW, drawH);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#e6b84d';
    ctx.font = '600 15px "Noto Sans SC", sans-serif';
    ctx.fillText(item.roundLabel, x + 12, cardTop + imgBoxH + 22);

    ctx.fillStyle = '#fff9ec';
    ctx.font = '700 20px "Noto Serif SC", serif';
    ctx.fillText(item.title, x + 12, cardTop + imgBoxH + 50);
  });

  return canvas.toDataURL('image/jpeg', 0.92);
}

function renderIntroSlide(award: AwardItem, w: number, h: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  drawSpotlightBackdrop(ctx, w, h, Boolean(award.isGrandFinale));

  ctx.textAlign = 'left';
  ctx.fillStyle = '#e6b84d';
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText(`CHAPTER ${award.chapterNumber} / ${award.rankSubtitle}`, 84, 108);

  ctx.textAlign = 'center';
  ctx.fillStyle = award.isGrandFinale ? '#ff8f8f' : '#e6b84d';
  ctx.font = '700 28px "Noto Sans SC", sans-serif';
  ctx.fillText(
    award.isGrandFinale
      ? '最最最重要的压轴大奖 · 最佳说书人'
      : `2026年病友赛 · ${award.rankLabel}`,
    w / 2,
    210
  );

  if (award.honorees.length === 1) {
    const person = award.honorees[0];
    ctx.fillStyle = '#fff9ec';
    ctx.font = '900 76px "Noto Serif SC", serif';
    ctx.fillText(person.name, w / 2, 318);

    ctx.fillStyle = '#e6b84d';
    ctx.font = '700 34px "JetBrains Mono", "Noto Sans SC", sans-serif';
    ctx.fillText(
      typeof person.votes === 'number' ? `${person.votes} 票` : person.note ?? '',
      w / 2,
      382
    );
  } else {
    const positions = [w * 0.32, w * 0.68];
    award.honorees.forEach((person, idx) => {
      const cx = positions[idx];
      ctx.fillStyle = '#fff9ec';
      ctx.font = '900 54px "Noto Serif SC", serif';
      ctx.fillText(person.name, cx, 310);

      if (typeof person.votes === 'number') {
        ctx.fillStyle = '#e6b84d';
        ctx.font = '700 30px "JetBrains Mono", "Noto Sans SC", sans-serif';
        ctx.fillText(`${person.votes} 票`, cx, 368);
      }
    });
  }

  ctx.fillStyle = '#dbd5ca';
  ctx.font = '400 24px "Noto Sans SC", sans-serif';
  const lines = wrapTextLines(ctx, award.citation, 920);
  lines.slice(0, 3).forEach((line, idx) => {
    ctx.fillText(line, w / 2, 460 + idx * 38);
  });

  ctx.fillStyle = '#a8a196';
  ctx.font = '500 20px "Noto Sans SC", sans-serif';
  ctx.fillText(award.highlights.join('  ·  '), w / 2, 620);

  return canvas.toDataURL('image/png');
}

function renderFinaleSlide(w: number, h: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  drawSpotlightBackdrop(ctx, w, h, false);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6b84d';
  ctx.font = '600 22px "Noto Sans SC", sans-serif';
  ctx.fillText('2026 HONOR ROLL · 荣耀榜', w / 2, 130);

  ctx.fillStyle = '#fff9ec';
  ctx.font = '900 52px "Noto Serif SC", serif';
  ctx.fillText(`${CEREMONY_TITLE} · 荣耀榜`, w / 2, 200);

  let y = 290;
  for (const award of AWARDS) {
    const names = award.honorees
      .map((h) => (typeof h.votes === 'number' ? `${h.name}（${h.votes}票）` : h.name))
      .join('、');
    ctx.fillStyle = award.isGrandFinale ? '#ff9d9d' : '#e6b84d';
    ctx.font = '700 26px "Noto Sans SC", sans-serif';
    ctx.fillText(`${award.rankLabel}：${names}`, w / 2, y);
    y += 66;
  }

  ctx.fillStyle = '#b5aea2';
  ctx.font = '400 22px "Noto Sans SC", sans-serif';
  ctx.fillText('感谢全体参赛选手与观众，明年病友赛再会！', w / 2, 610);

  return canvas.toDataURL('image/png');
}

function renderRosterSlide(w: number, h: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  drawSpotlightBackdrop(ctx, w, h, false);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6b84d';
  ctx.font = '600 20px "Noto Sans SC", sans-serif';
  ctx.fillText('2026 PARTICIPANT ROSTER · 参赛选手与特别致谢', w / 2, 102);

  ctx.fillStyle = '#fff9ec';
  ctx.font = '900 40px "Noto Serif SC", serif';
  ctx.fillText(`${CEREMONY_TITLE} · 全部参赛选手名单`, w / 2, 156);

  // Storyteller & Travelers row
  ctx.fillStyle = '#ff9d9d';
  ctx.font = '700 22px "Noto Sans SC", sans-serif';
  const travelerText = PARTICIPANT_ROSTER.travelers
    .map((t) => `${t.role}：${t.name}`)
    .join('    ');
  ctx.fillText(
    `说书人：${PARTICIPANT_ROSTER.storyteller}    ${travelerText}`,
    w / 2,
    210
  );

  // 15 numbered players in a 3-column x 5-row grid
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ece6da';
  ctx.font = '500 22px "Noto Sans SC", sans-serif';
  const cols = 3;
  const startX = 175;
  const colW = 340;
  const startY = 274;
  const rowH = 50;
  PARTICIPANT_ROSTER.players.forEach((player, idx) => {
    const col = Math.floor(idx / 5);
    const row = idx % 5;
    if (col < cols) {
      ctx.fillText(player, startX + col * colW, startY + row * rowH);
    }
  });

  // Acknowledgements divider & lines
  ctx.strokeStyle = 'rgba(230, 184, 77, 0.25)';
  ctx.beginPath();
  ctx.moveTo(140, 535);
  ctx.lineTo(w - 140, 535);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6b84d';
  ctx.font = '700 20px "Noto Sans SC", sans-serif';
  const ackFirstRow = PARTICIPANT_ROSTER.acknowledgements
    .slice(0, 3)
    .map((a) => `${a.label}：${a.value}`)
    .join('    ·    ');
  const ackSecondRow = PARTICIPANT_ROSTER.acknowledgements
    .slice(3)
    .map((a) => `${a.label}：${a.value}`)
    .join('    ·    ');
  ctx.fillText(`致谢  |  ${ackFirstRow}`, w / 2, 578);
  ctx.fillStyle = '#fff2ce';
  ctx.fillText(ackSecondRow, w / 2, 616);

  return canvas.toDataURL('image/png');
}

function renderEndingSlide(w: number, h: number): string {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  drawSpotlightBackdrop(ctx, w, h, false);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#e6b84d';
  ctx.font = '600 22px "Noto Sans SC", sans-serif';
  ctx.fillText('2026 GRAND FINALE · 圆满礼成', w / 2, 235);

  ctx.fillStyle = '#fff9ec';
  ctx.font = '900 72px "Noto Serif SC", serif';
  ctx.fillText(CEREMONY_TITLE, w / 2, 340);

  ctx.strokeStyle = 'rgba(230, 184, 77, 0.5)';
  ctx.beginPath();
  ctx.moveTo(w / 2 - 200, 396);
  ctx.lineTo(w / 2 + 200, 396);
  ctx.stroke();

  ctx.fillStyle = '#f3cd72';
  ctx.font = '700 32px "Noto Serif SC", serif';
  ctx.fillText('感谢每一位小糖人 · 江湖再会', w / 2, 462);

  ctx.fillStyle = '#b5aea2';
  ctx.font = '400 22px "Noto Sans SC", sans-serif';
  ctx.fillText('北语主楼513 · 2026 病友赛荣耀封存', w / 2, 526);

  return canvas.toDataURL('image/png');
}

export interface RenderedSlideSet {
  cover: string;
  rules: string;
  boards: string;
  intros: Record<string, string>;
  finale: string;
  roster: string;
  records: string;
  ending: string;
}

export async function generateExportSlides(): Promise<RenderedSlideSet> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  const W = 1280;
  const H = 720;
  const intros: Record<string, string> = {};
  for (const award of AWARDS) {
    intros[award.id] = renderIntroSlide(award, W, H);
  }
  const [boards, records] = await Promise.all([
    renderGallerySlide({
      eyebrow: 'SCRIPT BOARDS · 赛前板子总览',
      title: '2026年病友赛 · 四局比赛板子',
      items: SCRIPT_BOARDS,
      w: W,
      h: H,
    }),
    renderGallerySlide({
      eyebrow: 'MATCH RECORDS · 魔典复盘档案',
      title: '2026年病友赛 · 比赛记录',
      items: MATCH_RECORDS,
      w: W,
      h: H,
    }),
  ]);

  return {
    cover: renderCoverSlide(W, H),
    rules: renderRulesSlide(W, H),
    boards,
    intros,
    finale: renderFinaleSlide(W, H),
    roster: renderRosterSlide(W, H),
    records,
    ending: renderEndingSlide(W, H),
  };
}
