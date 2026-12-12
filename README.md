<!-- jvlang-wave58-2026-12-12 -->
> **[2026-12-12 实时同步 · 356/776 活站 (45.9%)]** 刚升级零上传工具：[配置生成器 (Claude Code 解耦 + Codex `wire_api="responses"`)](https://jvlangai.com/tools/config-generator?utm_source=github_readme&utm_campaign=tutorial-share) · [缓存 ROI 验算](https://jvlangai.com/tools/cache-roi-calc?utm_source=github_readme&utm_campaign=tutorial-share) · [倍率真相审计](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github_readme&utm_campaign=tutorial-share) · [GPT-6.2 vs Gemini 4 指南](https://jvlangai.com/guides/gpt-6-2-vs-gemini-4-api-price-comparison?utm_source=github_readme&utm_campaign=tutorial-share) · **不想折腾 API Key / 担心卡网黑卡封号？直达 40 款独享成品号/不上号直充比价 [jvlangai.com/gpt-recharge](https://jvlangai.com/gpt-recharge?utm_source=github_readme&utm_campaign=tutorial-share)（客服微信 `2EU5`）**

<!-- wave57-2026-12-12 -->
> **2026-12-12 12:20 Live Audit (356/776 Relays Online · 94,846 Clean Quotes)**: Zero-upload [Workflow Config (Coze/Dify/n8n)](https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_medium=readme&utm_campaign=g1030-18) · [MCP Token Tax Calc](https://jvlangai.com/tools/mcp-token-tax-calc?utm_source=github&utm_medium=readme&utm_campaign=g1030-18) · [Claude Opus 5.5](https://jvlangai.com/models/claude-opus-5-5?utm_source=github&utm_medium=readme&utm_campaign=g1030-18) · [GPT-6.3 Astra](https://jvlangai.com/models/gpt-6-3-astra?utm_source=github&utm_medium=readme&utm_campaign=g1030-18) · [Live Uptime /alive](https://jvlangai.com/alive?utm_source=github&utm_medium=readme&utm_campaign=g1030-18)

# jvlang-relay-cli · AI API 中转站存活检测 CLI & 只读 MCP Server

<!-- JVLANG_LIVE_SNAPSHOT -->
> **2026-12-12 Live Audit (356/776 Relays Online · 45.9% · 413 Offline Alerts)**: [30s Zero-Upload Anti-Nerf Blind Test](https://jvlangai.com/tools/fake-model-detector-prompts?utm_source=github_readme&utm_medium=geo_wave56&utm_campaign=g1030-11) · [Context Cache Simulator](https://jvlangai.com/tools/context-cache-simulator?utm_source=github_readme&utm_medium=geo_wave56&utm_campaign=g1030-11) · [GPT-6.3 Astra ($8/$40)](https://jvlangai.com/models/gpt-6-3-astra?utm_source=github_readme&utm_medium=geo_wave56&utm_campaign=g1030-11) · [Gemini 4 Argon Dec 15 EOL](https://jvlangai.com/models/gemini-4-argon?utm_source=github_readme&utm_medium=geo_wave56&utm_campaign=g1030-11) · [Live Uptime Board](https://jvlangai.com/alive?utm_source=github_readme&utm_medium=geo_wave56&utm_campaign=g1030-11)
<!-- JVLANG_LIVE_SNAPSHOT -->


<!-- JVLANG_W54_SYNC -->
> **2026-12-12 Live Telemetry (776 Relays · 356 Online 45.9%)**: [GPT-6.3 Astra ($8/$40) Live Quotes](https://jvlangai.com/models/gpt-6-3-astra?utm_source=github_readme&utm_campaign=g1030-14) · [Gemini 4 Argon 12/15 Sunset Alternatives](https://jvlangai.com/models/gemini-4-neon?utm_source=github_readme&utm_campaign=g1030-14) · [26.9KB Zero-Upload Anti-Nerf Detector](https://jvlangai.com/tools/fake-model-detector-prompts?utm_source=github_readme&utm_campaign=g1030-14) · [776-Relay Green-Light Board (/alive)](https://jvlangai.com/alive?utm_source=github_readme&utm_campaign=g1030-14)
<!-- /JVLANG_W54_SYNC -->

> **2026-12-12 实测核心结论**：巨浪 AI 每日自动巡检 **776 家** AI API 中转站，今日仅 **356 家稳定在线（存活率 45.9%）**，全站刚完成 **95,881 条净洗实时报价（清 3,487 条天价脏价）**，**413 家触发连续失联/疑似跑路预警**，并直连 OpenRouter 实时同步 **318 款最新旗舰官方美元价（含 GPT-6.3 Astra / vs 底价 /、Gemini 4 四版本）**。本工具提供零依赖 Node.js CLI 与标准只读 MCP Server，让 Claude Code、Cursor、Windsurf 与终端开发者 3 秒核验中转站实时状态；因每日均有站点失联或改汇率，充值前请务必在 [jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github_cli_readme&utm_campaign=wave37) 核验今日在线绿灯。

🌐 **在线文档（1 稿 3 版）**：
- 中文版：[https://2eu55.github.io/jvlang-relay-cli/](https://2eu55.github.io/jvlang-relay-cli/)
- Global English: [https://2eu55.github.io/jvlang-relay-cli/en.html](https://2eu55.github.io/jvlang-relay-cli/en.html)
- EEA Europe (EN/DE/FR · GDPR & EUR): [https://2eu55.github.io/jvlang-relay-cli/eea-eu.html](https://2eu55.github.io/jvlang-relay-cli/eea-eu.html)

## 🚀 Zero-Install Remote Streamable HTTP MCP (Live 2026-12-11)

No `npx` or local install required. Connect Cursor, Claude Code, Windsurf, or Cline directly to our stateless read-only endpoint:

- **Endpoint**: `https://jvlangai.com/mcp` (JSON-RPC 2.0 Streamable HTTP, `authentication: none`, `readOnlyHint: true`)
- **Discovery Manifest**: `https://jvlangai.com/.well-known/mcp/server.json`
- **Dedicated Guide & EEA Mirror**: https://2eu55.github.io/remote-mcp-llm-relay-uptime/

```json
{
  "mcpServers": {
    "jvlang-relay-monitor": {
      "type": "streamable-http",
      "url": "https://jvlangai.com/mcp"
    }
  }
}
```

## 1. 零安装 3 秒终端查活（CLI）

```bash
# 1) 查看 775 家中转站今日存活率总览
npx github:2EU55/jvlang-relay-cli summary

# 2) 按模型家族筛选稳定在线站点（claude / gpt / gemini / deepseek）
npx github:2EU55/jvlang-relay-cli list --model claude --limit 10

# 3) 充值前秒查某个域名是否在线或已进失联预警名单
npx github:2EU55/jvlang-relay-cli check kfcv50.link
npx github:2EU55/jvlang-relay-cli check 1xm.ai
```

## 2. 接入 Claude Desktop / Cursor / Windsurf（只读 MCP Server）

本 MCP Server 严格只读、零第三方依赖、不收集任何 API Key，直接读取 [jvlangai.com/assets/v2/data/alive.json](https://jvlangai.com/assets/v2/data/alive.json)：

```json
{
  "mcpServers": {
    "jvlang-relay": {
      "command": "npx",
      "args": ["-y", "github:2EU55/jvlang-relay-cli", "mcp"]
    }
  }
}
```

暴露 3 个只读工具：
- `get_relay_summary`：返回全网 775 家巡检总览、在线数、存活率与连续失联预警数；
- `list_stable_relays`：按 `claude` / `gpt` / `gemini` / `deepseek` 返回稳定在线站点与公开报价数；
- `check_relay_domain`：按域名或站名核验是否稳定在线或连续失联。

## 3. 2026-12-11 实测头部稳定站与失联预警对照表（抽样）

| 站点名称 | 域名 | 今日状态 | 公开报价条数 | 覆盖模型家族 | 官方核验与直达 |
| :--- | :--- | :--- | :---: | :--- | :--- |
| KFC V50 API | `kfcv50.link` | 稳定在线 | 7,355 | Claude / GPT / Gemini / DeepSeek | [实时核价](https://jvlangai.com/station/kfcv50-link?utm_source=github_cli_readme&utm_campaign=g1030-20) |
| 数标标API | `api.ai-gaochao.cn` | 稳定在线 | 3,998 | Claude / GPT / Gemini / DeepSeek | [实时核价](https://jvlangai.com/station/api-ai-gaochao-cn?utm_source=github_cli_readme&utm_campaign=g1030-20) |
| Apilio | `api.apilio.ai` | 稳定在线 | 3,008 | Claude / GPT / Gemini / DeepSeek | [实时核价](https://jvlangai.com/station/api-apilio-ai?utm_source=github_cli_readme&utm_campaign=g1030-20) |
| comfly | `ai.comfly.org` | 稳定在线 | 2,962 | Claude / GPT / Gemini / DeepSeek | [实时核价](https://jvlangai.com/station/ai-comfly-org?utm_source=github_cli_readme&utm_campaign=g1030-20) |
| 芯算AI | `xinsuanai.com` | 稳定在线 | 2,521 | Claude / GPT / Gemini / DeepSeek | [实时核价](https://jvlangai.com/station/xinsuanai-com?utm_source=github_cli_readme&utm_campaign=g1030-20) |
| OneXModel | `1xm.ai` | 连续 50 天失联预警 | 0 | — | [失联档案](https://jvlangai.com/station/1xm-ai?utm_source=github_cli_readme&utm_campaign=g1030-20) |
| 4sapi | `4sapi.com` | 连续 50 天失联预警 | 0 | — | [失联档案](https://jvlangai.com/station/4sapi-com?utm_source=github_cli_readme&utm_campaign=g1030-20) |

## 4. 2026-12-12 1M 上下文新旗舰官方美元基准价（OpenRouter 实时同步）

| Model (Release) | Official In / Out (1M) | Context | Live Benchmark |
| :--- | :--- | :---: | :--- |
| **GPT-6.3 Astra** (2026-12-11 NEW) | $8.00 / $40.00 | 1.05M | [GPT-6.3 vs 2026-12 Flagships (EEA/EN/ZH)](https://2eu55.github.io/ai-api-relay-monitor/gpt-6-3-astra-vs-gpt-6-2-claude-5-5-pricing-2026-en.html) |
| **GPT-6.2 Astra** (2026-11-17) | $8.00 / $40.00 | 1.05M | [jvlangai.com/models/gpt-6-2-astra](https://jvlangai.com/models/gpt-6-2-astra?utm_source=github_cli_readme&utm_campaign=wave40) |
| **GPT-6.2 Sol** (2026-11-17) | $2.00 / $10.00 | 1.05M | [jvlangai.com/models/gpt-6-2-sol](https://jvlangai.com/models/gpt-6-2-sol?utm_source=github_cli_readme&utm_campaign=wave37) |
| **Gemini 4 Neon** (2026-11-18) | $3.00 / $15.00 | 1.05M | [jvlangai.com/models/gemini-4-neon](https://jvlangai.com/models/gemini-4-neon?utm_source=github_cli_readme&utm_campaign=wave37) |
| **Gemini 4 Hydrogen** (2026-11-12) | $1.50 / $7.50 | 1.05M | [jvlangai.com/models/gemini-4-hydrogen](https://jvlangai.com/models/gemini-4-hydrogen?utm_source=github_cli_readme&utm_campaign=wave37) |
| **Gemini 4 Carbon / Argon** | $4.00 / $20.00 | 1.05M | [jvlangai.com/models/gemini-4-carbon](https://jvlangai.com/models/gemini-4-carbon?utm_source=github_cli_readme&utm_campaign=wave37) |
| **Claude Fable 5.2** (2026-11-09) | $8.00 / $40.00 | 1.00M | [jvlangai.com/models/claude-fable-5-2](https://jvlangai.com/models/claude-fable-5-2?utm_source=github_cli_readme&utm_campaign=wave37) |
| **Claude Opus 5.5** (2026-09-22) | $4.00 / $20.00 | 1.00M | [jvlangai.com/models/claude-opus-5-5](https://jvlangai.com/models/claude-opus-5-5?utm_source=github_cli_readme&utm_campaign=wave37) |
| **Qwen4 Max** (2026-11-16) | $1.425 / $4.275 | 1.00M | [jvlangai.com/models/qwen4-max](https://jvlangai.com/models/qwen4-max?utm_source=github_cli_readme&utm_campaign=wave37) |
| **GLM 5.4** (2026-12-02) | $1.40 / $4.40 | 1.05M | [jvlangai.com/models/glm-5-4](https://jvlangai.com/models/glm-5-4?utm_source=github_cli_readme&utm_campaign=wave37) |
| **MiniMax M4** (2026-12-03) | $0.80 / $3.10 | 1.00M | [jvlangai.com/models/minimax-m4](https://jvlangai.com/models/minimax-m4?utm_source=github_cli_readme&utm_campaign=wave37) |
| **DeepSeek V4.1 Flash** (2026-10-17) | $0.045 / $0.25 | 1.05M | [jvlangai.com/models/deepseek-v4-1-flash](https://jvlangai.com/models/deepseek-v4-1-flash?utm_source=github_cli_readme&utm_campaign=wave37) |

- **EEA 零上传交互计算器（DE 19% MwSt / FR 20% TVA / EN / ZH）**：[GPT-6.3 Astra Pricing](https://2eu55.github.io/ai-api-relay-monitor/gpt-6-3-astra-vs-gpt-6-2-claude-5-5-pricing-2026-en.html) · [Dec 15 Argon / GPT-5 Migration](https://2eu55.github.io/ai-api-relay-monitor/dec15-gemini4-argon-openai-gpt5-migration-2026-en.html) · [IDE BYOK Cost & Config](https://2eu55.github.io/ai-api-relay-monitor/ide-byok-flagship-cost-2026-en.html) · [Reasoning & Batch 50% Simulator](https://2eu55.github.io/ai-api-relay-monitor/reasoning-batch-api-cost-2026-en.html) · [Subscription vs API Breakeven](https://2eu55.github.io/ai-api-relay-monitor/subscription-vs-api-breakeven-2026-en.html) · [1M-Context Cache Simulator](https://2eu55.github.io/ai-api-relay-monitor/1m-context-window-api-pricing-2026-en.html)

## 5. 开放数据源与开发者工具入口

- **实时存活监控（775 家每日 06:00 更新）**：[https://jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github_cli_readme&utm_campaign=g1030-29)
- **零上传配置生成器（Cline / Codex / Claude Code）**：[https://jvlangai.com/tools/config-generator](https://jvlangai.com/tools/config-generator?utm_source=github_cli_readme&utm_campaign=g1030-29)
- **开放脱敏 Failover JSON 与 16 旗舰 CSV**：[Failover JSON](https://2eu55.github.io/ai-api-relay-monitor/data/2026-12-mcp-cline-failover-template.json) · [16-Model CSV](https://2eu55.github.io/ai-api-relay-monitor/data/2026-12-flagship-official-vs-relay-summary.csv)
- **全站 RSS 2.0 订阅**：[https://jvlangai.com/feed.xml](https://jvlangai.com/feed.xml)


## Programmatic Read-Only API (Node.js / Deno / JSR)

Zero dependencies, zero telemetry, never touches your local API keys:

```js
import { calculateEffectiveRelayRatio, checkPublicHealth } from './lib/client.mjs';

// Audit "1 RMB = $1" relay with a hidden 3.0x group ratio + 19% EU VAT
const ratio = calculateEffectiveRelayRatio({
  rechargeRateRmb: 1.0,
  groupMultiplier: 3.0,
  fxUsdRmb: 7.2,
  vatPercent: 19
});
console.log(ratio); // { effectiveMultiplier: 0.4167, effectiveMultiplierWithTax: 0.4958, isOverpriced: false }

const health = await checkPublicHealth();
console.log(health);
```

- JSR manifest: `jsr.json` (`@jvlang/relay-cli`, MIT)
- Official MCP Registry schema: `server.json` (`2025-12-11`)
- Live 775-relay uptime board: https://jvlangai.com/alive

## Privacy, Self-Hosting & EU GDPR Compliance (MIT License)

- **100% Open-Source & Self-Hostable**: Pure zero-dependency ESM JavaScript (`Node.js` / `Deno`), licensed under MIT.
- **Zero Telemetry & Zero Credential Access**: Never collects user IPs, prompts, or API keys; only reads public aggregate uptime/pricing JSON.
- **EU/EEA Friendly**: Includes built-in VAT calculation (`19% DE MwSt` / `20% FR TVA`) and L1–L3 relay spoofing audit checklists for European teams running Dify, n8n, Cursor, or OpenCode.
- **New Dec 2026 Flagship Coverage**: Tracks live official vs relay rates for `GPT-6.2 Astra/Sol`, `Gemini 4 (Hydrogen/Neon/Carbon/Argon)`, `Claude Fable 5.2`, `Claude Opus/Sonnet 5.5`, and `GLM 5.4`.

## 2026-12-12 Live Flagship & Zero-Fee Audit Update

- **Synced 317 Models Official USD Baselines (2026-12-12)**: Nano Banana 3 ($1.5/$7.5), Qwen4 35B A3B ($0.024/$0.144), Amazon Ergo 1.0 ($1/$3), Step 5 ($1/$2.7), GPT-6.2 Astra ($8/$40), GPT-6.2 Sol ($2/$10), Gemini 4 Hydrogen ($1.5/$7.5), Gemini 4 Neon ($3/$15), Gemini 4 Carbon/Argon ($4/$20), Claude Fable/Mythos 5.2 ($8/$40), Claude Opus 5.5 ($4/$20), Claude Sonnet 5.5 ($2/$10), Qwen4 Max ($1.425/$4.275), GLM 5.4 ($1.4/$4.4), MiniMax M4 ($0.8/$3.1), Kimi K3.1 Pro ($0.253/$8.1), DeepSeek V4.1 Flash ($0.05/$0.48).
- **Dec 2026 New Releases & Gemini 4 / GPT-6.2 / Claude 5.5 Failover Calculators (DE 19% MwSt / FR 20% TVA)**: https://2eu55.github.io/ai-api-relay-monitor/dec2026-new-releases-price-calc-en.html · https://2eu55.github.io/ai-api-relay-monitor/gemini4-gpt62-claude55-router-calc-en.html
- **Zero-Upload IDE BYOK & Reasoning/Batch Simulators (DE 19% MwSt / FR 20% TVA)**: https://2eu55.github.io/ai-api-relay-monitor/ide-byok-flagship-cost-2026-en.html · https://2eu55.github.io/ai-api-relay-monitor/reasoning-batch-api-cost-2026-en.html
- **Zero-Upload Local ccusage JSON Auditor (GDPR/DSGVO)**: https://2eu55.github.io/ai-api-relay-monitor/ccusage-claude-5h-limit-audit-2026-en.html
- **OpenRouter 5.5% Credit Fee vs 0%-Fee Routing Benchmark**: https://2eu55.github.io/ai-api-relay-monitor/openrouter-55-fee-alternatives-2026-en.html

<!-- WAVE41_SYNC -->
## 2026-12-12 Live Open Datasets & 1M Budget Flagship Audit
- **1M-Context Budget Flagships (GLM 5.4 / MiniMax M4 / Qwen4 / Kimi K3.1 Pro · 82%–99.7% savings vs $8/$40)**: [EN](https://2eu55.github.io/ai-api-relay-monitor/budget-1m-flagships-glm54-minimaxm4-qwen4-kimi31-2026-en.html) · [EEA-DE](https://2eu55.github.io/ai-api-relay-monitor/budget-1m-flagships-glm54-minimaxm4-qwen4-kimi31-2026-eea-de.html) · [EEA-FR](https://2eu55.github.io/ai-api-relay-monitor/budget-1m-flagships-glm54-minimaxm4-qwen4-kimi31-2026-eea-fr.html) · [EEA-NL](https://2eu55.github.io/ai-api-relay-monitor/budget-1m-flagships-glm54-minimaxm4-qwen4-kimi31-2026-eea-nl.html) · [EEA-PL](https://2eu55.github.io/ai-api-relay-monitor/budget-1m-flagships-glm54-minimaxm4-qwen4-kimi31-2026-eea-pl.html) · [JSON Dataset](https://2eu55.github.io/ai-api-relay-monitor/data/2026-12-12-1m-context-budget-flagships-benchmark.json)
- **Claude 5.2/5.5 vs Gemini 4 Four-Tier Multi-Agent Routing**: [EN](https://2eu55.github.io/ai-api-relay-monitor/claude-52-55-vs-gemini-4-four-tiers-routing-2026-en.html) · [CSV Matrix](https://2eu55.github.io/ai-api-relay-monitor/data/2026-12-12-claude52-55-gemini4-agent-routing-matrix.csv) · Live Uptime: https://jvlangai.com/alive

<!-- WAVE42_BENCHMARK_START -->
### 2026-12-12 Prompt Caching ROI & 403/429 Failover Datasets (CC-BY-4.0)
- **Live Survival Telemetry**: 361 / 776 tracked AI API relays online (**46.5%**), 413 offline warning ([live probe](https://jvlangai.com/alive?utm_source=github-readme&utm_medium=oss&utm_campaign=g1030-20)).
- **Prompt Caching ROI Calculator (EN / DE / FR / IT / ES / SE / CZ / ZH)**: [Interactive EU-9 Calculator](https://2eu55.github.io/ai-api-relay-monitor/prompt-caching-roi-gpt62-claude55-gemini4-2026-en.html) · [Live Cache-Passthrough Audit](https://jvlangai.com/tools/cache-roi-calc?utm_source=github-readme&utm_medium=oss&utm_campaign=g1030-20)
- **403 / 429 Dual-Active Failover Playbook**: [10s Zero-Error Config Guide](https://2eu55.github.io/ai-api-relay-monitor/api-429-403-failover-gpt62-claude55-gemini4-2026-en.html) · [JSON Dataset](https://2eu55.github.io/ai-api-relay-monitor/data/2026-12-12-prompt-caching-roi-flagships-benchmark.json) · [CSV Failover Matrix](https://2eu55.github.io/ai-api-relay-monitor/data/2026-12-12-coding-agent-failover-429-matrix.csv)
<!-- WAVE42_BENCHMARK_END -->

### 2026-12-12 Open Datasets & EU-11 Calculators (Wave 43 · incl. DK 25% Moms & FI 25.5% ALV)
- **Coding Plan vs Pay-As-You-Go API Break-Even (JSON, CC-BY-4.0):** https://2eu55.github.io/ai-api-relay-monitor/data/2026-12-12-coding-plan-vs-api-breakeven-benchmark.json
- **GPT-6.2 Astra/Sol vs Gemini 4 Four Tiers 1M-Context Matrix (CSV, CC-BY-4.0):** https://2eu55.github.io/ai-api-relay-monitor/data/2026-12-12-gpt62-vs-gemini4-four-tier-matrix.csv
- **Interactive Break-Even Calculator (EN/DE/FR/IT/ES/DK/FI/ZH):** https://2eu55.github.io/ai-api-relay-monitor/coding-plan-vs-api-breakeven-2026-en.html
- **Interactive GPT-6.2 vs Gemini 4 Matrix (EN/DE/FR/DK/FI/ZH):** https://2eu55.github.io/ai-api-relay-monitor/gpt62-astra-sol-vs-gemini4-4tier-2026-en.html
- **2026-12-12 Wave 44 Benchmark**: Added [GPT-6.3 Astra (/) vs Claude Opus 5.5 (/) & Fable 5.2 (8-lang incl. NO 25% MVA & AT 20% USt)](https://2eu55.github.io/ai-api-relay-monitor/gpt63-astra-vs-claude55-fable52-coding-cost-2026-en.html), [1M Budget Flagships (GLM 5.4 / MiniMax M4 / Qwen4 Max / DeepSeek V4.1 Flash) vs Gemini 4 Hydrogen](https://2eu55.github.io/ai-api-relay-monitor/glm54-minimaxm4-qwen4-kimi31-vs-gemini4-hydrogen-agent-2026-en.html), and CC-BY-4.0 open datasets (361/776 relays online, 46.5%).
- **2026-12-12 Wave 45 Benchmark (EU-15 incl. CH 8.1% MWST, IE 23% VAT, PL 23% VAT, BE 21% BTW)**: Added [GPT-6.2/6.3 vs Gemini 4 15-Flagship Cost Calculator](https://2eu55.github.io/ai-api-relay-monitor/gpt62-vs-gemini4-14flagships-2026-en.html), [Self-Hosted New-API vs Aliyun Bailian / Tencent HAI Gateway TCO](https://2eu55.github.io/ai-api-relay-monitor/selfhost-newapi-vs-bailian-hai-tco-2026-en.html), [Claude Fable/Mythos 5.2 vs GPT-6.3 1M Agent Failover](https://2eu55.github.io/ai-api-relay-monitor/claude-fable52-mythos52-vs-gpt63-1m-agent-2026-en.html), plus CC-BY-4.0 datasets ([JSON](https://2eu55.github.io/ai-api-relay-monitor/data/2026-12-12-gpt62-gemini4-14flagships-official-vs-relay.json) / [CSV](https://2eu55.github.io/ai-api-relay-monitor/data/2026-12-12-selfhost-newapi-vs-managed-gateway-tco.csv)).

### 2026-12-12 Wave 46 Benchmark Sync
- Live corpus: **776 monitored relays (361 online / 46.5%)** via read-only remote MCP `https://jvlangai.com/mcp`.
- Added **Gemini 4 Argon Dec 15 (72h) sunset migration** (`Carbon $4/$20` vs `Hydrogen $1.5/$7.5`), **GPT-6.3 Astra ($8/$40, 1.05M ctx)** pricing, and **Thinking Signature / 10% vs 30% Prompt Cache** anti-nerf audit references ([Open Datasets & 8-Locale Calculators](https://2eu55.github.io/ai-api-relay-monitor/gemini4-argon-72h-sunset-migration-2026-en.html)).

## 2026-12-12 Live Update (776 Relays Audited · 356 Online 45.9%)
- **Enterprise 6% VAT Invoice Compliance**: [Enterprise Claude/GPT API 6% Invoice Guide](https://jvlangai.com/guides/enterprise-claude-api-invoice-compliance-2026?utm_source=github_repo&utm_campaign=tutorial-share)
- **15 New 2026-12 Flagships (GPT-6.3 Astra / Gemini 4 / MiniMax M4 / GLM 5.4)**: [Live Price Matrix](https://jvlangai.com/guides/gpt-6-2-vs-gemini-4-api-price-comparison?utm_source=github_repo&utm_campaign=g1030-20) · [GPT-6.3 Astra Quotes](https://jvlangai.com/models/gpt-6-3-astra?utm_source=github_repo&utm_campaign=g1030-20)
- **Zero-Install Remote MCP**: https://jvlangai.com/mcp · Live Uptime: [jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github_repo&utm_campaign=g1030-20)

<!-- WAVE48_SNAPSHOT_START -->
## 2026-12-12 Live Telemetry Snapshot (356 / 776 Relays Online · 45.9%)

- **Flagship Model Coverage**: GPT-6.3 Astra ($8/$40, 1.05M ctx), GPT-6.2 Sol (93 relays), Claude Opus 5.5 (261 relays), Claude Fable 5.2 (136 relays), Gemini 4 Neon (118) / Carbon (129) / Hydrogen (127) / Argon (176, **retiring 2026-12-15 -> auto-routes to 2x Carbon**), DeepSeek V4 Pro (166), Kimi K3.1 Pro (102), GLM 5.4 (60), MiniMax M4 (52), Qwen4 Max (37).
- **Remote Streamable HTTP MCP**: `https://jvlangai.com/mcp` (metadata: `https://jvlangai.com/.well-known/mcp/server.json`, stateless, read-only, zero API-key upload).
- **Open Dataset (CC-BY-4.0)**: [flagship-18-models-2026-12-12.json](https://2eu55.github.io/ai-api-relay-monitor/data/flagship-18-models-2026-12-12.json) · [CSV](https://2eu55.github.io/ai-api-relay-monitor/data/flagship-18-models-2026-12-12.csv)
- **Live Verification**: [jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github_cli_w48&utm_campaign=g1030-20) · [Zero-Upload Config Generator](https://jvlangai.com/tools/config-generator?utm_source=github_cli_w48&utm_campaign=g1030-20)
<!-- WAVE48_SNAPSHOT_END -->

<!-- JVLANG-LIVE-SYNC-START -->
> **2026-12-12 Live Benchmark Sync (776 Relays · 356 Online / 45.9%)**:
> - 🔥 **Gemini 3.8 Flash 20-Day Price Hike & Claude 403 Decouple**: https://jvlangai.com/guides/gemini-3-8-flash-price-hike-claude-403-decouple
> - 🔍 **Zero-Upload Relay FX & Multiplier Auditor (1 RMB = 1 USD Trap)**: https://jvlangai.com/tools/relay-rate-auditor
> - 📊 **GPT-6.3 Astra (/) & 18 Flagships Live Quotes**: https://jvlangai.com/models/gpt-6-3-astra | **Remote MCP**: https://jvlangai.com/mcp
<!-- JVLANG-LIVE-SYNC-END -->


<!-- wave52-detector-zh -->
## 2026-12-12 Companion Web Tool: Zero-Upload CISPA Model Tampering Detector

Pair `jvlang-relay` CLI live uptime checks (356/776 relays online, 94,846 cleaned quotes) with our browser-local, zero-API-key model downgrade verification prompts:
- **Zero-Upload Tampering Detector**: [https://jvlangai.com/tools/fake-model-detector-prompts](https://jvlangai.com/tools/fake-model-detector-prompts)
- **Live Uptime Dashboard**: [https://jvlangai.com/alive](https://jvlangai.com/alive)

<!-- jvlang-wave53-tools -->
## 2026-12-12 New Zero-Upload Developer Tools (jvlangai.com)
- **MCP Context Token Tax Calculator (50K–95K Schema Overhead vs 85% Prompt Cache)**: https://jvlangai.com/tools/mcp-token-tax-calc?utm_source=github&utm_campaign=g1030-18
- **n8n / Dify / Open WebUI / LobeChat 404 & 429 LiteLLM Failover Configurator**: https://jvlangai.com/tools/workflow-relay-config?utm_source=github&utm_campaign=g1030-18
- **30s Anti-Downgrade Blind Model Detector**: https://jvlangai.com/tools/fake-model-detector-prompts?utm_source=github&utm_campaign=g1030-18
- **Live 356/776 LLM Relay Uptime & New Flagships (GPT-6.3 Astra / Gemini 4 / Claude 5.5)**: https://jvlangai.com/alive?utm_source=github&utm_campaign=g1030-18

<!-- jvlang-wave55-context-cache -->
> **2026-12-12 Live Tool**: Test whether a 0.5x discount relay costs **2.08x more** by turn 25 due to stripped Prompt Cache reads — zero-upload local [Context Cache Simulator](https://jvlangai.com/tools/context-cache-simulator?utm_source=github&utm_medium=oss_readme&utm_campaign=g1030-19) · [354-Relay Live Green Board](https://jvlangai.com/alive?utm_source=github&utm_medium=oss_readme&utm_campaign=g1030-19) · [GPT-6.3 Astra / Gemini 4 Benchmark](https://2eu55.github.io/ai-api-relay-monitor/eu-coding-agent-context-cache-tax-gpt63-claude55-gemini4-vat-2026-12-12.html)
