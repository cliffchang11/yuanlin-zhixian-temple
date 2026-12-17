export interface HistoryMilestone {
  id: string;
  era: string;
  year: string;
  title: string;
  description: string;
  imageSrc?: string;
}

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    id: 'mingan-hall',
    era: '肇基時期',
    year: '早期明安堂',
    title: '大饒里「明安堂」揮鸞濟世',
    description:
      '至賢宮源起於員林大饒里員集路一帶，由劉吉雄家宅設立「明安堂」，奉祀北極玄天上帝、華隆仙翁與銀屏仙姑等神尊，奉旨揮鸞濟世、救世民心，香火日漸鼎盛。',
  },
  {
    id: 'groundbreaking-1972',
    era: '第一期建宮',
    year: '民國 61 年（1972）',
    title: '歲次壬子年動土興建',
    description:
      '因信眾日增、原堂空間不敷使用，經扶乩懇祈仙翁尋覓吉地建宮。民國六十一年動土興建，敦聘鎮內仕紳黃朝沈設計、王柱擔任第一期興建主任委員，並由地方委員與善信合力募捐興築。',
  },
  {
    id: 'first-floor-1975',
    era: '定名安座',
    year: '民國 64 年（1975）',
    title: '一樓神殿入火安座・正式定名「至賢宮」',
    description:
      '歲次乙卯年農曆三月初十日，一樓大殿圓滿落成並舉行入火安座大典，正式定名「至賢宮」，奠定員林中央里重要信仰中心之基石。',
  },
  {
    id: 'tianmu-hall-1983',
    era: '聖殿擴建',
    year: '民國 71–72 年（1982–1983）',
    title: '增建二樓「天母聖殿」恭祀瑤池金母',
    description:
      '民國七十一年四月動工籌建二樓神殿，翌年（歲次癸亥年）農曆六月十二日舉行二樓「天母聖殿」入火安座大典，恭祀無極瑤池金母大天尊，香火益發興盛。',
  },
  {
    id: 'renovation-2005',
    era: '全面整修',
    year: '民國 94 年（2005）',
    title: '內外殿宇、拜亭與牌樓全面重修竣工',
    description:
      '歷經多年風雨洗禮，民國九十四年二月二日再度動工全面整修一、二樓內外殿宇、拜亭、金爐及牌樓等設施，同年十二月二日竣工，展現今日巍峨莊嚴的廟貌。',
  },
];

