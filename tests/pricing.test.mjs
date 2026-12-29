import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = (page) => readFileSync(new URL(`../dist/${page}/index.html`, import.meta.url), "utf8");
const pricing = html("pricing");
const contact = html("contact");

test("四款公开报价和定制入口与咨询表单一致", () => {
  const products = [
    ["consulting", "技术咨询", "¥99"],
    ["python", "Python 自动化工具", "¥499 起"],
    ["personal", "个人展示网站", "¥599 起"],
    ["company", "企业官网", "¥1,999 起"],
    ["custom", "定制开发", "按需报价"],
  ];
  assert.equal(pricing.match(/<article /g)?.length, 4);
  for (const [id, title, price] of products) {
    assert.ok(pricing.includes(`/contact/?service=${id}#contact-form`), id);
    const card = id === "custom" ? pricing : pricing.split(`id="${id}"`)[1].split("</article>")[0];
    assert.ok(card.includes(title) && card.includes(price), title);
    assert.ok(contact.includes(`value="${id}" data-price="${price}">${title}</option>`), id);
  }
});
