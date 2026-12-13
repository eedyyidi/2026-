export type AwardRankKey = 'champion' | 'runner-up' | 'third-place' | 'storyteller';

export interface HonoreePerson {
  name: string;
  votes?: number;
  note?: string;
}

export interface AwardItem {
  id: AwardRankKey;
  rankLabel: string;
  rankSubtitle: string;
  chapterNumber: string;
  honorees: HonoreePerson[];
  citation: string;
  highlights: string[];
  videoSrc: string;
  videoFileName: string;
  videoDurationSec: number;
  videoOrientation: 'landscape' | 'portrait';
  introDurationSec: number;
  isGrandFinale?: boolean;
}

export interface GalleryImageItem {
  id: string;
  roundLabel: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
}

export interface AcknowledgementItem {
  label: string;
  value: string;
}

export interface ParticipantRoster {
  storyteller: string;
  players: string[];
  travelers: Array<{ role: string; name: string }>;
  acknowledgements: AcknowledgementItem[];
}

export const CEREMONY_TITLE = '2026年病友赛表彰大会';
export const CEREMONY_SUBTITLE = '年度盛典 · 荣耀颁奖典礼';
export const CEREMONY_BGM_SRC = '/assets/award_bgm.mp3';

export const COVER_DURATION_SEC = 4.5;
export const RULES_DURATION_SEC = 6.0;
export const BOARDS_DURATION_SEC = 6.0;
export const FINALE_DURATION_SEC = 5.0;
export const ROSTER_DURATION_SEC = 6.5;
export const RECORDS_DURATION_SEC = 6.5;
export const ENDING_DURATION_SEC = 4.5;

export const COMPETITION_RULES = {
  title: '赛制介绍 · 全新升级',
  lead: '为了更好评选小糖人，避免冠军未来一整年抱怨评选不公，今年赛制升级了！！！',
  points: [
    '1、一共比赛4局；',
    '2、每人每局赛后选出心中本局4名小糖人，按全糖10分，七分糖，半糖，三分糖计分；',
    '3、匿名投票；',
    '4、第三局后进行一次中场积分统计并公示在黑板上，避免玩家以印象深刻最后一两局打分；',
    '5、总分最高者夺冠',
  ],
};

export const SCRIPT_BOARDS: GalleryImageItem[] = [
  {
    id: 'board-1',
    roundLabel: '第一局板子',
    title: '饮恨而终',
    subtitle: '作者：漢lyhdsg',
    src: '/assets/aistudio/88cf369c754feaee4119adb1c744388f_3f77494a.png',
    alt: '第一局比赛板子：饮恨而终',
  },
  {
    id: 'board-2',
    roundLabel: '第二局板子',
    title: '其乐无穷',
    subtitle: '2026年病友赛剧本一 · 作者：汉lyhdsg',
    src: '/assets/aistudio/bd5017a36e64a3d3c183ca3a0d6d6eaf_5627d47f.png',
    alt: '第二局比赛板子：其乐无穷',
  },
  {
    id: 'board-3',
    roundLabel: '第三局板子',
    title: '最佳病友',
    subtitle: '2026年病友赛剧本二 · 作者：汉lyhdsg',
    src: '/assets/aistudio/b78576c717f153945d38b88007e08ee6_14de0ca7.png',
    alt: '第三局比赛板子：最佳病友',
  },
  {
    id: 'board-4',
    roundLabel: '第四局板子',
    title: '各凭本事',
    subtitle: '作者：MtyJ',
    src: '/assets/aistudio/b723a5ef416aa379284c60f58b5b1e5b_5ed58b61.jpg',
    alt: '第四局比赛板子：各凭本事',
  },
];

export const MATCH_RECORDS: GalleryImageItem[] = [
  {
    id: 'record-1',
    roundLabel: '第一局记录',
    title: '饮恨而终',
    subtitle: '存活 5/16 · 魔典复盘记录',
    src: '/assets/aistudio/fc38b9843022bbe8ed380564742ea29f_f85963b5.jpg',
    alt: '第一局比赛记录：饮恨而终魔典',
  },
  {
    id: 'record-2',
    roundLabel: '第二局记录',
    title: '其乐无穷',
    subtitle: '存活 3/16 · 魔典复盘记录',
    src: '/assets/aistudio/7e62e660b1c2b854e3eb5e85e039e1eb_8e43f34e.jpg',
    alt: '第二局比赛记录：其乐无穷魔典',
  },
  {
    id: 'record-3',
    roundLabel: '第三局记录',
    title: '最佳病友',
    subtitle: '存活 3/16 · 魔典复盘记录',
    src: '/assets/aistudio/6b2b4923d00bd1d28fbb612f4da8855a_ba52485b.jpg',
    alt: '第三局比赛记录：最佳病友魔典',
  },
  {
    id: 'record-4',
    roundLabel: '第四局记录',
    title: '各凭本事',
    subtitle: '存活 2/16 · 魔典复盘记录',
    src: '/assets/aistudio/f13d62204d2860d8c3db47c3cd75e9cf_16c4c85e.jpg',
    alt: '第四局比赛记录：各凭本事魔典',
  },
];

