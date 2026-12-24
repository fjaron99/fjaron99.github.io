const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const html = fs.readFileSync(require("node:path").join(__dirname, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim());
const frame = {contentWindow: {}};
const context = {document: {getElementById: () => frame, querySelectorAll: () => []}, window: {addEventListener() {}}, location: {hash: "", pathname: "/"}, history: {replaceState() {}}};
vm.runInNewContext(scripts[0] + "\nglobalThis.pages = PAGES;", context);
assert.ok(Object.keys(context.pages).length >= 10);
for (const [name, page] of Object.entries(context.pages)) {
  assert.ok(page.includes("<html"), name);
  for (const match of page.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
    if (match[1].trim()) {
      try { new vm.Script(match[1]); } catch (error) { throw new Error(name + ": " + error.message); }
    }
  }
}
console.log("Validated " + Object.keys(context.pages).length + " embedded tools.");
