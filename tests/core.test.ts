import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compare, demoOffers, DEMO_BUDGET, unitPrice } from "../src/core.ts";
import { chartSVG } from "../src/grafico.ts";
import { PAGE } from "../src/pagina.ts";
import { makeServer } from "../src/main.ts";

test("demo basket totals", () => {
  const s = compare(demoOffers(), DEMO_BUDGET);
  assert.equal(s.products, 6);
  assert.equal(s.basketTotal, 124.58);
  assert.equal(s.avgSavingPct, 12.1);
  assert.equal(s.withinBudget, true);
});

test("unit price normalization", () => {
  assert.ok(Math.abs(unitPrice({ product: "Rice", brand: "A", price: 24.9, amount: 5, unit: "kg" }) - 0.498) < 1e-9);
  assert.ok(Math.abs(unitPrice({ product: "Eggs", brand: "A", price: 21.9, amount: 30, unit: "un" }) - 0.73) < 1e-9);
  assert.ok(Math.abs(unitPrice({ product: "Milk", brand: "A", price: 5.49, amount: 1, unit: "l" }) - 0.549) < 1e-9);
});

test("best brand wins even with bigger pack price", () => {
  const s = compare(demoOffers(), null);
  const oil = s.rows.find((r) => r.name === "Olive oil");
  assert.ok(oil && oil.detail.includes("Brand B"));
  assert.equal(s.rows[0].name, "Rice"); // biggest saving first
});

test("over budget is flagged", () => {
  assert.equal(compare(demoOffers(), 100).withinBudget, false);
});

test("validation errors", () => {
  assert.throws(() => compare([]));
  assert.throws(() => compare([{ product: "x", brand: "A", price: 0, amount: 1, unit: "kg" }]));
  assert.throws(() => compare([{ product: "x", brand: "A", price: 1, amount: 1, unit: "yard" }]));
  assert.throws(() => compare(demoOffers(), -5));
});

test("chart deterministic", () => {
  assert.equal(chartSVG(), chartSVG());
  assert.ok(chartSVG().includes("Budget Grocery Planner"));
});

function dictKeys(lang: string): string[] {
  const marker = `"${lang}":{`;
  const start = PAGE.indexOf(marker);
  assert.ok(start >= 0);
  let seg = PAGE.slice(start + marker.length);
  const ends = [seg.indexOf('},"'), seg.indexOf("}};")].filter((x) => x >= 0);
  if (ends.length) seg = seg.slice(0, Math.min(...ends));
  return [...seg.matchAll(/"([A-Za-z0-9_]+)":"/g)].map((m) => m[1]).sort();
}

test("trilingual page", () => {
  for (const want of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara1937-lang"]) {
    assert.ok(PAGE.includes(want), `page missing ${want}`);
  }
  assert.deepEqual(dictKeys("en"), dictKeys("pt"));
  assert.deepEqual(dictKeys("en"), dictKeys("es"));
  assert.ok(dictKeys("en").length >= 13);
});

test("readmes link each other", () => {
  const en = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  const pt = readFileSync(new URL("../README.pt-BR.md", import.meta.url), "utf8");
  const es = readFileSync(new URL("../README.es.md", import.meta.url), "utf8");
  assert.ok(en.includes("README.pt-BR.md") && en.includes("README.es.md"));
  assert.ok(pt.includes("README.md") && es.includes("README.md"));
});

test("health and demo API", async () => {
  const server = makeServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const addr = server.address() as { port: number };
    const health = await (await fetch(`http://127.0.0.1:${addr.port}/api/health`)).json();
    assert.equal(health.agente, "ara1937");
    const demo = await (await fetch(`http://127.0.0.1:${addr.port}/api/demo`)).json();
    assert.deepEqual(demo.kpis, ["6", "124.58", "12.1%"]);
    const post = await fetch(`http://127.0.0.1:${addr.port}/api/compare`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ budget: 10, offers: demoOffers() }),
    });
    assert.equal(post.status, 200);
    assert.equal((await post.json()).within_budget, false);
  } finally {
    server.close();
  }
});
