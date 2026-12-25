/* Atlas Risk Cockpit — Read-Only Public Financial & Crypto RSS Edge Proxy
 * Compatible with Tencent Cloud EdgeOne Pages (./edge-functions/) and Cloudflare Pages (./functions/).
 *
 * Security invariants:
 * - Strictly GET / HEAD / OPTIONS only.
 * - Fixed 3-feed enum allowlist only (zero arbitrary URL parameter, zero SSRF surface).
 * - Linear indexOf XML extraction (zero backtracking regexes).
 */

const FEEDS = {
  yahoo: {
    source: 'yahoo_finance_live',
    url: 'https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,NVDA,AAPL,TSLA,AMZN,META,GOOGL,AMD,MU,QQQ,SPY&region=US&lang=en-US',
  },
  cnbc: {
    source: 'cnbc_markets_live',
    url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=15839135',
  },
  cointelegraph: {
    source: 'cointelegraph_live',
    url: 'https://cointelegraph.com/rss',
  },
};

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

function decodeXmlText(raw) {
  let s = String(raw || '').trim();
  if (s.startsWith('<![CDATA[') && s.endsWith(']]>')) {
    s = s.slice(9, -3).trim();
  }
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&#(\d{2,5});/g, (_, code) => {
      const n = parseInt(code, 10);
      return n >= 32 && n <= 126 ? String.fromCharCode(n) : ' ';
    })
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTag(block, tagName) {
  const lower = block.toLowerCase();
  const openToken = '<' + tagName.toLowerCase();
  const start = lower.indexOf(openToken);
  if (start < 0) return '';
  const gt = block.indexOf('>', start + openToken.length);
  if (gt < 0) return '';
  const closeToken = '</' + tagName.toLowerCase() + '>';
  const end = lower.indexOf(closeToken, gt + 1);
  if (end < 0) return '';
  return decodeXmlText(block.slice(gt + 1, end));
}

function parseRssItems(xmlText, limit) {
  const src = String(xmlText || '');
  const parts = src.split('<item');
  const items = [];
  for (let i = 1; i < parts.length && items.length < limit; i += 1) {
    const chunk = parts[i];
    const closeIdx = chunk.toLowerCase().indexOf('</item>');
    const block = closeIdx >= 0 ? chunk.slice(0, closeIdx) : chunk;
    const title = extractTag(block, 'title');
    if (!title) continue;
    const pubDate = extractTag(block, 'pubDate');
    const link = extractTag(block, 'link');
    items.push({ title, pubDate, link });
  }
  return items;
}

export async function onRequest(context) {
  const request = context && context.request;
  if (!request) return jsonResp({ status: 'error', error: 'INVALID_REQUEST' }, 400);

  const method = (request.method || 'GET').toUpperCase();
  if (method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: baseHeaders({ 'Cache-Control': 'public, max-age=3600' }),
    });
  }
  if (method !== 'GET' && method !== 'HEAD') {
    return jsonResp({ status: 'error', error: 'METHOD_NOT_ALLOWED' }, 405, { 'Cache-Control': 'no-store' });
  }

  const reqUrl = new URL(request.url);
  const feedKey = (reqUrl.searchParams.get('feed') || '').trim().toLowerCase();
  const spec = FEEDS[feedKey];
  if (!spec) {
    return jsonResp({ status: 'error', error: 'INVALID_FEED_KEY' }, 400, { 'Cache-Control': 'no-store' });
  }

  try {
    const upstream = await fetch(spec.url, {
      method: 'GET',
      headers: {
        Accept: 'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.1',
        'User-Agent': 'AtlasRiskCockpit-PublicNewsProxy/1.5',
      },
    });
    if (!upstream.ok) {
      return jsonResp({ status: 'error', error: 'UPSTREAM_ERROR', upstream_status: upstream.status }, 502, {
        'Cache-Control': 'no-store',
      });
    }
    const xml = method === 'HEAD' ? '' : await upstream.text();
    const items = method === 'HEAD' ? [] : parseRssItems(xml, 12);
    return jsonResp(
      { status: 'ok', source: spec.source, items },
      200,
      { 'Cache-Control': 'public, max-age=180, s-maxage=180, stale-while-revalidate=60' }
    );
  } catch (_) {
    return jsonResp({ status: 'error', error: 'UPSTREAM_UNREACHABLE' }, 502, { 'Cache-Control': 'no-store' });
  }
}
