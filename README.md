# 星动科技官网 · Star Innovation Website

[English](./README.en.md) | 中文

星动科技官网，目前提供网站建设、应用与系统定制、自动化工具开发。

## 线上地址

- **生产环境**：https://star-innovation.pages.dev/

## 技术栈

- [Astro](https://astro.build) 7（静态输出）
- [Tailwind CSS](https://tailwindcss.com) v4
- [Cloudflare Pages](https://pages.cloudflare.com) 部署

## 本地开发

```bash
npm install
npm run dev        # 启动开发服务器（热更新）
npm run build      # 构建到 dist/
npm run preview    # 预览构建产物
```

## 部署

```bash
npm run build
npx wrangler pages deploy dist --project-name star-innovation
```

## 页面结构

| 页面 | 路由 |
|------|------|
| 首页 | `/` |
| 软件开发 | `/software/` |
| 服务与报价 | `/pricing/` |
| 关于我们 | `/about/` |
| 联系我们 | `/contact/` |
| 404 | `/404` |

在 `src/data/services.ts` 维护标准服务和定制报价。报价页与咨询表单共享数据。表单打开本机邮件应用，需手动发送。

构建后运行 `node --test tests/pricing.test.mjs` 检查服务报价和咨询入口。

## 目录结构

```
src/
├── components/     # 组件（Header/Footer/BusinessCard 等）
├── data/site.ts    # 站点与业务内容（数据驱动，业务文案集中于此）
├── layouts/        # 布局
├── pages/          # 页面
├── scripts/        # 客户端脚本（主题切换）
└── styles/         # 全局样式与设计系统（翡翠绿 + 香槟金配色）
```

## 内容维护

在 `src/data/site.ts` 维护软件服务。外贸与美容医疗保留数据和页面源码，页面文件名以 `_` 开头，不生成路由。恢复时移除对应文件名前缀并更新导航和咨询入口。

## 分支约定

```
main ← 唯一主干（生产代码）
feature/* ← 功能迭代分支（开发完成合并回 main）
```

功能迭代基于 feature 分支开发，完成后合并回 `main`。
