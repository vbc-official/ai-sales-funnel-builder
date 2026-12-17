#!/usr/bin/env python3
"""Python CLI runner for ai-sales-funnel-builder."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    return {field: "" for field in SKILL_SPEC["requiredFields"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    missing: List[str] = []
    present: List[str] = []
    for field in SKILL_SPEC["requiredFields"]:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    return {"slug": SKILL_SPEC["slug"], "ready": len(missing) == 0, "present": present, "missing": missing}


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    args = parser.parse_args()
    if args.template:
        Path(args.template).write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return 0
    if args.validate:
        report = validate_payload(json.loads(Path(args.validate).read_text(encoding="utf-8")))
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    print(json.dumps({"slug": SKILL_SPEC["slug"], "title": SKILL_SPEC["title"], "fields": SKILL_SPEC["requiredFields"]}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
