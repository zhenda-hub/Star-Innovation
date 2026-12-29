import { config, fields, singleton } from "@keystatic/core";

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

export default config({
  storage: { kind: "local" },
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
