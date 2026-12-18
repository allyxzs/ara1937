import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { compare, demoOffers, DEMO_BUDGET, NAME_EN, PORT, show, summaryJSON } from "./core.ts";
import { chartSVG } from "./grafico.ts";
import { PAGE } from "./pagina.ts";

function parseInput(raw: string): { offers: never[]; budget: number | null } {
  const data = JSON.parse(raw);
  const offers = Array.isArray(data) ? data : data.offers;
  const budget = Array.isArray(data) ? null : (data.budget ?? null);
  return { offers, budget };
}

export function makeServer() {
  return createServer((req, res) => {
    const send = (code: number, type: string, body: string) => {
      res.writeHead(code, { "Content-Type": type });
      res.end(body);
    };
    if (req.url === "/api/health") {
      send(200, "application/json", JSON.stringify({ ok: true, agente: "ara1937", porta: PORT }));
    } else if (req.url === "/api/demo") {
      send(200, "application/json", JSON.stringify(summaryJSON(compare(demoOffers(), DEMO_BUDGET))));
    } else if (req.url === "/api/compare" && req.method === "POST") {
      let body = "";
      req.on("data", (c) => {
        body += c;
        if (body.length > 1_000_000) req.destroy();
      });
      req.on("end", () => {
        try {
          const { offers, budget } = parseInput(body);
          send(200, "application/json", JSON.stringify(summaryJSON(compare(offers, budget))));
        } catch (e) {
          send(400, "application/json", JSON.stringify({ error: String((e as Error).message ?? e) }));
        }
      });
    } else if (req.url === "/" || req.url === "/index.html") {
      send(200, "text/html; charset=utf-8", PAGE);
    } else {
      send(404, "application/json", JSON.stringify({ error: "not found" }));
    }
  });
}

const args = process.argv.slice(2);
const langIdx = args.indexOf("--lang");
const lang = langIdx >= 0 ? args[langIdx + 1] : "en";
const cmd = args[0] ?? "demo";

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    if (cmd === "--version" || cmd === "version") {
      console.log("ara1937 1.0.0");
    } else if (cmd === "demo") {
      show(compare(demoOffers(), DEMO_BUDGET), lang);
    } else if (cmd === "compare") {
      if (!args[1]) throw new Error("usage: ara1937 compare exemplo/offers.json");
      const { offers, budget } = parseInput(readFileSync(args[1], "utf8"));
      show(compare(offers, budget), lang);
    } else if (cmd === "grafico") {
      const out = args[1];
      if (out) {
        writeFileSync(out, chartSVG());
        console.log(`wrote ${out}`);
      } else {
        process.stdout.write(chartSVG());
      }
    } else if (cmd === "serve") {
      makeServer().listen(PORT, "127.0.0.1", () =>
        console.log(`ARA 1937 ${NAME_EN} at http://127.0.0.1:${PORT}`),
      );
    } else {
      console.error("commands: demo | compare <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
      process.exit(2);
    }
  } catch (e) {
    console.error(String((e as Error).message ?? e));
    process.exit(1);
  }
}
