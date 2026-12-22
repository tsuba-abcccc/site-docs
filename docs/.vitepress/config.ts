import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "zh-CN",
  title: "_abcccc",
  titleTemplate: "啊波呲",

  description: "啊波呲的个人网站",
  cleanUrls: true,
  metaChunk: true,
  lastUpdated: true,
  // 构建时生成 sitemap.xml，供搜索引擎发现页面。
  sitemap: {
    hostname: "https://abcccc.top",
    // PDF 阅读页要带参数才有内容，不需要被收录。
    transformItems: (items) =>
      items.filter((item) => !item.url.includes("pdf-viewer")),
  },
  markdown: {
    config(md) {
      const defaultHeadingClose = md.renderer.rules.heading_close ||
        ((tokens, idx, options, env, self) =>
          self.renderToken(tokens, idx, options));

      md.renderer.rules.heading_close = (tokens, idx, options, env, self) => {
        const result = defaultHeadingClose(tokens, idx, options, env, self);

        if (tokens[idx].tag === "h1") {
          return `${result}<div class="article-meta-row"><UpdateTime /><ArticleMetadata /></div>`;
        }

        return result;
      };
    },
  },
  vite: {
    build: {
      modulePreload: {
        polyfill: true,
      },
      // 这里原先用 manualChunks 把 pdfjs、vue-pdf-embed、leafer 各自单独分块。
      // 但 Rollup 会把公共辅助代码也放进这些分块，导致主脚本静态依赖它们，
      // 每个页面都要下载约 800KB 的 PDF 相关脚本。去掉之后由动态 import 自然分块。
    },
  },

  themeConfig: {
    sidebar: [
      {
        text: "目录",
        items: [
          { text: "自介条", link: "/intro" },
          { text: "高中笔记", link: "/notes" },
          {
            text: "舞萌机台排队通用管理办法",
            link: "/queue-management-regulations",
          },
          { text: "maimai 常用资源汇总", link: "/maimai" },
          { text: "maimai 维护手册", link: "/maimai-maintenance" },
          { text: "塘沽金街舞萌公告板", link: "/maimai-board" },
          { text: "maimai Q", link: "https://maimaiq.abcccc.top/", target: "_self" },
        ],
      },
    ],
    outline: {
      label: "索引",
    },
    docFooter: {
      prev: "上一页",
      next: "下一页",
    },
    editLink: {
      pattern: "https://github.com/tsuba-abcccc/site-docs/tree/main/docs/:path",
      text: "在 GitHub 上编辑此页",
    },
    sidebarMenuLabel: "菜单",
    returnToTopLabel: "返回顶部",
    lastUpdated: {
      text: "更新时间",
    },

    nav: [
      { text: "首页", link: "/" },
      { text: "更多", link: "/intro" },
      { text: "maimai Q", link: "https://maimaiq.abcccc.top/", target: "_self" },
      { text: "GitHub", link: "https://github.com/tsuba-abcccc" },
    ],
    darkModeSwitchLabel: "浅色 / 深色",
    lightModeSwitchTitle: "切换到浅色",
    darkModeSwitchTitle: "切换到深色",
    // 搜索 汉化
    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "搜索",
            buttonAriaLabel: "搜索",
          },
          modal: {
            noResultsText: "没有找到结果",
            resetButtonTitle: "清除搜索",
            footer: {
              selectText: "选择",
              navigateText: "切换",
              closeText: "关闭",
            },
          },
        },
      },
    },
  },
  head: [
    [
      "script",
      {},
      `if (location.hostname === "maimai.abcccc.top" && (location.pathname === "/" || location.pathname === "/index.html")) location.replace("/maimai-board")`,
    ],
    // 标签页图标：由首页头像缩小而来（docs/public/favicon.png）。
    ["link", { rel: "icon", type: "image/png", href: "/favicon.png" }],
    ["link", { rel: "apple-touch-icon", href: "/apple-touch-icon.png" }],
  ],
});
