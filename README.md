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
| 作品案例 | `/projects/` · `/projects/[slug]/` |
| 服务与报价 | `/pricing/` |
| 关于我们 | `/about/` |
| 联系我们 | `/contact/` |
| 404 | `/404` |

在 `src/data/services.json` 维护标准服务和定制报价。报价页与咨询表单共享数据。表单打开本机邮件应用，需手动发送。

### Keystatic 本地后台

运行 `npm run admin` 后打开 [本地后台](http://127.0.0.1:4322/keystatic/)，在 [同端口首页](http://127.0.0.1:4322/) 预览。无需登录，仅限本机，勿对外开放端口。保存直接更新本地 JSON，不自动提交、推送或部署。

`keystatic.config.ts` 定义四个表单，对应 `src/data/` 下的文件。

- `company.json` 管理名称、首页标语、简介和联系方式。
- `software.json` 管理首页与软件开发页的三类服务介绍。
- `services.json` 管理四款产品和定制开发的名称、报价、周期及交付范围。保留产品键名，咨询链接依赖这些标识。
- `faq.json` 管理报价页问答，可添加、排序和删除，至少保留一项。

仅本地启动命令使用 `astro.admin.mjs`。生产环境保持 `npm run build` 和 `dist/`，不指定后台配置。普通静态预览需重新构建才能反映修改。

构建后运行 `node --test` 检查服务报价和咨询入口。

### 作品案例

在 [本地作品管理](http://127.0.0.1:4322/keystatic/collection/projects) 新建或编辑作品。网址标识用小写英文、数字和连字符。封面建议使用 16:9，上传 PNG、JPEG、WebP 或 AVIF，截图需填写说明。背景支持分段纯文本。外链仅填写可公开的 HTTPS 地址。

默认保存为草稿。勾选“公开展示”后，构建才会生成详情页和图片。首页展示勾选推荐的前三项，按排序值从小到大排列。关联服务决定咨询页预选项。作品资料位于 `src/data/projects/`，原图位于 `src/assets/projects/`。草稿仍可能进入 Git 历史，不要添加保密素材。

## 目录结构

```
src/
├── components/     # 组件（Header/Footer/BusinessCard 等）
├── data/          # CMS 内容与业务配置
├── layouts/        # 布局
├── pages/          # 页面
├── scripts/        # 客户端脚本（主题切换）
└── styles/         # 全局样式与设计系统（翡翠绿 + 香槟金配色）
```

## 内容维护

在 `src/data/software.json` 维护软件服务。外贸与美容医疗保留数据和页面源码，页面文件名以 `_` 开头，不生成路由。恢复时移除对应文件名前缀并更新导航和咨询入口。

## 分支约定

```
main ← 唯一主干（生产代码）
feature/* ← 功能迭代分支（开发完成合并回 main）
```

功能迭代基于 feature 分支开发，完成后合并回 `main`。
