import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const decode = (text) => text.replaceAll("&quot;", '"').replaceAll("&#39;", "'")
  .replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
const html = (page) => readFileSync(new URL(`../dist/${page}/index.html`, import.meta.url), "utf8");
const pricing = decode(html("pricing"));
const contact = decode(html("contact"));

test("四款公开报价和定制入口与咨询表单一致", () => {
  const products = JSON.parse(readFileSync(new URL("../src/data/services.json", import.meta.url), "utf8"));
  assert.deepEqual(Object.keys(products).sort(), ["company", "consulting", "custom", "personal", "python"]);
  assert.equal(pricing.match(/<article /g)?.length, 4);
  for (const [id, { title, price }] of Object.entries(products)) {
    assert.ok(pricing.includes(`/contact/?service=${id}#contact-form`), id);
    const card = id === "custom" ? pricing.split("</article>").at(-1) : pricing.split(`id="${id}"`)[1].split("</article>")[0];
    assert.ok(card.includes(title) && card.includes(price), title);
    assert.ok(contact.includes(`value="${id}" data-price="${price}">${title}</option>`), id);
  }
});

test("CMS 公司信息、服务介绍与常见问题同步到站点", () => {
  const data = (file) => JSON.parse(readFileSync(new URL(`../src/data/${file}.json`, import.meta.url), "utf8"));
  const home = decode(html("."));
  const company = data("company");
  for (const key of ["name", "enName", "description", "tagline"]) assert.ok(home.includes(company[key]), key);
  for (const key of ["email", "phone", "address"]) assert.ok(contact.includes(company[key]), key);
  for (const item of Object.values(data("software"))) {
    assert.ok(home.includes(item.title) && home.includes(item.description));
  }
  for (const item of data("faq").questions) {
    assert.ok(pricing.includes(item.question) && pricing.includes(item.answer));
  }
});

test("静态产物不包含 Keystatic 管理页、脚本或接口", () => {
  const root = new URL("../dist/", import.meta.url);
  for (const file of readdirSync(root, { recursive: true })) {
    assert.doesNotMatch(file, /keystatic/i);
    if (/\.(html|js|mjs)$/i.test(file)) {
      const content = readFileSync(new URL(file.replaceAll("\\", "/"), root), "utf8");
      // Public case studies may name Keystatic in their technology list.
      assert.doesNotMatch(content, /(?:@|\/)keystatic\b/i, file);
      const scripts = file.endsWith(".html")
        ? [...content.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/gi)].map(m => m[0]).join("\n")
        : content;
      assert.doesNotMatch(scripts, /keystatic/i, file);
    }
  }
});
