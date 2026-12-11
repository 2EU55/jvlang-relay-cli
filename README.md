# jvlang-relay-cli · AI API 中转站存活检测 CLI & 只读 MCP Server

> **2026-12-11 实测核心结论**：巨浪 AI 每日自动巡检 **775 家** AI API 中转站，今日仅 **360 家稳定在线（存活率 46.5%）**，**413 家触发连续失联/疑似跑路预警**。本工具提供零依赖 Node.js CLI 与标准只读 MCP Server，让 Claude Code、Cursor、Windsurf 与终端开发者 3 秒核验中转站实时状态；因每日均有站点失联或改汇率，充值前请务必在 [jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github_cli_readme&utm_campaign=g1030-20) 核验今日在线绿灯。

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

## 4. 2026-12 旗舰模型官方美元基准价 & MCP 故障转移开放数据集

| Model | Official In / Out (1M) | Cache Read | Live Relays (2026-12-11) | Live Benchmark |
| :--- | :--- | :--- | :---: | :--- |
| **Claude Opus 5.5** | $5.00 / $25.00 | $0.50 | 235 | [jvlangai.com/models/claude-opus-5-5](https://jvlangai.com/models/claude-opus-5-5?utm_source=github_cli_readme&utm_campaign=g1030-29) |
| **Claude Sonnet 5.5** | $3.00 / $15.00 | $0.30 | 201 | [jvlangai.com/models/claude-sonnet-5-5](https://jvlangai.com/models/claude-sonnet-5-5?utm_source=github_cli_readme&utm_campaign=g1030-29) |
| **Gemini 4 Argon** | $4.00 / $20.00 | $0.40 | 157 | [jvlangai.com/models/gemini-4-argon](https://jvlangai.com/models/gemini-4-argon?utm_source=github_cli_readme&utm_campaign=g1030-29) |
| **Gemini 3.8 Flash** | $0.75 / $3.75 (2x Jan 1, 2027) | $0.075 | 209 | [jvlangai.com/models/gemini-3-8-flash](https://jvlangai.com/models/gemini-3-8-flash?utm_source=github_cli_readme&utm_campaign=g1030-29) |
| **DeepSeek V4 Pro** | $1.32 / $3.96 (50% off-peak) | $0.044 | 189 | [jvlangai.com/models/deepseek-v4-pro](https://jvlangai.com/models/deepseek-v4-pro?utm_source=github_cli_readme&utm_campaign=g1030-29) |
| **GLM-5.3 (1M)** | $1.40 / $4.40 | $0.26 | 205 | [jvlangai.com/models/glm-5-3](https://jvlangai.com/models/glm-5-3?utm_source=github_cli_readme&utm_campaign=g1030-29) |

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

- **Synced 317 Models Official USD Baselines (2026-12-12)**: GPT-6.2 Astra (/), GPT-6.2 Sol (/), Gemini 4 Hydrogen (.5/.5), Gemini 4 Neon (/), Gemini 4 Carbon/Argon (/), Claude Opus 5.5 (/), Claude Sonnet 5.5 (/), Qwen4 Max (.425/.275), GLM 5.4 (.4/.4), MiniMax M4 (.8/.1).
- **Zero-Upload Local ccusage JSON Auditor (GDPR/DSGVO)**: https://2eu55.github.io/ai-api-relay-monitor/ccusage-claude-5h-limit-audit-2026-en.html
- **OpenRouter 5.5% Credit Fee vs 0%-Fee Routing Benchmark**: https://2eu55.github.io/ai-api-relay-monitor/openrouter-55-fee-alternatives-2026-en.html
