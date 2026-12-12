# 路由使用尾斜杠

站点以静态导出发布到 GitHub Pages 用户页，路由统一采用带尾斜杠的形式（`trailingSlash: true`）：`/projects` 重定向到 `/projects/`，每个页面导出为 `<route>/index.html`。选择它是为了与静态托管的目录索引约定一致——GitHub Pages、S3、nginx 都按同一规则解析，带斜杠的请求不会 404；代价是不带斜杠的外部链接多一次 301，因此 canonical、sitemap 与对外分享的绝对 URL 统一写带斜杠的版本。GitHub Pages 也能用 `projects.html` 支撑无斜杠 URL，但那是该平台自动补 `.html` 的便利特性，迁移到其他静态服务器时不成立。
