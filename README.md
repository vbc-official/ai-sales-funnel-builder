# AI Sales Funnel Builder

> **EN:** Map TOFU-MOFU-BOFU conversion funnels, lead magnets, upsells, and KPI benchmarks | **VI:** Thiết kế phễu bán hàng đa tầng, mồi thu hút khách tiềm năng và kịch bản tăng giá trị đơn
> **Target Users / Đối tượng:** Growth Marketers, Founders / Nhà tiếp thị, Chủ doanh nghiệp | **Group:** Global Bilingual | **Categories:** `Marketing, Business, E-commerce`

Map TOFU-MOFU-BOFU conversion funnels, lead magnets, upsells, and KPI benchmarks. Thiết kế phễu bán hàng đa tầng, mồi thu hút khách tiềm năng và kịch bản tăng giá trị đơn.

---

## When to Use / Khi nào sử dụng

- Launching a new product, course, SaaS, or e-commerce offer and needing a full TOFU-MOFU-BOFU funnel map.
- Designing a lead magnet and tripwire value ladder to lower customer acquisition cost (CAC).
- Adding order bumps, one-click upsells (OCU), or downsells to increase Average Order Value (AOV).
- Diagnosing where traffic drops off between ad click, opt-in, sales page, and checkout.

## Workflow / Quy trình thực hiện

1. **Design the Value Ladder / Thiết kế Thang giá trị**:
2. **Architect TOFU-MOFU-BOFU Stages / Xây dựng 3 tầng phễu**:
3. **Configure AOV Accelerators / Thiết lập kịch bản tăng giá trị đơn**:
4. **Set Stage KPI Benchmarks & Drop-Off Diagnostics / Đặt KPI & Chẩn đoán điểm rơi**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-sales-funnel-builder/SKILL.md](./skills/ai-sales-funnel-builder/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-sales-funnel-builder/references/templates.md](./skills/ai-sales-funnel-builder/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-sales-funnel-builder.git
```

### Antigravity (Plugin)
Copy `ai-sales-funnel-builder/` into your plugins directory / Chép thư mục `ai-sales-funnel-builder/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-sales-funnel-builder\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-sales-funnel-builder/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-sales-funnel-builder/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-sales-funnel-builder/SKILL.md` and bilingual templates in `skills/ai-sales-funnel-builder/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Launching a new product, course, SaaS, or e-commerce offer and needing a full TOFU-MOFU-BOFU funnel map"*
- *"Designing a lead magnet and tripwire value ladder to lower customer acquisition cost (CAC)"*
- *"Adding order bumps, one-click upsells (OCU), or downsells to increase Average Order Value (AOV)"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