export const PARTICIPANT_ROSTER: ParticipantRoster = {
  storyteller: '漢lyhdsg',
  players: [
    '1.A.S.C.ROSE',
    '2.日半',
    '3.不想起名字',
    '4.🐟🐼',
    '5.清欢',
    '6.皮蛋solo粥',
    '7.曼',
    '8.syin',
    '9.i',
    '10.eedy',
    '11.泽尔',
    '12.小花卷',
    '13.金丝熊',
    '14.璐璐鹿鹿路',
    '15.Kate',
  ],
  travelers: [
    { role: '旅行者1号', name: '高德莱克' },
    { role: '旅行者2号', name: '安得stand' },
  ],
  acknowledgements: [
    { label: '奖品赞助', value: 'A.S.C.ROSE' },
    { label: '奖状赞助', value: 'i' },
    { label: '零食赞助', value: '全体人员' },
    { label: '糖度赞助', value: '全体人员' },
    { label: '场地赞助', value: '北语主楼513' },
  ],
};

export const AWARDS: AwardItem[] = [
  {
    id: 'champion',
    rankLabel: '冠军',
    rankSubtitle: '2026年病友赛总决赛最高荣誉',
    chapterNumber: '01',
    honorees: [
      {
        name: '清欢',
        votes: 257,
        note: '全场最高票 · 断层登顶',
      },
    ],
    citation:
      '以 257 票断层领跑全场，荣膺 2026 年病友赛冠军桂冠！赛程之中沉着布局、步步为营，以令人信服的统治力与极高人气捧起冠军金杯与荣誉证书。',
    highlights: ['257票全场第一', '小糖人冠军证书', '年度冠军金杯'],
    videoSrc: '/assets/videos/champion.mp4',
    videoFileName: '47bbc6225f0b819308e1826ab08b17a1_f304bb02.mp4',
    videoDurationSec: 22.43,
    videoOrientation: 'landscape',
    introDurationSec: 5.5,
  },
  {
    id: 'runner-up',
    rankLabel: '亚军',
    rankSubtitle: '双雄并立 · 一票之差的巅峰荣耀',
    chapterNumber: '02',
    honorees: [
      {
        name: 'syin',
        votes: 225,
        note: '225票并肩领奖台',
      },
      {
        name: '不想起名字',
        votes: 224,
        note: '224票惜差一票紧随',
      },
    ],
    citation:
      '仅仅一票之差，双双闪耀全场！syin（225票）与不想起名字（224票）在强手如林的赛场上默契交锋、各自绽放，共同捧起 2026 年病友赛亚军荣誉证书。',
    highlights: ['syin 225票', '不想起名字 224票', '双人同登亚军领奖台'],
    videoSrc: '/assets/videos/runner_up.mp4',
    videoFileName: '3ab8530d223d1b2789799ac788fc35f3_c4a7eeab.mp4',
    videoDurationSec: 55.93,
    videoOrientation: 'landscape',
    introDurationSec: 6.0,
  },
  {
    id: 'third-place',
    rankLabel: '季军',
    rankSubtitle: '稳健出击 · 荣耀三甲席位',
    chapterNumber: '03',
    honorees: [
      {
        name: '皮蛋solo粥',
        votes: 217,
        note: '217票强势跻身三甲',
      },
    ],
    citation:
      '以 217 票稳居三甲行列！每一轮较量都敢打敢拼、逻辑清晰，在关键局势中屡屡上演精彩瞬间，赢得全场喝彩与病友赛高票认可。',
    highlights: ['217票荣登季军', '关键局高光不断', '小糖人季军证书'],
    videoSrc: '/assets/videos/third_place.mp4',
    videoFileName: 'b3aa224456375e28adc9ca714702c3e8_9697db2f.mp4',
    videoDurationSec: 17.53,
    videoOrientation: 'landscape',
    introDurationSec: 5.5,
  },
  {
    id: 'storyteller',
    rankLabel: '最佳说书人',
    rankSubtitle: '压轴重磅 · 全场最最最重要的特别大奖',
    chapterNumber: '04',
    honorees: [
      {
        name: '漢lyhdsg',
        note: '全场灵魂叙事者 · 压轴特别奖',
      },
    ],
    citation:
      '全场最最最最重要的年度压轴殊荣！凭借极具感染力的叙事张力、细腻入微的局势拆解与妙语连珠的节奏把控，让整届病友赛如同一部扣人心弦的群像大片。谨此授予漢lyhdsg「2026年病友赛 · 最佳说书人」荣誉！',
    highlights: ['压轴最重磅大奖', '灵魂说书控场全场'],
    videoSrc: '/assets/videos/storyteller.mp4',
    videoFileName: '81d49bfe5e88226f02856fd9185ef7e0_064cad5f.mp4',
    videoDurationSec: 44.6,
    videoOrientation: 'portrait',
    introDurationSec: 6.5,
    isGrandFinale: true,
  },
];
