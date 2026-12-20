# WebNav Hub

一个简洁、响应式的新拟物风格（Neumorphism）网址导航单页应用。涵盖 AI 搜索、实用工具、社交媒体、云存储、邮箱与科技资讯等分类，支持平滑滚动、粘性导航、高可读对比度与键盘可达性，并进行了深度性能优化与 SEO 优化。

## 特性概览

- UI/UX
  - 新拟物（Soft UI）：柔和外/内阴影、哑光材质、浮雕文字、按压态反馈
  - 响应式布局：多断点栅格、触控尺寸与阴影比例随屏幕自适应
  - 导航胶囊居中：nav → .nav-wrap → ul 三层居中策略，内容宽度自适应
  - 键盘可达性：清晰的 focus-visible 焦点环、跳转主要内容链接、可读对比度
  - 语义化链接卡片：整卡即链接，图标对辅助技术隐藏，卡片具备可访问名称
  - 滚动高亮：优先使用原生 `scroll-target-group` / `:target-current`，不支持时回退 IntersectionObserver，并同步 `aria-current`
  - 平滑滚动：仅在用户未开启“减少动态效果”时启用
- 性能优化
  - Font Awesome 延迟加载（media=print + onload），固定版本并带 SRI 完整性校验
  - CDN 预连接，脚本使用 defer
  - 卡片网格按需渲染（content-visibility + contain-intrinsic-size），减少长列表渲染开销
  - CSS 代码精简：合并三层重复的新拟物样式
  - 去掉全局 will-change 与多余合成层，降低显存占用
- SEO/社交
  - description/keywords/canonical 元信息
  - Open Graph 与 Twitter Card（社交分享预览）
  - PWA 图标与 manifest 链接（可选扩展）

## 目录结构

- [`index.html`](index.html:1)  
  页面结构与 meta、性能与 SEO 优化标签。包含 Header、Nav、Main（分类/卡片）与 Footer。
- [`style.css`](style.css:1)  
  全部样式与变量。合并为单层样式；统一容器宽度与间距、导航胶囊居中策略、焦点态与主题支持。
- [`main.js`](main.js:1)  
  行为逻辑：导航滚动高亮（原生 scroll-target-group 优先，IntersectionObserver 回退），并同步 `aria-current`。外链安全属性直接写在 HTML 中。

## 快速开始

1. 克隆或下载本仓库
2. 直接双击打开 [`index.html`](index.html:1) 即可本地预览（纯静态，无需构建）
3. 若需本地 HTTP 服务（便于缓存与相对路径测试），可使用任意静态服务器（如 VSCode Live Server）

## 使用说明

- 导航栏点击分类标签，会平滑滚动至对应区块，并在地址栏更新 hash（支持前进/后退）。
- 外部链接均在新窗口打开，并由脚本自动补全 `rel="noopener noreferrer"`。
- 小屏幕下，导航与卡片尺寸/阴影比例自动缩放以保持触控友好。

## 设计与实现要点

- 容器与居中体系
  - CSS 变量：`--container-max` 与 `--container-pad` 作为全站容器基线
  - 导航居中链：`nav(100%/flex/center)` → `nav .nav-wrap(max-width/auto margin/flex center)` → `nav ul(inline-flex + width:max-content + margin:0 auto)`
- Neumorphism
  - 变量：`--neu-out` 与 `--neu-in` 管理双向光源阴影组合
  - 卡片 hover 浮起、active 内凹；图标与文字细微浮雕
  - 降级策略：`prefers-reduced-motion` 关闭过渡与动画
- 性能/SEO
  - 关键 CSS 预加载，Font Awesome 延迟加载并带 noscript 兜底
  - CDN 预连接与 DNS 预取，减少握手时延
  - description/keywords/canonical 与 OG/Twitter 元数据完善

## 性能优化详情

### CSS 优化
- 合并三层重复的新拟物样式为单一图层，1281 行精简为约 640 行
- 使用 CSS 变量统一管理 Neumorphism 阴影与颜色
- 去掉全局 will-change 与多余合成层
- 屏幕外卡片网格使用 content-visibility: auto，降低长列表渲染成本
- prefers-reduced-motion 下关闭过渡与平滑滚动

### JavaScript 优化
- 用原生 scroll-target-group / :target-current 实现滚动高亮
- 不支持的浏览器使用 IntersectionObserver 回退
- 视觉高亮同步 aria-current，去掉不再需要的脚本逻辑

### 资源与安全优化
- Font Awesome 延迟加载（onload 后切换 media），并带 SRI 与 crossorigin
- 固定 CDN 版本，添加 referrer 策略
- 移除无用的字体预连接、重复 CSS preload 与空的空闲回调脚本

### 可访问性优化
- 链接卡片改为语义化 `<a>`，具有可访问名称，图标 aria-hidden
- 添加“跳到主要内容”链接与导航区域 aria-label
- 锚点目标增加 scroll-margin，跳转不被粘性导航遮挡

## 自定义与扩展

- 配色与风格  
  修改 [`style.css`](style.css:368) 中 `:root` 的色彩与阴影变量，即可全局切换主题。
- 分类与卡片  
  在 [`index.html`](index.html:70) 的对应分类 `section.link-grid` 中添加或调整卡片结构：
  ```html
  <div class="link-card">
    <a href="https://example.com" target="_blank"></a>
    <i class="fa-solid fa-star"></i>
    <h3>示例站点</h3>
  </div>
  ```
- 图标  
  统一使用 Font Awesome; 若需进一步提速，可改为自托管并做「图标子集」以减少体积。

## 最佳实践建议（可选后续）

- 性能
  - 自托管与子集化 Font Awesome，或切换为 iconfont/SVG sprite
  - 增加资源指纹（文件名 hash）与强缓存策略（需配合服务器）
- SEO
  - 生成 `sitemap.xml` 与 `robots.txt`
  - 将 `og:image`、`favicon`、`site.webmanifest` 文件落地至项目并更新链接
- 可访问性
  - 补充更多 aria-label/aria-current、添加 "跳到主内容" 链接
  - 针对屏幕阅读器优化链接文案与图标隐藏文本

## 许可证

本项目以 MIT 许可证开源，详见 LICENSE（如未提供可自行添加）。