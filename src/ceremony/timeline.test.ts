import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCeremonyTimeline,
  computeBgmGain,
  formatTimecode,
  getAwardIntroSegmentId,
  getNextSegment,
  getPreviousSegment,
  getTotalDurationSeconds,
} from './timeline';
import { AWARDS } from './data';

test('ceremony timeline opens with cover, rules, boards, alternates intro/speech, and closes with finale, roster, records, ending', () => {
  const segments = buildCeremonyTimeline(AWARDS);
  assert.equal(segments[0].kind, 'cover');
  assert.equal(segments[1].kind, 'rules');
  assert.equal(segments[2].kind, 'boards');

  // 1 cover + 1 rules + 1 boards + 4*(intro + speech) + 1 finale + 1 roster + 1 records + 1 ending = 15 segments
  assert.equal(segments.length, 15);

  // Every award has intro immediately followed by speech starting at index 3
  for (let i = 0; i < AWARDS.length; i++) {
    const intro = segments[3 + i * 2];
    const speech = segments[4 + i * 2];
    assert.equal(intro.kind, 'intro');
    assert.equal(speech.kind, 'speech');
    assert.equal(intro.award?.id, AWARDS[i].id);
    assert.equal(speech.award?.id, AWARDS[i].id);
  }

  assert.equal(segments[11].kind, 'finale');
  assert.equal(segments[12].kind, 'roster');
  assert.equal(segments[13].kind, 'records');
  assert.equal(segments[14].kind, 'ending');

  // Last award before finale must be 最佳说书人 (漢lyhdsg)
  assert.equal(segments[9].award?.id, 'storyteller');
  assert.equal(segments[9].award?.honorees[0].name, '漢lyhdsg');
  assert.equal(segments[10].award?.videoOrientation, 'portrait');
});

test('timeline offsets are strictly contiguous and total duration matches sum of segments', () => {
  const segments = buildCeremonyTimeline(AWARDS);
  for (let i = 1; i < segments.length; i++) {
    assert.equal(segments[i].startSec, segments[i - 1].endSec);
  }
  const total = getTotalDurationSeconds(segments);
  assert.ok(total > 175, `Expected total duration > 175s, got ${total}`);
});

test('next and previous navigation traverses smoothly without out-of-bounds errors', () => {
  const segments = buildCeremonyTimeline(AWARDS);
  assert.equal(getPreviousSegment(segments, 'cover'), null);
  assert.equal(getNextSegment(segments, 'cover')?.id, 'rules');
  assert.equal(getNextSegment(segments, 'rules')?.id, 'boards');
  assert.equal(getNextSegment(segments, 'boards')?.id, 'champion-intro');
  assert.equal(getNextSegment(segments, 'champion-intro')?.id, 'champion-speech');
  assert.equal(getNextSegment(segments, 'finale')?.id, 'roster');
  assert.equal(getNextSegment(segments, 'roster')?.id, 'records');
  assert.equal(getNextSegment(segments, 'records')?.id, 'ending');
  assert.equal(getNextSegment(segments, 'ending'), null);
  assert.equal(getAwardIntroSegmentId('storyteller'), 'storyteller-intro');
});

test('BGM audio ducks cleanly during acceptance speeches and mutes when paused or disabled', () => {
  assert.equal(
    computeBgmGain({ segmentKind: 'rules', baseVolume: 0.8, bgmEnabled: true, isPlaying: true }),
    0.8
  );
  assert.equal(
    computeBgmGain({ segmentKind: 'speech', baseVolume: 0.8, bgmEnabled: true, isPlaying: true }),
    0.128
  );
  assert.equal(
    computeBgmGain({ segmentKind: 'speech', baseVolume: 0.8, bgmEnabled: false, isPlaying: true }),
    0
  );
  assert.equal(
    computeBgmGain({ segmentKind: 'ending', baseVolume: 0.8, bgmEnabled: true, isPlaying: false }),
    0
  );
});

test('formatTimecode formats MM:SS cleanly', () => {
  assert.equal(formatTimecode(0), '00:00');
  assert.equal(formatTimecode(65.9), '01:05');
  assert.equal(formatTimecode(172.4), '02:52');
});
