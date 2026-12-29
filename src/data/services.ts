import type { IconName } from "./site";

interface Offer {
  id: string;
  title: string;
  icon: IconName;
  price: string;
  duration: string;
  scope: string;
  items: string[];
}

export const offers: Offer[] = [
  {
    id: "consulting", title: "技术咨询", icon: "users",
    price: "¥99", duration: "30 分钟",
    scope: "拿不准技术方案？带一个具体问题来聊。",
    items: ["一次一对一远程沟通", "比较可选方案和实施难点", "给出下一步建议", "不含代码开发和现场实施"],
  },
  {
    id: "python", title: "Python 自动化工具", icon: "code",
    price: "¥499 起", duration: "1–3 个工作日",
    scope: "把每天重复的表格或文件处理交给脚本。",
    items: ["一个本地批处理流程", "按一套样例格式读写文件", "交付脚本源码和使用说明", "含 1 轮规则调整"],
  },
  {
    id: "personal", title: "个人展示网站", icon: "layers",
    price: "¥599 起", duration: "1–3 个工作日",
    scope: "用一个链接展示你的作品、服务和联系方式。",
    items: ["单页，最多 5 个内容区块", "手机和电脑适配、基础 SEO", "源码交付，含 1 轮修改", "交付后 7 天内修复缺陷"],
  },
  {
    id: "company", title: "企业官网", icon: "globe",
    price: "¥1,999 起", duration: "3–7 个工作日",
    scope: "让客户了解公司、浏览产品并找到销售联系人。",
    items: ["最多 5 个静态页面", "手机和电脑适配、基础 SEO", "源码交付，含 1 轮修改", "交付后 15 天内修复缺陷"],
  },
];

export const custom = {
  id: "custom", title: "定制开发", price: "按需报价",
  scope: "微信小程序、H5 互动页面、业务管理系统、AI 应用及其他需求，确认功能和交付范围后单独报价。",
};
