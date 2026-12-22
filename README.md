# 林间笔记

[阅读博客](https://personal-blog-demo-web-h7gwagcjcsephxfq.koreacentral-01.azurewebsites.net/)

在 GitHub 中进入 `posts`，选择 Add file → Create new file。文件名使用日期和英文短名，例如 `2026-12-23-hello.md`：

```md
# 我的第一篇文章

第一段也是首页摘要。

## 小标题

这里写正文。
```

提交到 main 后，GitHub Actions 自动生成首页和文章并发布到 Azure App Service。仓库和文章均公开，请勿提交私人草稿。样式见 public/style.css；页面框架见 template.html。生成的 HTML 不用提交。

本地使用 Node.js 22，依次运行 `npm ci`、`npm run build`、`python3 -m http.server 4173 --bind 127.0.0.1 -d public`。
