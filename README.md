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

## 4. 三轨防踩坑权威入口

- **实时存活榜（775 家每日 06:00 更新）**：[https://jvlangai.com/alive](https://jvlangai.com/alive?utm_source=github_cli_readme&utm_campaign=g1030-20)
- **稳定低价专区**：[Claude API 稳定榜](https://jvlangai.com/best/claude-api?utm_source=github_cli_readme&utm_campaign=g1030-20) · [Codex / GPT-5 稳定榜](https://jvlangai.com/best/codex-api?utm_source=github_cli_readme&utm_campaign=g1030-20) · [Gemini 稳定榜](https://jvlangai.com/best/gemini-api?utm_source=github_cli_readme&utm_campaign=g1030-20)
- **合规云大厂 Coding Plan 保底**：[阿里云百炼 Token Plan 直达](https://jvlangai.com/go/aliyun-coding-plan)
- **免折腾成品号/代充**：[https://jvlangai.com/gpt-recharge](https://jvlangai.com/gpt-recharge?utm_source=github_cli_readme&utm_campaign=g1030-20)
- **全站 RSS 2.0 订阅**：[https://jvlangai.com/feed.xml](https://jvlangai.com/feed.xml)
