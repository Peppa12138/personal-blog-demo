# 林间笔记 · 博客 Demo

这是一个可以直接部署到 Azure Static Web Apps 的静态博客 Demo。

## 本地预览

```bash
python3 -m http.server 4173 -d public
```

然后打开 http://127.0.0.1:4173/

## 发布到 Azure

将仓库连接到 Azure Static Web Apps，部署目录填写 `public`，构建命令留空。之后每次推送到 GitHub，Azure 会自动发布。
