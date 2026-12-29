import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = "src/data/projects";
const entries = readdirSync(dir).filter(name => name.endsWith(".json")).map(name => ({
  slug: name.slice(0, -5),
  ...JSON.parse(readFileSync(join(dir, name), "utf8")),
})).sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

test("作品展示、精选排序、图片与咨询入口跟随发布状态", () => {
  const home = readFileSync("dist/index.html", "utf8");
  const list = readFileSync("dist/projects/index.html", "utf8");
  const featured = entries.filter(p => p.published && p.featured).slice(0, 3);
  for (const p of entries) {
    const href = `/projects/${p.slug}/`;
    const page = join("dist", href, "index.html");
    assert.equal(list.includes(href), !!p.published, p.slug);
    assert.equal(home.includes(href), featured.includes(p), p.slug);
    assert.equal(existsSync(page), !!p.published, p.slug);
    if (!p.published) {
      assert.ok(!existsSync(join("dist/project-images", p.slug)));
      continue;
    }
    const detail = readFileSync(page, "utf8").replaceAll("&amp;", "&");
    assert.ok(detail.includes(`?service=${p.service}&project=${p.slug}#contact-form`));
    for (const path of [p.cover, ...(p.gallery ?? []).map(item => item.image)]) {
      assert.ok(detail.includes(path));
      assert.ok(existsSync(join("dist", path)), path);
    }
  }
});
