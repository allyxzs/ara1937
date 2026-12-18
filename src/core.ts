// ARA 1937 Budget Grocery Planner — core logic (local, offline, zero deps).
export const PORT = 19370;
export const ACCENT = "#facc15";
export const NAME_EN = "Budget Grocery Planner";

export interface Offer {
  product: string;
  brand: string;
  price: number;
  amount: number;
  unit: string; // g | kg | ml | l | un
}

export interface Row {
  name: string;
  detail: string;
  value: number;
  tag: string;
}

export interface Summary {
  products: number;
  basketTotal: number;
  avgSavingPct: number;
  budget: number | null;
  withinBudget: boolean | null;
  rows: Row[];
}

const FACTOR: Record<string, number> = { g: 1, kg: 1000, ml: 1, l: 1000, un: 1 };

/** Price per 100 g / 100 ml, or per unit for "un". */
export function unitPrice(o: Offer): number {
  const base = o.amount * FACTOR[o.unit];
  return o.unit === "un" ? o.price / base : (o.price / base) * 100;
}

export function unitLabel(o: Offer): string {
  return o.unit === "un" ? "per unit" : o.unit === "g" || o.unit === "kg" ? "per 100 g" : "per 100 ml";
}

export function compare(offers: Offer[], budget: number | null = null): Summary {
  if (!Array.isArray(offers) || offers.length === 0) throw new Error("no offers");
  if (budget !== null && !(budget > 0)) throw new Error("budget must be > 0");
  const groups = new Map<string, Offer[]>();
  for (const o of offers) {
    if (!o.product?.trim() || !o.brand?.trim()) throw new Error("product and brand are required");
    if (!(o.price > 0) || !(o.amount > 0)) throw new Error(`${o.product} price and amount must be > 0`);
    if (!(o.unit in FACTOR)) throw new Error(`${o.product} unit must be g, kg, ml, l or un`);
    const list = groups.get(o.product) ?? [];
    list.push(o);
    groups.set(o.product, list);
  }
  let basketTotal = 0;
  let savingSum = 0;
  const rows: Row[] = [];
  for (const [product, list] of groups) {
    const sorted = [...list].sort((a, b) => unitPrice(a) - unitPrice(b));
    const best = sorted[0];
    const worst = sorted[sorted.length - 1];
    const saving = list.length > 1 ? ((unitPrice(worst) - unitPrice(best)) / unitPrice(worst)) * 100 : 0;
    savingSum += saving;
    basketTotal += best.price;
    rows.push({
      name: product,
      detail: `${best.brand} · ${best.amount}${best.unit} for ${best.price.toFixed(2)} · ${unitPrice(best).toFixed(2)} ${unitLabel(best)} · saves ${saving.toFixed(1)}%`,
      value: Number(unitPrice(best).toFixed(2)),
      tag: "best",
    });
  }
  rows.sort((a, b) => savingOf(b) - savingOf(a));
  return {
    products: groups.size,
    basketTotal: Number(basketTotal.toFixed(2)),
    avgSavingPct: Number((savingSum / groups.size).toFixed(1)),
    budget,
    withinBudget: budget === null ? null : basketTotal <= budget,
    rows,
  };
}

function savingOf(r: Row): number {
  const m = r.detail.match(/saves ([\d.]+)%/);
  return m ? Number(m[1]) : 0;
}

export function demoOffers(): Offer[] {
  return [
    { product: "Rice", brand: "Brand A", price: 24.9, amount: 5, unit: "kg" },
    { product: "Rice", brand: "Brand B", price: 5.9, amount: 1, unit: "kg" },
    { product: "Beans", brand: "Brand A", price: 8.49, amount: 1, unit: "kg" },
    { product: "Beans", brand: "Brand B", price: 4.99, amount: 500, unit: "g" },
    { product: "Coffee", brand: "Brand A", price: 18.9, amount: 500, unit: "g" },
    { product: "Coffee", brand: "Brand B", price: 10.5, amount: 250, unit: "g" },
    { product: "Milk", brand: "Brand A", price: 5.49, amount: 1, unit: "l" },
    { product: "Milk", brand: "Brand B", price: 3.2, amount: 500, unit: "ml" },
    { product: "Eggs", brand: "Brand A", price: 21.9, amount: 30, unit: "un" },
    { product: "Eggs", brand: "Brand B", price: 9.6, amount: 12, unit: "un" },
    { product: "Olive oil", brand: "Brand A", price: 32.9, amount: 500, unit: "ml" },
    { product: "Olive oil", brand: "Brand B", price: 44.9, amount: 750, unit: "ml" },
  ];
}

export const DEMO_BUDGET = 150;

export function summaryJSON(s: Summary): object {
  return {
    kpis: [String(s.products), s.basketTotal.toFixed(2), `${s.avgSavingPct.toFixed(1)}%`],
    rows: s.rows,
    budget: s.budget,
    within_budget: s.withinBudget,
  };
}

export function show(s: Summary, lang: string): void {
  const title =
    lang === "pt"
      ? "ARA 1937 — Planejador de Mercado Econômico (demo, 2026-12-18)"
      : lang === "es"
        ? "ARA 1937 — Planificador de Compras Económicas (demo, 2026-12-18)"
        : "ARA 1937 — Budget Grocery Planner (demo, 2026-12-18)";
  console.log(title);
  for (const r of s.rows) console.log(`- ${r.name.padEnd(12)} ${r.value.toFixed(2)}  ${r.detail}`);
  console.log(
    `${s.products} products · basket ${s.basketTotal.toFixed(2)} · avg saving ${s.avgSavingPct.toFixed(1)}%` +
      (s.budget !== null ? ` · budget ${s.budget.toFixed(2)} · ${s.withinBudget ? "within budget" : "over budget"}` : ""),
  );
}
