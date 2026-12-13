import {
  AWARDS,
  BOARDS_DURATION_SEC,
  COVER_DURATION_SEC,
  ENDING_DURATION_SEC,
  FINALE_DURATION_SEC,
  RECORDS_DURATION_SEC,
  ROSTER_DURATION_SEC,
  RULES_DURATION_SEC,
  type AwardItem,
  type AwardRankKey,
} from './data';

export type SegmentKind =
  | 'cover'
  | 'rules'
  | 'boards'
  | 'intro'
  | 'speech'
  | 'finale'
  | 'roster'
  | 'records'
  | 'ending';

export interface CeremonySegment {
  id: string;
  kind: SegmentKind;
  label: string;
  durationSec: number;
  startSec: number;
  endSec: number;
  award?: AwardItem;
}

export function buildCeremonyTimeline(awards: AwardItem[] = AWARDS): CeremonySegment[] {
  const raw: Array<Omit<CeremonySegment, 'startSec' | 'endSec'>> = [
    {
      id: 'cover',
      kind: 'cover',
      label: '开场封面',
      durationSec: COVER_DURATION_SEC,
    },
    {
      id: 'rules',
      kind: 'rules',
      label: '赛制介绍',
      durationSec: RULES_DURATION_SEC,
    },
    {
      id: 'boards',
      kind: 'boards',
      label: '比赛板子',
      durationSec: BOARDS_DURATION_SEC,
    },
  ];

  for (const award of awards) {
    raw.push({
      id: `${award.id}-intro`,
      kind: 'intro',
      label: `${award.rankLabel}介绍`,
      durationSec: award.introDurationSec,
      award,
    });
    raw.push({
      id: `${award.id}-speech`,
      kind: 'speech',
      label: `${award.rankLabel}感言`,
      durationSec: award.videoDurationSec,
      award,
    });
  }

  raw.push({
    id: 'finale',
    kind: 'finale',
    label: '闭幕荣耀榜',
    durationSec: FINALE_DURATION_SEC,
  });

  raw.push({
    id: 'roster',
    kind: 'roster',
    label: '参赛与致谢',
    durationSec: ROSTER_DURATION_SEC,
  });

  raw.push({
    id: 'records',
    kind: 'records',
    label: '比赛记录',
    durationSec: RECORDS_DURATION_SEC,
  });

  raw.push({
    id: 'ending',
    kind: 'ending',
    label: '结束封面',
    durationSec: ENDING_DURATION_SEC,
  });

  let cursor = 0;
  return raw.map((seg) => {
    const startSec = Number(cursor.toFixed(2));
    const endSec = Number((cursor + seg.durationSec).toFixed(2));
    cursor = endSec;
    return {
      ...seg,
      startSec,
      endSec,
    };
  });
}

export function getTotalDurationSeconds(segments: CeremonySegment[]): number {
  if (segments.length === 0) return 0;
  return segments[segments.length - 1].endSec;
}

export function getSegmentIndex(segments: CeremonySegment[], id: string): number {
  return segments.findIndex((s) => s.id === id);
}

export function getNextSegment(
  segments: CeremonySegment[],
  currentId: string
): CeremonySegment | null {
  const idx = getSegmentIndex(segments, currentId);
  if (idx < 0 || idx >= segments.length - 1) return null;
  return segments[idx + 1];
}

export function getPreviousSegment(
  segments: CeremonySegment[],
  currentId: string
): CeremonySegment | null {
  const idx = getSegmentIndex(segments, currentId);
  if (idx <= 0) return null;
  return segments[idx - 1];
}

export function getAwardIntroSegmentId(awardId: AwardRankKey): string {
  return `${awardId}-intro`;
}

export function computeBgmGain(params: {
  segmentKind: SegmentKind;
  baseVolume: number;
  bgmEnabled: boolean;
  isPlaying: boolean;
}): number {
  const { segmentKind, baseVolume, bgmEnabled, isPlaying } = params;
  if (!bgmEnabled || !isPlaying) return 0;
  const clamped = Math.max(0, Math.min(1, baseVolume));
  if (segmentKind === 'speech') {
    return Number((clamped * 0.16).toFixed(3));
  }
  return Number(clamped.toFixed(3));
}

export function formatTimecode(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
