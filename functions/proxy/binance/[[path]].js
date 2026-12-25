/* Atlas Risk Cockpit — Read-Only Public Binance Futures Market Data Edge Proxy
 * Compatible with Tencent Cloud EdgeOne Pages (./edge-functions/) and Cloudflare Pages (./functions/).
 *
 * Security invariants:
 * - Strictly GET / HEAD / OPTIONS only (all mutating methods return 405).
 * - Strict path allowlist limited to 6 public, unauthenticated Binance Futures market endpoints.
 * - Strict query parameter allowlist; all incoming auth/cookie headers are stripped before upstream fetch.
 * - Zero API keys, zero order placement, zero connection to any private trading host.
 */

const ALLOWLIST = {
  'fapi/v1/ticker/24hr': 20,
  'fapi/v1/ticker/price': 15,
  'fapi/v1/premiumIndex': 20,
  'fapi/v1/klines': 20,
  'futures/data/topLongShortPositionRatio': 60,
  'futures/data/topLongShortAccountRatio': 60,
};

const UPSTREAMS = [
  'https://fapi.binance.com',
  'https://fapi1.binance.com',
  'https://fapi2.binance.com',
];

const SYMBOL_RE = /^[A-Z0-9]{2,24}$/;
const INTERVAL_RE = /^(1m|3m|5m|15m|30m|1h|2h|4h|6h|8h|12h|1d|3d|1w)$/;
const PERIOD_RE = /^(5m|15m|30m|1h|2h|4h|6h|12h|1d)$/;

function baseHeaders(extra) {
  const h = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'X-Content-Type-Options': 'nosniff',
    'X-Atlas-Edge-Proxy': '1',
  });
  if (extra) {
    Object.keys(extra).forEach((k) => h.set(k, extra[k]));
  }
  return h;
}

function jsonResp(payload, status, extraHeaders) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: baseHeaders(extraHeaders),
  });
}

function extractSubpath(reqUrl) {
  const marker = '/proxy/binance/';
  const idx = reqUrl.pathname.indexOf(marker);
  if (idx < 0) return '';
  let raw = reqUrl.pathname.slice(idx + marker.length);
  try {
    raw = decodeURIComponent(raw);
  } catch (_) {
    return '';
  }
  if (raw.includes('..') || raw.includes('\\') || raw.includes('//')) return '';
  return raw.replace(/^\/+|\/+$/g, '');
}

function sanitizeQuery(searchParams) {
  const out = new URLSearchParams();
  const sym = (searchParams.get('symbol') || '').trim().toUpperCase();
  if (sym) {
    if (!SYMBOL_RE.test(sym)) return null;
    out.set('symbol', sym);
  }
  const interval = (searchParams.get('interval') || '').trim();
  if (interval) {
    if (!INTERVAL_RE.test(interval)) return null;
    out.set('interval', interval);
  }
  const period = (searchParams.get('period') || '').trim();
  if (period) {
    if (!PERIOD_RE.test(period)) return null;
    out.set('period', period);
  }
  const limitRaw = (searchParams.get('limit') || '').trim();
  if (limitRaw) {
    if (!/^\d{1,4}$/.test(limitRaw)) return null;
    const n = Math.min(500, Math.max(1, parseInt(limitRaw, 10)));
    out.set('limit', String(n));
  }
  return out;
}

export async function onRequest(context) {
  const request = context && context.request;
  if (!request) return jsonResp({ ok: false, error: 'INVALID_REQUEST' }, 400);

  const method = (request.method || 'GET').toUpperCase();
  if (method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: baseHeaders({ 'Cache-Control': 'public, max-age=3600' }),
    });
  }
  if (method !== 'GET' && method !== 'HEAD') {
    return jsonResp({ ok: false, error: 'METHOD_NOT_ALLOWED' }, 405, { 'Cache-Control': 'no-store' });
  }

  const reqUrl = new URL(request.url);
  const subpath = extractSubpath(reqUrl);
  const ttl = ALLOWLIST[subpath];
  if (!ttl) {
    return jsonResp({ ok: false, error: 'ENDPOINT_NOT_ALLOWLISTED' }, 403, { 'Cache-Control': 'no-store' });
  }

  const cleanParams = sanitizeQuery(reqUrl.searchParams);
  if (!cleanParams) {
    return jsonResp({ ok: false, error: 'INVALID_QUERY_PARAM' }, 400, { 'Cache-Control': 'no-store' });
  }

  const qs = cleanParams.toString();
  const suffix = '/' + subpath + (qs ? '?' + qs : '');
  const relayRaw = String((context && context.env && context.env.BINANCE_RELAY_BASE) || '').trim().replace(/\/+$/, '');
  const isRelayHop = request.headers.get('X-Atlas-Relay-Hop') === '1';
  const candidates = [];
  if (!isRelayHop && /^https:\/\/[a-z0-9.-]+(\/[a-z0-9/_-]*)?$/i.test(relayRaw)) {
    candidates.push(relayRaw);
  }
  for (let i = 0; i < UPSTREAMS.length; i += 1) {
    candidates.push(UPSTREAMS[i]);
  }

  let lastStatus = 502;
  let sawGeoBlock = false;

  for (let i = 0; i < candidates.length; i += 1) {
    const base = candidates[i];
    const target = base + suffix;
    const isRelay = base === relayRaw;
    try {
      const hdrs = {
        Accept: 'application/json',
        'User-Agent': 'AtlasRiskCockpit-PublicDemoProxy/1.5',
      };
      if (isRelay) hdrs['X-Atlas-Relay-Hop'] = '1';
      const upstream = await fetch(target, {
        method: 'GET',
        headers: hdrs,
      });

      if (upstream.status === 451) {
        sawGeoBlock = true;
        lastStatus = 451;
        if (!isRelay) break;
        continue;
      }

      if (upstream.ok) {
        const ct = (upstream.headers.get('content-type') || '').toLowerCase();
        if (ct && !ct.includes('json') && !ct.includes('text/plain')) {
          lastStatus = 502;
          continue;
        }
        const body = method === 'HEAD' ? null : await upstream.text();
        return new Response(body, {
          status: 200,
          headers: baseHeaders({
            'Cache-Control': `public, max-age=${ttl}, s-maxage=${ttl}, stale-while-revalidate=30`,
            'X-Atlas-Proxy-Upstream': isRelay ? 'relay' : base,
          }),
        });
      }

      if (upstream.status === 403 || upstream.status === 401 || upstream.status === 429 || upstream.status >= 500) {
        lastStatus = upstream.status || 502;
        continue;
      }

      if (upstream.status >= 400 && upstream.status < 500) {
        const errBody = method === 'HEAD' ? null : await upstream.text();
        return new Response(errBody, {
          status: upstream.status,
          headers: baseHeaders({ 'Cache-Control': 'no-store' }),
        });
      }

      lastStatus = upstream.status || 502;
    } catch (_) {
      lastStatus = 502;
    }
  }

  if (sawGeoBlock) {
    return jsonResp(
      { ok: false, error: 'UPSTREAM_GEO_BLOCKED', hint: 'Edge PoP restricted by Binance; client should fallback.' },
      451,
      { 'Cache-Control': 'no-store', 'X-Atlas-Proxy-Status': 'geo-blocked' }
    );
  }
  return jsonResp({ ok: false, error: 'UPSTREAM_UNAVAILABLE', upstream_status: lastStatus }, 502, {
    'Cache-Control': 'no-store',
  });
}
