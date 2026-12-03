# 真机 VLA Demo 集 · 静态项目主页

零依赖静态页（无框架、无 CDN、无外链字体），可直接部署到 GitHub Pages 或任意静态托管。

```
vla-demos/
├── index.html            页面结构（一般不用改）
├── assets/
│   ├── demos.js          ★ 视频清单，增删 demo 只改这里
│   ├── app.js            渲染 + 播放 + 灯箱
│   ├── style.css         样式（跟随系统深色模式）
│   └── videos/
│       ├── pi05-sync.mp4      视频
│       ├── pi05-sync.jpg      同名封面（必需，否则卡片是黑的）
│       └── ...
└── README.md
```

## 1. 加 / 换视频

1. mp4 拷进 `assets/videos/`
2. 抽一帧当封面，存成同名 `.jpg`（**不抽封面会显示黑块**）：
   ```powershell
   # 本机已装好的 ffmpeg，路径见文末
   ffmpeg -ss 30 -i input.mp4 -frames:v 1 -q:v 4 assets/videos/名字.jpg
   ```
3. 改 `assets/demos.js` 加一条：

```js
{
  src: "assets/videos/pi05-sync.mp4",
  title: "π0.5 · 同步推理闭环",
  instruction: "把吸管插进杯子里",     // 语言指令原文，别省
  tag: "π0.5",                          // 右上角小标签，可留空
  desc: "块与块严格串行，作为异步推理的对照基线。",
  metric: "同步执行 · HG-DAgger 后真机成功率 85%"   // 可留空
}
```

条目数随意，网格自动 2 列排布。

## 2. 视频规格

页面是**点击才加载**（`preload="none"` + 封面），所以长视频不会拖慢首屏。但仍然建议：

| 项 | 建议 | 说明 |
|---|---|---|
| 时长 | 20–40 s | 超过 1 分钟很少有人看完 |
| 分辨率 | 720p / 960×544 即可 | 再高徒增体积 |
| 编码 | H.264 + `+faststart` | 边下边播 |
| 体积 | 每段 < 10 MB | 仓库和加载都轻松 |
| 音轨 | 去掉 | 页面默认静音播放 |
| 封面 | 同名 `.jpg`，取动作进行中的一帧 | 决定第一印象 |

压缩命令（本机 ffmpeg 路径：`_tools\ffmpegenv\imageio_ffmpeg\binaries\ffmpeg-win64-v4.2.2.exe`）：

```powershell
ffmpeg -i 原始.mp4 -c:v libx264 -crf 26 -preset medium -pix_fmt yuv420p -an `
       -movflags +faststart assets/videos/名字.mp4
```

> 原始录像别删。压缩前的原片备份在 `_tools\videos_raw\`。

## 3. 本地预览

```bash
cd vla-demos
python -m http.server 8000
# 打开 http://127.0.0.1:8000
```

直接双击 `index.html` 也能开，但 `file://` 下部分浏览器对 video 有限制，建议起服务。

## 4. 部署到 GitHub Pages

```bash
cd vla-demos
git init && git add . && git commit -m "vla demos"
git branch -M main
git remote add origin git@github.com:<用户名>/<仓库名>.git
git push -u origin main
```

仓库 `Settings → Pages → Source: Deploy from a branch → main / (root)`，
约 1 分钟后得到 `https://<用户名>.github.io/<仓库名>/`，这就是简历上要放的链接。

## 5. 待办 / 已知取舍

- [ ] 页头目前不放任何外链；日后要开源或加 B 站合集时，在 `index.html` 的 `<header>` 里加回 `<ul class="links">`（样式已备好）
- [ ] 视频时长偏长（同步推理 3 min、异步 2 min），如要剪到 30 s 内告诉我起止时间

## 6. 其他改动

- 改标题 / 一句话介绍：`index.html` 里标注的位置
- 视频比例不是 16:9：改 `style.css` 里的 `--media-ratio`
- 固定浅色或深色：删掉 `@media (prefers-color-scheme: dark)` 段
- 想加硬件配置表：`index.html` 里有一段注释掉的 `<section id="setup">`，取消注释即可
- 清理工具目录：`_tools\ffmpegenv`（约 35 MB）与 `_tools\videos_raw`（原始备份）确认无用后可整目录删除
