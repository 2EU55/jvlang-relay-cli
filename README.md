# jvlang-relay-cli · AI API 中转站存活查询 CLI & 只读 MCP Server

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-2eu55-jvlang-relay-cli-cbb37122/badge.svg)](https://www.tensorblock.co/mcp/servers/github-2eu55-jvlang-relay-cli-cbb37122)

零依赖 Node.js（`>=18`）命令行与只读 MCP Server，直接读取 [jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github_cli&utm_campaign=g1030-20) 每日公开巡检快照，帮助开发者在终端、Claude Code、Cursor、Windsurf 或工作流中快速核实第三方 AI API 中转站官网可达状态与连续失联记录。

> **2026-12-12 公开快照（`alive.json` 实测口径）**：共跟踪 **776 家**中转站，其中 **356 家稳定可达**、**7 家本周新失联**、**410 家连续失联预警**、**3 家证据不足（未探测）**。
>
> **数据边界与隐私声明**：本工具仅读取公开聚合状态与报价数据，**不收集、不上传任何 API Key、账单或个人身份信息**；官网可达或公开报价同步**不代表**真实 API 调用通过、计费倍率一致或资金安全；单次失联或超时**不等于**确认跑路。充值前请自行小额验证并核实当日状态。

---

## 1. 零安装使用方式

当前本工具尚未发布至 npm / JSR 注册表，推荐以下两种零配置自助方式（无需登录、无需 API Key）：

### 方式 A：远程 Streamable HTTP MCP（最简，免本地执行）

直接在 Cursor、Claude Code、Windsurf 或支持 Streamable HTTP 的客户端中连接：

- **Endpoint**: `https://jvlangai.com/mcp`（只读、`authentication: none`）
- **Discovery Manifest**: `https://jvlangai.com/.well-known/mcp/server.json`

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

### 方式 B：终端 CLI / 本地 stdio MCP（`npx github:` 直接运行）

```bash
# 1) 查看 776 家中转站当日状态总览（稳定 / 本周新失联 / 连续失联预警 / 证据不足）
npx -y github:2EU55/jvlang-relay-cli summary

# 2) 按模型家族筛选稳定可达站点（claude / gpt / gemini / deepseek）
npx -y github:2EU55/jvlang-relay-cli list --model claude --limit 10

# 3) 充值前核查某个域名或站名状态
npx -y github:2EU55/jvlang-relay-cli check kfcv50.link
npx -y github:2EU55/jvlang-relay-cli check 1xm.ai
```

本地 stdio MCP 配置（适用于仅支持 stdio 的客户端）：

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
- `get_relay_summary`：返回全网巡检总览（稳定、本周新失联、连续失联预警、证据不足）及边界声明；
- `list_stable_relays`：按 `claude` / `gpt` / `gemini` / `deepseek` 返回稳定可达站点与公开报价条数；
- `check_relay_domain`：按域名或站名查询当前状态、观察天数与失败天数。

---

## 2. 配套浏览器本地工具（零上传，勿填真实 API Key）

针对日常接入中转站最常遇到的 4 类实操问题，可直接打开对应页面自助排查：

| 常见场景 | 对应工具与直接入口 |
| :--- | :--- |
| 充值前核实站点今日是否可达与失联历史 | [防跑路存活榜 `/alive`](https://jvlangai.com/alive?utm_source=github_cli&utm_campaign=g1030-20) |
| 实付金额与到账余额不同，换算真实单次扣费 | [余额换算器 `/guides/api-cost#calculator`](https://jvlangai.com/guides/api-cost?utm_source=github_cli&utm_campaign=g1030-20#calculator) |
| 模型单价相同，核对充值汇率与分组倍率差价 | [计费倍率换算 `/tools/relay-rate-auditor`](https://jvlangai.com/tools/relay-rate-auditor?utm_source=github_cli&utm_campaign=g1030-20) |
| n8n / Dify / Claude Code / Codex 报 404（多拼 `/v1`）排错 | [工作流接入排错 `/tools/workflow-relay-config`](https://jvlangai.com/tools/workflow-relay-config?utm_source=github_cli&utm_campaign=g1030-20) |

---

## 3. 2026-12-12 经核实近期模型变更与价格口径提醒

以下条目核验日期为 **2026-12-12**，严格区分「厂商官方直售价」与「OpenRouter 聚合参考价」，具体以服务商当日账单为准：

- **`gemini-4-argon` 退役倒计时（2026-12-15）**：Google 官方将于 `2026-12-15` 退役 `gemini-4-argon` 并将存量请求自动路由至 `gemini-4-carbon`（Google 厂商直售标准价 `$4.00 / $20.00` 每百万 Token）。官方提示 Carbon 在复杂任务上可能消耗更多 thinking tokens，进而拉高实际输出成本与延迟，建议提前评估显式迁移至 `gemini-4-carbon` 或 `gemini-4-neon`（`$3.00 / $15.00`）。实时比价与迁移对照：[jvlangai.com/models/gemini-4-argon](https://jvlangai.com/models/gemini-4-argon?utm_source=github_cli&utm_campaign=g1030-20)
- **`gemini-3-8-flash` 首发价窗口（截至 2026-12-31）**：Google 厂商直售首发价为 `$0.75 / $3.75` 每百万 Token（`2027-01-01` 起翻倍至 `$1.50 / $7.50`）；同期 OpenRouter 聚合参考价为 `$0.825 / $4.125`，比价时请勿混用两套口径。详情核验：[jvlangai.com/models/gemini-3-8-flash](https://jvlangai.com/models/gemini-3-8-flash?utm_source=github_cli&utm_campaign=g1030-20)
- **`DeepSeek V4.1 Flash` 口径区分**：DeepSeek 厂商直售价分谷时 `$0.15 / $0.60` 与峰时 `$0.30 / $1.20`；OpenRouter 聚合参考价为 `$0.05 / $0.48`。详情核验：[jvlangai.com/models/deepseek-v4-1-flash](https://jvlangai.com/models/deepseek-v4-1-flash?utm_source=github_cli&utm_campaign=g1030-20)

---

## 4. Programmatic Read-Only API (`lib/client.mjs`)

```js
import { calculateEffectiveRelayRatio, checkPublicHealth } from './lib/client.mjs';

const ratio = calculateEffectiveRelayRatio({
  rechargeRateRmb: 1.0,
  groupMultiplier: 3.0,
  fxUsdRmb: 7.2,
  vatPercent: 0
});
console.log(ratio);

const health = await checkPublicHealth();
console.log(health);
```

---

## 5. 商业披露与联系

- 本仓库为 MIT 开源只读工具；`jvlangai.com` 页面中标有「广告 / 赞助 / 合作」的展位或云厂商直连入口可能包含商业合作或返佣，与自然存活状态监测相互独立。
- 站点收录纠错与数据核验：[jvlangai.com/submit](https://jvlangai.com/submit?utm_source=github_cli&utm_campaign=g1030-20) · 全站 RSS：[jvlangai.com/feed.xml](https://jvlangai.com/feed.xml)
- 商务合作与客服微信：`Fi1oveafs`（昵称 `2EU5`）
