#!/usr/bin/env node
const ALIVE_URL = 'https://jvlangai.com/assets/v2/data/alive.json';
const BASE_URL = 'https://jvlangai.com';
const VERSION = '2026.12.12';
const BOUNDARY_NOTE = 'Website reachability or public quote sync does not guarantee API call success, billing parity, or fund safety; a single outage does not confirm an exit scam.';

async function fetchAlive() {
  const res = await fetch(ALIVE_URL, { headers: { 'User-Agent': `jvlang-relay-cli/${VERSION}` } });
  if (!res.ok) throw new Error('HTTP ' + res.status + ' fetching ' + ALIVE_URL);
  return res.json();
}

function printHelp() {
  console.log(`jvlang-relay-cli v${VERSION} - Daily AI API Relay Uptime & Outage Checker
Data source: https://jvlangai.com/alive

Usage:
  jvlang-relay-cli summary
  jvlang-relay-cli list [--model claude|gpt|gemini|deepseek] [--limit 10]
  jvlang-relay-cli check <domain-or-name>
  jvlang-relay-cli mcp
`);
}

async function main() {
  const args = process.argv.slice(2);
  const cmd = args[0] || 'summary';
  if (cmd === '-h' || cmd === '--help' || cmd === 'help') {
    printHelp();
    return;
  }
  if (cmd === 'mcp') {
    await import('./mcp.mjs');
    return;
  }
  const data = await fetchAlive();
  const stable = data.s || [];
  const recentIssue = data.r || [];
  const warning = data.w || [];
  const insufficient = data.u || [];
  const total = stable.length + recentIssue.length + warning.length + insufficient.length;

  if (cmd === 'summary') {
    const rate = total ? ((stable.length / total) * 100).toFixed(1) : '0.0';
    console.log(JSON.stringify({
      day: data.day,
      totalMonitored: total,
      stableOnline: stable.length,
      survivalRatePct: Number(rate),
      recentIssue: recentIssue.length,
      consecutiveOutageWarning: warning.length,
      insufficientEvidence: insufficient.length,
      boundaryNote: BOUNDARY_NOTE,
      verifyLiveUrl: BASE_URL + '/alive?utm_source=cli_summary&utm_campaign=g1030-20'
    }, null, 2));
    return;
  }

  if (cmd === 'list') {
    let model = '';
    let limit = 10;
    for (let i = 1; i < args.length; i++) {
      if (args[i] === '--model' && args[i + 1]) model = args[++i].toLowerCase();
      if (args[i] === '--limit' && args[i + 1]) limit = Math.min(30, Math.max(1, Number(args[++i]) || 10));
    }
    const filtered = model
      ? stable.filter(x => Array.isArray(x.mk) && x.mk.includes(model))
      : stable;
    const rows = filtered.slice(0, limit).map(x => ({
      name: x.n,
      host: x.h,
      publicQuotes: x.q,
      observedDays: x.obs || 0,
      models: x.ml,
      checkedAt: x.t,
      detailUrl: BASE_URL + x.d + '?utm_source=cli_list&utm_campaign=g1030-20',
      directUrl: x.o ? BASE_URL + x.o : BASE_URL + x.d
    }));
    console.log(JSON.stringify({
      day: data.day,
      modelFilter: model || 'all',
      matchedStableCount: filtered.length,
      showing: rows.length,
      items: rows,
      boundaryNote: BOUNDARY_NOTE,
      fullBoardUrl: BASE_URL + '/alive?utm_source=cli_list&utm_campaign=g1030-20'
    }, null, 2));
    return;
  }

  if (cmd === 'check') {
    const q = (args[1] || '').trim().toLowerCase();
    if (!q) {
      console.error('Error: please provide a domain or provider name, e.g. jvlang-relay-cli check kfcv50.link');
      process.exit(1);
    }
    const match = (list, status) => list
      .filter(x => (x.h || '').toLowerCase().includes(q) || (x.n || '').toLowerCase().includes(q))
      .slice(0, 5)
      .map(x => ({
        status,
        name: x.n,
        host: x.h,
        publicQuotes: x.q || 0,
        observedDays: x.obs || 0,
        failedDays: x.fail || 0,
        detailUrl: BASE_URL + x.d + '?utm_source=cli_check&utm_campaign=g1030-20',
        directUrl: status === 'stable' && x.o ? BASE_URL + x.o : undefined
      }));
    const results = [
      ...match(stable, 'stable'),
      ...match(recentIssue, 'recent_issue'),
      ...match(warning, 'outage_warning'),
      ...match(insufficient, 'insufficient_evidence')
    ];
    console.log(JSON.stringify({
      day: data.day,
      query: q,
      matches: results,
      boundaryNote: BOUNDARY_NOTE,
      verifyLiveUrl: BASE_URL + '/alive?utm_source=cli_check&utm_campaign=g1030-20'
    }, null, 2));
    return;
  }

  printHelp();
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
