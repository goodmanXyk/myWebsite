# 机器人抓取作品集

线上站点为 [jasonxyk.cn](https://jasonxyk.cn/)，访客可直接浏览三个抓取项目。

## 本地开发

使用 Node.js 20+ 和 pnpm。

```powershell
pnpm install
pnpm dev --hostname 127.0.0.1
```

打开 http://127.0.0.1:3000。使用 `pnpm build` 验证生产构建。

## 添加演示视频

把 MP4 文件放到 `public/videos/`。在 `lib/projects.ts` 对应项目的 `videos` 数组中填入视频名称和路径，例如 `{ title: "抓取循环演示", src: "/videos/bin-picking.mp4" }`。每个项目可添加一到两段，也可以使用浏览器能直接播放的 HTTPS 视频文件地址。

发布流程见 [域名部署说明](DEPLOY_VERCEL_DOMAIN.md)。
