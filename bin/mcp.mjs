#!/usr/bin/env node
import readline from 'node:readline';

const ALIVE_URL = 'https://jvlangai.com/assets/v2/data/alive.json';
const BASE_URL = 'https://jvlangai.com';
const VERSION = '2026.12.12';
const BOUNDARY_NOTE = 'Website reachability or public quote sync does not guarantee API call success, billing parity, or fund safety; a single outage does not confirm an exit scam.';
let cache = { at: 0, data: null };

async function getAliveData() {
  if (cache.data && Date.now() - cache.at < 300000) return cache.data;
  const res = await fetch(ALIVE_URL, { headers: { 'User-Agent': `jvlang-relay-mcp/${VERSION}` } });
  if (!res.ok) throw new Error('Failed to fetch alive snapshot: HTTP ' + res.status);
  const data = await res.json();
  cache = { at: Date.now(), data };
  return data;
}

const TOOLS = [
  {
    name: 'get_relay_summary',
    description: 'Return daily website reachability summary across monitored AI API relay providers (stable, recent issue, consecutive outage warning, and insufficient evidence counts).',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false }
  },
  {
    name: 'list_stable_relays',
    description: 'List currently reachable AI API relay providers filtered by model family (claude, gpt, gemini, deepseek).',
    inputSchema: {
      type: 'object',
      properties: {
        model: { type: 'string', enum: ['claude', 'gpt', 'gemini', 'deepseek'] },
        limit: { type: 'integer', minimum: 1, maximum: 20, default: 10 }
      }
    }
  },
  {
    name: 'check_relay_domain',
    description: 'Check whether a specific AI API relay domain or provider name is currently reachable, has recent issues, is under consecutive outage warning, or has insufficient probe evidence.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Domain or provider name substring, e.g. kfcv50.link or 1xm.ai' }
      },
      required: ['query']
    }
  }
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

async function handleRequest(req) {
  const { id, method, params } = req;
  if (method === 'initialize') {
    return send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'jvlang-relay-mcp', version: VERSION }
      }
    });
  }
  if (method === 'notifications/initialized') return;
  if (method === 'tools/list') {
    return send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
  }
  if (method === 'tools/call') {
    const name = params && params.name;
    const args = (params && params.arguments) || {};
    const data = await getAliveData();
    const stable = data.s || [];
    const recentIssue = data.r || [];
    const warning = data.w || [];
    const insufficient = data.u || [];
    const total = stable.length + recentIssue.length + warning.length + insufficient.length;

    let payload;
    if (name === 'get_relay_summary') {
      payload = {
        day: data.day,
        totalMonitored: total,
        stableOnline: stable.length,
        survivalRatePct: total ? Number(((stable.length / total) * 100).toFixed(1)) : 0,
        recentIssue: recentIssue.length,
        outageWarning: warning.length,
        insufficientEvidence: insufficient.length,
        boundaryNote: BOUNDARY_NOTE,
        sourceUrl: BASE_URL + '/alive?utm_source=mcp_server&utm_campaign=g1030-20'
      };
    } else if (name === 'list_stable_relays') {
      const model = (args.model || '').toLowerCase();
      const limit = Math.min(20, Math.max(1, Number(args.limit) || 10));
      const matched = model ? stable.filter(x => Array.isArray(x.mk) && x.mk.includes(model)) : stable;
      payload = {
        day: data.day,
        model: model || 'all',
        matchedCount: matched.length,
        items: matched.slice(0, limit).map(x => ({
          name: x.n,
          host: x.h,
          publicQuotes: x.q,
          observedDays: x.obs || 0,
          models: x.ml,
          detailUrl: BASE_URL + x.d + '?utm_source=mcp_server&utm_campaign=g1030-20',
          directUrl: x.o ? BASE_URL + x.o : BASE_URL + x.d
        })),
        boundaryNote: BOUNDARY_NOTE,
        fullBoardUrl: BASE_URL + '/alive?utm_source=mcp_server&utm_campaign=g1030-20'
      };
    } else if (name === 'check_relay_domain') {
      const q = String(args.query || '').trim().toLowerCase();
      const pick = (list, status) => list
        .filter(x => (x.h || '').toLowerCase().includes(q) || (x.n || '').toLowerCase().includes(q))
        .slice(0, 5)
        .map(x => ({
          status,
          name: x.n,
          host: x.h,
          publicQuotes: x.q || 0,
          observedDays: x.obs || 0,
          failedDays: x.fail || 0,
          detailUrl: BASE_URL + x.d + '?utm_source=mcp_server&utm_campaign=g1030-20'
        }));
      payload = {
        day: data.day,
        query: q,
        matches: [
          ...pick(stable, 'stable'),
          ...pick(recentIssue, 'recent_issue'),
          ...pick(warning, 'outage_warning'),
          ...pick(insufficient, 'insufficient_evidence')
        ],
        boundaryNote: BOUNDARY_NOTE,
        sourceUrl: BASE_URL + '/alive?utm_source=mcp_server&utm_campaign=g1030-20'
      };
    } else {
      return send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Unknown tool: ' + name } });
    }

    return send({
      jsonrpc: '2.0',
      id,
      result: {
        content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }]
      }
    });
  }
  if (id !== undefined) {
    send({ jsonrpc: '2.0', id, error: { code: -32601, message: 'Method not found: ' + method } });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', async line => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    await handleRequest(JSON.parse(trimmed));
  } catch (err) {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: err.message } });
  }
});
