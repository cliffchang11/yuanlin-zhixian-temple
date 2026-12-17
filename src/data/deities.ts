export type DeityMotif = 'xuanwu' | 'jinmu' | 'jigong' | 'nezha' | 'sages';

export interface DeityProfile {
  id: string;
  name: string;
  title: string;
  hall: string;
  floor: '1F' | '2F' | 'companion';
  lunarBirthday?: string;
  motif: DeityMotif;
  summary: string;
  details: string;
  imageSrc?: string;
}

export const DEITIES: DeityProfile[] = [
  {
    id: 'xuantian-shangdi',
    name: '北極玄天上帝',
    title: '一樓正殿主祀・開基主神（上帝爺公）',
    hall: '一樓正殿',
    floor: '1F',
    lunarBirthday: '農曆三月初三',
    motif: 'xuanwu',
    summary:
      '北方壬癸水之尊神，主掌北極星宿，足踏龜蛇、手執七星寶劍，象徵鎮煞護民、清明定志。',
    details:
      '為至賢宮自「明安堂」時期即奉祀之開基首要主神。長期以來神威顯赫，透過扶鸞濟世與祈安科儀為地方信眾指點迷津、消災解厄，是信眾心中最堅定的守護力量。',
  },
  {
    id: 'yaochi-jinmu',
    name: '無極瑤池金母大天尊',
    title: '二樓天母聖殿主祀・慈悲母娘',
    hall: '二樓天母聖殿',
    floor: '2F',
    lunarBirthday: '農曆六月十二（安座宮慶）',
    motif: 'jinmu',
    summary:
      '居於崑崙瑤池，慈悲渡化群生、護佑闔家平安與修行智慧，展現溫潤包容之母儀光輝。',
    details:
      '民國七十二年農曆六月十二日二樓「天母聖殿」入火安座後，同為宮中重要主神。香火鼎盛，至賢宮亦常組團前往全台各地母娘廟參香交流，弘揚慈悲濟世精神。',
  },
  {
    id: 'jigong',
    name: '濟公禪師',
    title: '殿內陪祀尊神',
    hall: '正殿陪祀',
    floor: 'companion',
    motif: 'jigong',
    summary: '手持蒲扇、自在濟世，以幽默智慧點化世人、扶危解困。',
    details:
      '在民間信仰中深受敬愛，常於濟世辦事時展現親民慈悲的一面，協助信眾化解生活難題。',
  },
  {
    id: 'zhongtan-yuanshuai',
    name: '中壇元帥（太子元帥）',
    title: '殿內陪祀護法尊神',
    hall: '正殿陪祀',
    floor: 'companion',
    motif: 'nezha',
    summary: '腳踏風火輪、忠勇護法，象徵活力、守護行車平安與孩童成長。',
    details:
      '作為道教重要護法先鋒，深受年輕世代與行車、商業信眾敬奉，護佑四境平安順遂。',
  },
  {
    id: 'mingan-xianweng',
    name: '華隆仙翁・銀屏仙姑',
    title: '明安堂一脈同祀仙真',
    hall: '殿內同祀',
    floor: 'companion',
    motif: 'sages',
    summary: '自早期「明安堂」時期即同祀之仙真，見證本宮揮鸞建廟之殊勝因緣。',
    details:
      '當年明安堂奉祀玄天上帝與二位仙真，扶鸞尋覓吉地而建至賢宮，是飲水思源的重要信仰傳承。',
  },
];

