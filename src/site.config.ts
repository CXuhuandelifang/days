/**
 * 博客全局配置文件
 * 修改这里即可更新网站标题、作者信息、部署地址、评论和统计设置
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface GiscusConfig {
  /** 是否启用 Giscus 评论系统（免费，基于 GitHub Discussions） */
  enabled: boolean;
  /** GitHub 仓库，格式: "用户名/仓库名" */
  repo: string;
  /** 从 https://giscus.app 获取的 data-repo-id */
  repoId: string;
  /** Discussion 分类名称，例如 "Announcements" 或 "General" */
  category: string;
  /** 从 https://giscus.app 获取的 data-category-id */
  categoryId: string;
  mapping: 'pathname' | 'url' | 'title' | 'og:title';
  lang: string;
}

export const siteConfig = {
  /** 网站主标题 */
  title: 'Days',
  /** 首页副标题 / 一句话简介 */
  subtitle: '皓辰（Jack Wright）的个人博客 · 记录思考、技术笔记与生活片段。',
  /** 网站 SEO 描述 */
  description: '皓辰（Jack Wright）的极简个人博客，记录日常思考、技术笔记与写作实践。',
  /** 网站语言 */
  lang: 'zh-CN',

  /** 作者信息 */
  author: {
    name: '皓辰 / Jack Wright',
    bio: '你好，我是皓辰（Jack Wright）。写代码、记笔记，保持好奇，认真生活。',
    /** 头像文字或图片路径（放在 public/ 下可填 "/avatar.png"，留空则显示名字首字） */
    avatar: '',
  },

  /**
   * 线上部署地址（GitHub Pages）
   * - 如果仓库名是 username.github.io: siteUrl 填 "https://username.github.io"，basePath 留空 ""
   * - 如果仓库名是 days: siteUrl 填 "https://username.github.io"，basePath 填 "/days"
   * 注意：GitHub Actions 部署时会自动通过环境变量覆盖，本地预览也可在此指定
   */
  siteUrl: 'https://cxuhuandelifang.github.io',
  basePath: '',

  /** 顶部导航栏 */
  nav: [
    { label: '首页', href: '/' },
    { label: '文章', href: '/posts' },
    { label: '分类', href: '/categories' },
    { label: '标签', href: '/tags' },
    { label: '搜索', href: '/search' },
    { label: '关于', href: '/about' },
  ] satisfies NavItem[],

  /** 社交链接（留空或删掉不需要的即可） */
  socials: [
    { label: 'GitHub', href: 'https://github.com/CXuhuandelifang' },
    { label: 'RSS', href: '/rss.xml' },
  ] satisfies SocialLink[],

  /** 首页展示的最新文章数量 */
  homePostCount: 8,

  /**
   * 访问统计（不蒜子 Busuanzi，完全免费免注册）
   * 若不希望加载第三方统计脚本，可设为 false
   */
  analytics: {
    busuanzi: true,
  },

  /**
   * Giscus 免费评论系统（基于 GitHub Discussions）
   * 配置步骤见博客内置文章《免费部署到 GitHub Pages 与配置评论指南》
   * 填好 repoId 和 categoryId 后，将 enabled 改为 true 即可启用
   */
  giscus: {
    enabled: true,
    repo: 'CXuhuandelifang/days',
    repoId: 'R_kgDOWSjbGA',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWSjbGM4DNczM',
    mapping: 'pathname',
    lang: 'zh-CN',
  } satisfies GiscusConfig,
} as const;
