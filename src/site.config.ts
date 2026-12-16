export interface NavItem {
  label: string;
  href: string;
  matchPrefix?: string;
}

export const SITE = {
  brand: 'sumulige',
  symbol: 'π',
  title: 'sumulige (π)',
  tagline: '研究、工程与耐力科学的公开手稿。',
  description:
    'sumulige 的个人研究与写作站。记录机器人学习、AI 工具系统、运动生理与功率训练建模的一手实践与长期手稿。',
  url: 'https://pi.sumulige.com',
  author: {
    name: 'sumulige',
    email: 'sumulige@gmail.com',
    github: 'https://github.com/sumulige',
    repo: 'https://github.com/sumulige/pi-sumulige',
    substack: '',
    substackPublication: 'sumulige (π)',
    mainSite: 'https://sumulige.com',
  },
  locale: 'zh-CN',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Stream', href: '/stream', matchPrefix: '/stream' },
    { label: 'Research', href: '/research', matchPrefix: '/research' },
    { label: 'About', href: '/about', matchPrefix: '/about' },
  ] as NavItem[],
} as const;
