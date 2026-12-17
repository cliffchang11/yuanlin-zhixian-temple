export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: '首頁', path: '/' },
  { label: '宮廟沿革', path: '/history' },
  { label: '神尊介紹', path: '/deities' },
  { label: '最新消息', path: '/news' },
  { label: '參拜與交通', path: '/visit' },
];

export const TEMPLE_INFO = {
  name: '員林至賢宮',
  subtitle: '北極玄天上帝・無極瑤池金母',
  religion: '道教',
  originName: '明安堂',
  address: '彰化縣員林市中央里中央路115巷189號',
  formerAddress: '彰化縣員林市中央里田中央巷2號（舊址登載）',
  phone: '04-8333641',
  openingHours: '每日 07:00 – 19:00',
  openingNote: '實際參拜或遇特殊節慶、法會期間，建議出發前先行來電確認。',
  facebookGroupUrl: 'https://www.facebook.com/groups/100241800149620/?locale=zh_TW',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=%E5%BD%B0%E5%8C%96%E7%B8%A3%E5%93%A1%E6%9E%97%E5%B8%82%E4%B8%AD%E5%A4%AE%E9%87%8C%E4%B8%AD%E5%A4%AE%E8%B7%AF115%E5%B7%B7189%E8%99%9F',
  festivals: [
    {
      lunarDate: '農曆三月初三',
      title: '北極玄天上帝萬壽聖誕',
      description: '本宮開基主神聖誕千秋，舉行祝壽祭典與祈安科儀。',
    },
    {
      lunarDate: '農曆三月初十',
      title: '一樓神殿入火安座紀念',
      description: '紀念民國六十四年一樓正殿安座定名「至賢宮」。',
    },
    {
      lunarDate: '農曆六月十二',
      title: '二樓天母聖殿入火安座暨宮慶',
      description: '紀念民國七十二年天母聖殿安座，信眾回宮參拜慶祝。',
    },
  ],
} as const;

