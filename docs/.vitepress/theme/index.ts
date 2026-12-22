import DefaultTheme from 'vitepress/theme'
import { defineAsyncComponent, h } from 'vue'
import { Footer } from '@theojs/lumen'
import { Footer_Data } from '../data/FooterData'
import UpdateTime from './components/UpdateTime.vue'
import ArticleMetadata from './components/ArticleMetadata.vue'
import MaimaiBoardNav from './components/MaimaiBoardNav.vue'
import MaimaiBoardHome from './components/MaimaiBoardHome.vue'
import './style.css'

// PDF 阅读器只在用到它的页面才下载。
// 如果像其他组件那样直接 import，pdfjs、leafer 等近 1MB 的脚本会被每个页面预加载。
const PdfViewer = defineAsyncComponent(() => import('./components/PdfViewer.vue'))
const PdfStandaloneViewer = defineAsyncComponent(() => import('./components/PdfStandaloneViewer.vue'))
const PdfFullscreenLayout = defineAsyncComponent(() => import('./components/PdfFullscreenLayout.vue'))

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('UpdateTime', UpdateTime)
    app.component('ArticleMetadata', ArticleMetadata)
    app.component('PdfViewer', PdfViewer)
    app.component('PdfStandaloneViewer', PdfStandaloneViewer)
    app.component('pdf-fullscreen', PdfFullscreenLayout)
    app.component('MaimaiBoardNav', MaimaiBoardNav)
    app.component('MaimaiBoardHome', MaimaiBoardHome)
  },
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(Footer, { Footer_Data })
    })
  }
}
