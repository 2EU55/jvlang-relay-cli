/**
 * @module @jvlang/relay-cli/api
 * Zero-dependency, read-only public uptime & scam-outage audit helpers for 775+ AI API relays.
 * Never uploads local API keys or user prompts. Data source: https://jvlangai.com/alive
 */

const DEFAULT_BASE_URL = 'https://jvlangai.com';

/**
 * Fetch the public RSS/XML outage feed or live health metadata from jvlangai.com.
 * @param {{ baseUrl?: string, timeoutMs?: number }} [options]
 * @returns {Promise<{ ok: boolean, status: number, source: string, checkedAt: string }>}
 */
export async function checkPublicHealth(options = {}) {
  const baseUrl = (options.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, '');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs || 8000);
  try {
    const res = await fetch(`${baseUrl}/api/health`, {
      signal: controller.signal,
      headers: { 'user-agent': 'jvlang-relay-cli/2026.12.11 (+https://github.com/2EU55/jvlang-relay-cli)' }
    });
    return { ok: res.ok, status: res.status, source: `${baseUrl}/api/health`, checkedAt: new Date().toISOString() };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Compute true effective relay pricing ratio relative to official USD pricing.
 * @param {{ rechargeRateRmb: number, groupMultiplier?: number, fxUsdRmb?: number, vatPercent?: number }} params
 * @returns {{ effectiveMultiplier: number, effectiveMultiplierWithTax: number, isOverpriced: boolean }}
 */
export function calculateEffectiveRelayRatio(params) {
  const rechargeRateRmb = Number(params.rechargeRateRmb);
  const groupMultiplier = Number(params.groupMultiplier ?? 1);
  const fxUsdRmb = Number(params.fxUsdRmb ?? 7.2);
  const vatPercent = Number(params.vatPercent ?? 0);
  if (!Number.isFinite(rechargeRateRmb) || rechargeRateRmb <= 0) {
    throw new RangeError('rechargeRateRmb must be a positive number');
  }
  const effectiveMultiplier = Number(((rechargeRateRmb * groupMultiplier) / fxUsdRmb).toFixed(4));
  const effectiveMultiplierWithTax = Number((effectiveMultiplier * (1 + vatPercent / 100)).toFixed(4));
  return {
    effectiveMultiplier,
    effectiveMultiplierWithTax,
    isOverpriced: effectiveMultiplier >= 0.95
  };
}
