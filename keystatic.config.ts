import { categories, kinds } from "./src/data/project-options";
import { offers, custom } from "./src/data/services";
import { config, fields, singleton, collection } from "@keystatic/core";

const text = (label: string, multiline = false) =>
  fields.text({ label, multiline, validation: { isRequired: true } });

const service = (label: string) =>
  fields.object({ title: text("名称"), description: text("介绍", true) }, { label });

const offer = (label: string) =>
  fields.object({
    title: text("产品名称"),
    price: text("报价（含货币符号和起价说明）"),
    duration: text("时长或预计工期"),
    scope: text("适用场景", true),
    items: fields.array(text("内容"), {
      label: "交付范围",
      itemLabel: (item) => item.value,
      validation: { length: { min: 1 } },
    }),
  }, { label });

const image = (label: string) => fields.image({
  label, directory: "src/assets/projects", publicPath: "/project-images/",
  validation: { isRequired: true },
});
const link = (label: string) => fields.text({
  label, validation: { pattern: { regex: /^(https:\/\/[^\s]+)?$/, message: "请填写 HTTPS 地址或留空" } },
});
const options = (values: readonly string[]) => values.map(value => ({ label: value, value }));

export default config({
  storage: { kind: "local" },
  collections: {
    projects: collection({
      label: "作品案例",
      path: "src/data/projects/*",
      format: { data: "json" },
      slugField: "title",
      columns: ["title", "category", "published", "order"],
      schema: {
        title: fields.slug({
          name: { label: "作品名称", validation: { isRequired: true } },
          slug: { label: "网址标识", validation: { pattern: { regex: /^[a-z0-9]+(-[a-z0-9]+)*$/, message: "请用小写英文、数字和连字符" } } },
        }),
        published: fields.checkbox({ label: "公开展示", defaultValue: false }),
        featured: fields.checkbox({ label: "首页推荐（按排序取前三项）" }),
        order: fields.integer({ label: "排序（小数值在前）", defaultValue: 100, validation: { isRequired: true } }),
        kind: fields.select({ label: "项目性质", options: options(kinds), defaultValue: "自研作品" }),
        category: fields.select({ label: "分类", options: options(categories), defaultValue: "网站建设" }),
        summary: text("一句话介绍", true),
        cover: image("封面图（建议 16:9）"),
        story: text("项目背景", true),
        features: fields.array(text("功能"), { label: "核心功能", itemLabel: i => i.value }),
        tech: fields.array(text("技术"), { label: "技术栈", itemLabel: i => i.value }),
        gallery: fields.array(fields.object({ image: image("截图"), caption: text("图片说明") }), {
          label: "项目截图", itemLabel: i => i.fields.caption.value,
        }),
        service: fields.select({
          label: "关联服务", defaultValue: "custom",
          options: [...offers, custom].map(({ id, title }) => ({ value: id, label: title })),
        }),
        url: link("在线体验"), source: link("公开源码"),
      },
    }),
  },
  singletons: {
    company: singleton({
      label: "公司信息与首页",
      path: "src/data/company",
      format: { data: "json" },
      schema: {
        name: text("公司简称"),
        enName: text("英文名"),
        tagline: text("首页标语"),
        description: text("公司介绍", true),
        email: text("联系邮箱"),
        phone: text("联系电话"),
        address: text("所在地"),
      },
    }),
    software: singleton({
      label: "软件服务介绍",
      path: "src/data/software",
      format: { data: "json" },
      schema: {
        web: service("网站建设"),
        apps: service("应用与系统定制"),
        automation: service("自动化工具"),
      },
    }),
    services: singleton({
      label: "服务与报价",
      path: "src/data/services",
      format: { data: "json" },
      schema: {
        consulting: offer("技术咨询"),
        python: offer("Python 自动化工具"),
        personal: offer("个人展示网站"),
        company: offer("企业官网"),
        custom: fields.object({
          title: text("名称"),
          price: text("报价说明"),
          scope: text("适用场景", true),
        }, { label: "定制开发" }),
      },
    }),
    faq: singleton({
      label: "报价与交付常见问题",
      path: "src/data/faq",
      format: { data: "json" },
      schema: {
        questions: fields.array(fields.object({
          question: text("问题"),
          answer: text("回答", true),
        }), {
          label: "问题列表",
          itemLabel: (item) => item.fields.question.value,
          validation: { length: { min: 1 } },
        }),
      },
    }),
  },
});
