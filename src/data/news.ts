export type NewsCategory = '全部' | '慶典法會' | '文化交流' | '地方公益' | '廟務公告';

export interface NewsArticle {
  slug: string;
  title: string;
  category: Exclude<NewsCategory, '全部'>;
  date: string;
  lunarDate?: string;
  summary: string;
  content: string[];
  imageSrc?: string;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  '全部',
  '慶典法會',
  '文化交流',
  '地方公益',
  '廟務公告',
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'xuantian-shangdi-birthday-celebration',
    title: '農曆三月初三・北極玄天上帝萬壽聖誕祝壽大典預告',
    category: '慶典法會',
    date: '2026-04-19',
    lunarDate: '丙午年三月初三',
    summary:
      '恭祝本宮開基主神北極玄天上帝萬壽無疆，歡迎十方善信回宮參拜祈福、共沐神恩。',
    content: [
      '農曆三月初三為本宮一樓主祀神尊「北極玄天上帝」萬壽聖誕千秋。本宮依循古禮籌備祝壽科儀與祈安祭典，祈求風調雨順、合境平安、信眾事業與家運昌隆。',
      '當日歡迎各界十方善信大德蒞臨本宮上香祝壽，若需進一步了解當日科儀時程或團體參拜安排，請於開放時間（07:00–19:00）致電本宮（04-8333641）或留意 Facebook 官方社團公告。',
    ],
  },
  {
    slug: 'tianmu-hall-anniversary',
    title: '農曆六月十二・二樓天母聖殿入火安座暨宮慶紀實',
    category: '慶典法會',
    date: '2026-07-25',
    lunarDate: '丙午年六月十二',
    summary:
      '紀念民國七十二年二樓天母聖殿恭祀無極瑤池金母大天尊安座週年，誠邀信眾共襄盛舉。',
    content: [
      '歲次癸亥年（民國七十二年）農曆六月十二日，本宮二樓「天母聖殿」正式入火安座，恭祀無極瑤池金母大天尊。每年此日皆為本宮重要宮慶，地方信眾與友宮代表齊聚一堂，虔誠禮敬母娘慈悲聖德。',
      '二樓天母聖殿空間莊嚴清幽，歡迎前來參拜玄天上帝的信眾順道登樓禮拜瑤池金母，祈求身心安頓、闔家和樂。',
    ],
  },
  {
    slug: 'taiji-liangyi-lamp-ritual-exchange',
    title: '弘揚道教儀軌・跨區參香交流與太極兩儀燈陣祈安法事',
    category: '文化交流',
    date: '2026-03-10',
    summary:
      '至賢宮長期秉持宗教文化交流精神，曾赴台東及澎湖等地舉辦祈安法事與聯誼參香。',
    content: [
      '員林至賢宮除深耕員林地方信仰外，亦積極參與全台各地宮廟之宗教文化交流，曾前往台東玄武堂進香、與永靖觀母宮等友宮聯誼，並曾遠赴澎湖馬公提標館等地舉辦「太極兩儀燈陣法」祈安法事。',
      '透過莊嚴細緻的道教傳統科儀與友宮互訪，不僅展現至賢宮對傳統法脈的珍視，也讓更多外地信眾認識員林在地的信仰文化。',
    ],
  },
  {
    slug: 'winter-charity-relief',
    title: '慈悲濟世・員林至賢宮冬令救濟與地方關懷行動',
    category: '地方公益',
    date: '2026-01-20',
    summary:
      '承襲明安堂濟世初心，匯聚十方善信愛心物資，回饋員林在地弱勢家庭與長輩。',
    content: [
      '自早期「明安堂」揮鸞濟世以來，扶危助困一直是至賢宮不變的核心精神。本宮定期結合地方仕紳與十方信眾的愛心捐輸，辦理冬令救濟等地方公益活動，將神明庇佑化為實際的溫暖力量。',
      '最新公益活動時間與物資募集明細，皆會即時發布於本宮 Facebook 社團，誠摯邀請善信大德一同參與行善積德。',
    ],
  },
  {
    slug: 'visiting-hours-and-fb-group-notice',
    title: '本宮參拜開放時間與 Facebook 社團即時動態說明',
    category: '廟務公告',
    date: '2026-01-05',
    summary:
      '提醒十方信眾本宮每日開放參拜時段，若遇法會或進香行程建議先行電洽或加入社團掌握資訊。',
    content: [
      '員林至賢宮每日開放參拜時間約為上午 07:00 至晚間 19:00，地址位於彰化縣員林市中央里中央路 115 巷 189 號。',
      '若逢特定節慶法會、外出進香或臨時廟務調整，最新即時消息與活動照片皆會同步分享於「員林至賢宮」Facebook 社團，歡迎信眾加入追蹤，或於來訪前致電 04-8333641 確認。',
    ],
  },
];

export function getSortedNews(articles: NewsArticle[] = NEWS_ARTICLES): NewsArticle[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((item) => item.slug === slug);
}

export function filterNewsByCategory(category: NewsCategory): NewsArticle[] {
  const sorted = getSortedNews();
  if (category === '全部') return sorted;
  return sorted.filter((item) => item.category === category);
}

