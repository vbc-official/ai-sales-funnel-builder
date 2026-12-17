import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-sales-funnel-builder",
  "title": "AI Sales Funnel Builder - Map TOFU-MOFU-BOFU conversion funnels, lead magnets, upsells, and KPI benchmarks | Thiết kế phễu bán hàng đa tầng, mồi thu hút khách tiềm năng và kịch bản tăng giá trị đơn",
  "description": "Map TOFU-MOFU-BOFU conversion funnels, lead magnets, upsells, and KPI benchmarks. Thiết kế phễu bán hàng đa tầng, mồi thu hút khách tiềm năng và kịch bản tăng giá trị đơn. Target: Growth Marketers, Founders / Nhà tiếp thị, Chủ doanh nghiệp.",
  "prompts": [
    "Launching a new product, course, SaaS, or e-commerce offer and needing a full TOFU-MOFU-BOFU funnel map",
    "Designing a lead magnet and tripwire value ladder to lower customer acquisition cost (CAC)",
    "Adding order bumps, one-click upsells (OCU), or downsells to increase Average Order Value (AOV)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
