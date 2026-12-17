#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
