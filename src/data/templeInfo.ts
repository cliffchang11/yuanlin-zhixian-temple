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
    'https://www.google.com/maps/place/%E5%93%A1%E6%9E%97%E8%87%B3%E8%B3%A2%E5%AE%AE/@23.9328031,120.5750075,1409m/data=!3m1!1e3!4m15!1m8!3m7!1s0x346936808eaf1471:0x9c8439489a961d2!2zNTEw5b2w5YyW57ij5ZOh5p6X5biC5Lit5aSu6YeM5Lit5aSu6LevMTE15be3MTg56Jmf!3b1!8m2!3d23.9328031!4d120.5750075!16s%2Fg%2F11hkjddr8q!3m5!1s0x346936700d851ea5:0x106fdff81be93cc3!8m2!3d23.932803!4d120.5750076!16s%2Fg%2F1pzvxjlf_?entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D',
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

