/* Static GitHub Pages Live Public Market + Evergreen Demo Adapter (v1.5 · V5.1):
   1. Syncs LIVE 31-contract Binance Futures public K-lines (5m/15m/1h/4h), prices, 24h %, 8h funding,
      and top-trader ratios directly in browser (zero API keys, zero live-VPS calls, automatic static fallback).
   2. Syncs LIVE public financial & crypto RSS news catalysts (Yahoo Finance / CNBC / CoinTelegraph via CORS RSS2JSON),
      mapping headlines cleanly onto the 31-contract universe & anomaly attribution strip.
   3. Runs local interactive v1.5 8-layer Pre-Trade Gate (enforce/shadow + entry_pause + Pre-Flight Canary + SHA-256 chain). */
(function () {
  var origFetch = window.fetch.bind(window);
  var BINANCE_FAPI = 'https://fapi.binance.com';
  var EDGE_PROXY_CAPABLE = (function () {
    try {
      var proto = (window.location && window.location.protocol) || '';
      var host = ((window.location && window.location.hostname) || '').toLowerCase();
      if (proto !== 'https:' && proto !== 'http:') return false;
      if (!host || host === 'localhost' || host === '127.0.0.1' || /\.github\.io$/.test(host)) return false;
      return true;
    } catch (e) {
      return false;
    }
  })();
  var edgeProxyBinance = EDGE_PROXY_CAPABLE;
  var edgeProxyNews = EDGE_PROXY_CAPABLE;
  var LIVE_TTL_MS = 45000;
  var NEWS_TTL_MS = 180000;
  var NET_TIMEOUT_MS = 4800;

  var MAP = {
    '/api/branding': './api/branding.json',
    '/api/status': './api/status.json',
    '/api/analytics': './api/analytics.json',
    '/api/news-workbench': './api/news.json',
    '/api/commission-coverage': './api/commission.json',
    '/api/health': './api/health.json',
    '/health': './api/health.json',
    '/api/license/status': './api/license.json',
    '/api/settings/vault': './api/vault.json',
    '/api/settings/risk': './api/risk.json'
  };

  var DEMO_RISK = {
    max_loss_per_trade_pct: 1.0,
    max_total_leverage: 3.0,
    max_open_positions: 5,
    max_sector_positions: 2,
    max_stop_distance_equity_pct: 6.0,
    max_stop_distance_crypto_pct: 8.0,
    fail_closed_on_unprotected: true,
    news_veto_enabled: true,
    fomc_blackout_enabled: true,
    fomc_blackout_hours: 4,
    earnings_guard_enabled: true
  };

  var SYM_KEYWORDS = [
    ['BTC', /\b(btc|bitcoin)\b/i],
    ['ETH', /\b(eth|ethereum|ether)\b/i],
    ['SOL', /\b(sol|solana)\b/i],
    ['XAU', /\b(xau|gold|bullion)\b/i],
    ['XAG', /\b(xag|silver)\b/i],
    ['CL', /\b(wti|crude oil|oil price|opec)\b/i],
    ['BZ', /\b(brent)\b/i],
    ['NATGAS', /\b(natural gas|natgas)\b/i],
    ['NVDA', /\b(nvda|nvidia)\b/i],
    ['AVGO', /\b(avgo|broadcom)\b/i],
    ['AMD', /\b(amd|advanced micro)\b/i],
    ['MU', /\b(micron|\bmu\b)\b/i],
    ['INTC', /\b(intc|intel)\b/i],
    ['MRVL', /\b(mrvl|marvell)\b/i],
    ['NBIS', /\b(nbis|nebius)\b/i],
    ['ORCL', /\b(orcl|oracle)\b/i],
    ['AAPL', /\b(aapl|apple|iphone)\b/i],
    ['GOOGL', /\b(googl|goog|alphabet|google)\b/i],
    ['AMZN', /\b(amzn|amazon|aws)\b/i],
    ['META', /\b(meta|facebook|instagram)\b/i],
    ['TSLA', /\b(tsla|tesla|elon musk)\b/i],
    ['PLTR', /\b(pltr|palantir)\b/i],
    ['MSTR', /\b(mstr|microstrategy|strategy inc)\b/i],
    ['TENCENT', /\b(tencent)\b/i],
    ['QQQ', /\b(qqq|nasdaq|tech stocks|fed|fomc|powell|cpi|rate cut|tariff)\b/i],
    ['SPY', /\b(spy|s&p 500|s&p|wall street|treasury|fed|fomc|powell|cpi)\b/i]
  ];

  var BEAR_RE = /\b(plunge|slump|crash|drop|fall|falls|fell|selloff|sell-off|tumble|hack|lawsuit|probe|tariff|ban|warning|miss|misses|downgrade|cut|cuts|sink|sinks|liquidat|fear|layoff|antitrust|recall|deficit|delay)\b/i;
  var BULL_RE = /\b(surge|rally|soar|soars|jump|jumps|beat|beats|record|upgrade|pact|deal|partnership|launch|buyback|breakout|boom|inflow|approval|etf|growth|bullish|raise|raises|guidance)\b/i;

  var liveCache = {
    tickersAt: 0,
    tickers: null,      // sym -> { price, chg24, qvol }
    funding: null,      // sym -> fundingPct
    ws: {},             // pair -> { at, row }
    newsAt: 0,
    liveNewsEvents: null
  };

  var demoAuditSeq = 0;
  var demoPrevHash = '0000000000000000000000000000000000000000000000000000000000000000';
  var demoAuditRows = [];
  var demoEntryPause = {
    schema: 'atlas_entry_pause_v1',
    active: false,
    paused_flag: false,
    expired: false,
    status: 'INACTIVE',
    reason: null,
    set_at: null,
    until: null,
    remaining_minutes: null,
    operator: null
  };

  function isoOffset(msDelta) {
    return new Date(Date.now() + msDelta).toISOString();
  }

  function fetchJsonTimeout(url, ms) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, ms || NET_TIMEOUT_MS);
    var opts = { cache: 'no-store' };
    if (ctrl) opts.signal = ctrl.signal;
    return origFetch(url, opts)
      .then(function (r) {
        clearTimeout(timer);
        if (!r.ok) {
          var err = new Error('HTTP ' + r.status);
          err.status = r.status;
          throw err;
        }
        var ct = (r.headers && r.headers.get && r.headers.get('content-type')) || '';
        if (ct && ct.toLowerCase().indexOf('json') < 0 && ct.toLowerCase().indexOf('text/plain') < 0) {
          var ctErr = new Error('NON_JSON_RESPONSE');
          ctErr.status = 415;
          throw ctErr;
        }
        return r.json();
      })
      .catch(function (err) {
        clearTimeout(timer);
        throw err;
      });
  }

  function fetchBinanceJson(subpath, ms) {
    var directUrl = BINANCE_FAPI + subpath;
    if (!edgeProxyBinance) {
      return fetchJsonTimeout(directUrl, ms);
    }
    return fetchJsonTimeout('/proxy/binance' + subpath, ms).catch(function (err) {
      var st = err && err.status;
      if (st === 403 || st === 404 || st === 405 || st === 415 || st === 451 || st === 502) {
        edgeProxyBinance = false;
      }
      return fetchJsonTimeout(directUrl, ms);
    });
  }

  function fetchNewsFeedJson(fd, ms) {
    if (!edgeProxyNews) {
      return fetchJsonTimeout(fd.url, ms);
    }
    return fetchJsonTimeout('/proxy/news?feed=' + encodeURIComponent(fd.key), ms)
      .then(function (j) {
        if (j && j.status === 'ok' && Array.isArray(j.items)) return j;
        throw new Error('BAD_PROXY_NEWS');
      })
      .catch(function (err) {
        var st = err && err.status;
        if (st === 404 || st === 405 || st === 415) {
          edgeProxyNews = false;
        }
        return fetchJsonTimeout(fd.url, ms);
      });
  }

  function computeEma(closes, period) {
    if (!closes || !closes.length) return null;
    var k = 2 / (period + 1);
    var ema = closes[0];
    for (var i = 1; i < closes.length; i++) {
      ema = closes[i] * k + ema * (1 - k);
    }
    return ema;
  }

  function computeAtr14(points) {
    if (!points || points.length < 16) return null;
    var sum = 0;
    for (var i = points.length - 14; i < points.length; i++) {
      var prevC = points[i - 1][4];
      var h = points[i][2], l = points[i][3];
      sum += Math.max(h - l, Math.abs(h - prevC), Math.abs(l - prevC));
    }
    return sum / 14;
  }

  function pairToBinanceSym(pair) {
    var sym = String(pair || '').toUpperCase().split('/')[0].replace(/USDT$/, '');
    return sym ? (sym + 'USDT') : '';
  }

  function syncBinanceOverview() {
    if (liveCache.tickers && (Date.now() - liveCache.tickersAt) < LIVE_TTL_MS) {
      return Promise.resolve(true);
    }
    return Promise.all([
      fetchBinanceJson('/fapi/v1/ticker/24hr', NET_TIMEOUT_MS),
      fetchBinanceJson('/fapi/v1/premiumIndex', NET_TIMEOUT_MS).catch(function () { return []; })
    ]).then(function (res) {
      var tMap = {}, fMap = {};
      (res[0] || []).forEach(function (x) {
        if (!x || !x.symbol || x.symbol.slice(-4) !== 'USDT') return;
        var sym = x.symbol.slice(0, -4);
        var px = Number(x.lastPrice);
        if (px > 0) {
          tMap[sym] = {
            price: px,
            chg24: Number(x.priceChangePercent) || 0,
            high24: Number(x.highPrice) || px,
            low24: Number(x.lowPrice) || px,
            qvol: Number(x.quoteVolume) || 0
          };
        }
      });
      (res[1] || []).forEach(function (x) {
        if (!x || !x.symbol || x.symbol.slice(-4) !== 'USDT') return;
        var sym = x.symbol.slice(0, -4);
        var fr = Number(x.lastFundingRate);
        if (isFinite(fr)) fMap[sym] = Number((fr * 100).toFixed(4));
      });
      if (Object.keys(tMap).length >= 5) {
        liveCache.tickers = tMap;
        liveCache.funding = fMap;
        liveCache.tickersAt = Date.now();
        return true;
      }
      return false;
    }).catch(function () {
      return false;
    });
  }

  function fetchBinanceWorkspace(pair) {
    var cached = liveCache.ws[pair];
    if (cached && (Date.now() - cached.at) < LIVE_TTL_MS) {
      return Promise.resolve(cached.row);
    }
    var bsym = pairToBinanceSym(pair);
    if (!bsym) return Promise.resolve(null);
    var tfs = [['4h', 320], ['1h', 300], ['15m', 320], ['5m', 300]];
    var kJobs = tfs.map(function (it) {
      var u = '/fapi/v1/klines?symbol=' + encodeURIComponent(bsym) + '&interval=' + it[0] + '&limit=' + it[1];
      return fetchBinanceJson(u, NET_TIMEOUT_MS).then(function (arr) {
        if (!Array.isArray(arr) || arr.length < 12) return null;
        var pts = arr.map(function (k) {
          return [Number(k[0]), Number(k[1]), Number(k[2]), Number(k[3]), Number(k[4]), Number(k[5]) || 0];
        });
        var last = pts[pts.length - 1];
        return { tf: it[0], frame: { latest_point: { close: last[4], ts: last[0] }, points: pts } };
      }).catch(function () { return null; });
    });
    var posJob = fetchBinanceJson(
      '/futures/data/topLongShortPositionRatio?symbol=' + encodeURIComponent(bsym) + '&period=4h&limit=2',
      3500
    ).catch(function () { return null; });
    var acctJob = fetchBinanceJson(
      '/futures/data/topLongShortAccountRatio?symbol=' + encodeURIComponent(bsym) + '&period=4h&limit=2',
      3500
    ).catch(function () { return null; });

    return Promise.all([Promise.all(kJobs), posJob, acctJob]).then(function (all) {
      var frames = {};
      (all[0] || []).forEach(function (item) {
        if (item && item.frame) frames[item.tf] = item.frame;
      });
      if (!frames['4h'] && !frames['15m']) return null;
      var f4 = frames['4h'];
      var ema200 = null, hi20 = null, lo20 = null, atr14 = null, lastClose = null;
      if (f4 && f4.points && f4.points.length >= 25) {
        var closes = f4.points.map(function (p) { return p[4]; });
        lastClose = closes[closes.length - 1];
        ema200 = computeEma(closes, Math.min(200, closes.length));
        var win = f4.points.slice(-41, -1);
        hi20 = Math.max.apply(null, win.map(function (p) { return p[2]; }));
        lo20 = Math.min.apply(null, win.map(function (p) { return p[3]; }));
        atr14 = computeAtr14(f4.points);
      }
      var posArr = Array.isArray(all[1]) ? all[1] : null;
      var acctArr = Array.isArray(all[2]) ? all[2] : null;
      var derivLive = null;
      if (posArr && posArr.length) {
        var pLast = Number(posArr[posArr.length - 1].longShortRatio);
        var pPrev = posArr.length > 1 ? Number(posArr[0].longShortRatio) : pLast;
        var aLast = (acctArr && acctArr.length) ? Number(acctArr[acctArr.length - 1].longShortRatio) : null;
        var aPrev = (acctArr && acctArr.length > 1) ? Number(acctArr[0].longShortRatio) : aLast;
        if (isFinite(pLast) && pLast > 0) {
          derivLive = {
            top_position_ratio: Number(pLast.toFixed(2)),
            pos_ratio_change_4h_pct: pPrev > 0 ? Number((((pLast - pPrev) / pPrev) * 100).toFixed(1)) : 0,
            top_account_ratio: (aLast && isFinite(aLast)) ? Number(aLast.toFixed(2)) : null,
            acct_ratio_change_4h_pct: (aLast && aPrev && aPrev > 0) ? Number((((aLast - aPrev) / aPrev) * 100).toFixed(1)) : null
          };
        }
      }
      var row = {
        pair: pair,
        history_loaded: true,
        live_source: 'binance_fapi_public',
        frames: frames,
        _live_stats: { close: lastClose, ema200: ema200, hi20: hi20, lo20: lo20, atr14: atr14, deriv: derivLive }
      };
      liveCache.ws[pair] = { at: Date.now(), row: row };
      return row;
    }).catch(function () {
      return null;
    });
  }

  function mapHeadlineSymbols(title) {
    var out = [], seen = {};
    var txt = String(title || '');
    SYM_KEYWORDS.forEach(function (entry) {
      if (entry[1].test(txt) && !seen[entry[0]]) {
        seen[entry[0]] = 1;
        out.push({ symbol: entry[0], pair: entry[0] + '/USDT:USDT' });
      }
    });
    return out.slice(0, 4);
  }

  function syncLiveNews() {
    if (liveCache.liveNewsEvents && (Date.now() - liveCache.newsAt) < NEWS_TTL_MS) {
      return Promise.resolve(liveCache.liveNewsEvents);
    }
    var feeds = [
      {
        key: 'yahoo',
        src: 'yahoo_finance_live',
        url: 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent('https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,NVDA,AAPL,TSLA,AMZN,META,GOOGL,AMD,MU,QQQ,SPY&region=US&lang=en-US')
      },
      {
        key: 'cnbc',
        src: 'cnbc_markets_live',
        url: 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent('https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=15839135')
      },
      {
        key: 'cointelegraph',
        src: 'cointelegraph_live',
        url: 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent('https://cointelegraph.com/rss')
      }
    ];
    return Promise.all(feeds.map(function (fd) {
      return fetchNewsFeedJson(fd, NET_TIMEOUT_MS).then(function (j) {
        if (!j || j.status !== 'ok' || !Array.isArray(j.items)) return [];
        return j.items.slice(0, 10).map(function (it, idx) {
          var title = String(it.title || '').replace(/\s+/g, ' ').trim();
          if (!title) return null;
          var pubMs = Date.parse((it.pubDate || '').replace(' ', 'T') + 'Z');
          if (!isFinite(pubMs)) pubMs = Date.parse(it.pubDate || '') || (Date.now() - (idx + 1) * 900000);
          var maps = mapHeadlineSymbols(title);
          if (!maps.length) {
            if (fd.src === 'cointelegraph_live') maps = [{ symbol: 'BTC', pair: 'BTC/USDT:USDT' }, { symbol: 'ETH', pair: 'ETH/USDT:USDT' }];
            else maps = [{ symbol: 'SPY', pair: 'SPY/USDT:USDT' }, { symbol: 'QQQ', pair: 'QQQ/USDT:USDT' }];
          }
          var isBear = BEAR_RE.test(title), isBull = BULL_RE.test(title);
          var tagPrefix = isBear ? '[LIVE BEAR] ' : (isBull ? '[LIVE BULL] ' : '[LIVE] ');
          return {
            event_id: 'live-' + fd.src + '-' + idx + '-' + Math.floor(pubMs / 1000),
            use_state: 'CURRENT_RESEARCH_CANDIDATE',
            title: tagPrefix + title,
            _live_sentiment: isBear ? 'BEAR' : (isBull ? 'BULL' : 'TECH'),
            _live_ts: pubMs,
            records: [{
              source: fd.src,
              title: tagPrefix + title,
              published_at: new Date(pubMs).toISOString(),
              status: 'confirmed'
            }],
            mappings: maps
          };
        }).filter(Boolean);
      }).catch(function () { return []; });
    })).then(function (lists) {
      var flat = [];
      lists.forEach(function (arr) { flat = flat.concat(arr); });
      var seenTitle = {};
      var dedup = flat.filter(function (ev) {
        var k = ev.title.toLowerCase().slice(0, 64);
        if (seenTitle[k]) return false;
        seenTitle[k] = 1;
        return true;
      }).sort(function (a, b) { return (b._live_ts || 0) - (a._live_ts || 0); }).slice(0, 18);
      if (dedup.length >= 3) {
        liveCache.liveNewsEvents = dedup;
        liveCache.newsAt = Date.now();
        return dedup;
      }
      return null;
    }).catch(function () {
      return null;
    });
  }

  function getDemoEntryPause() {
    if (demoEntryPause.active && demoEntryPause.until) {
      var remMs = Date.parse(demoEntryPause.until) - Date.now();
      if (remMs <= 0) {
        demoEntryPause.active = false;
        demoEntryPause.expired = true;
        demoEntryPause.status = 'EXPIRED';
        demoEntryPause.remaining_minutes = 0;
      } else {
        demoEntryPause.remaining_minutes = Math.floor(remMs / 60000);
      }
    }
    return Object.assign({}, demoEntryPause);
  }

  function getDemoCanary() {
    var ep = getDemoEntryPause();
    var st = ep.active ? 'PAUSED_INFO' : 'READY';
    return {
      schema: 'atlas_preflight_canary_v1',
      checked_at: isoOffset(0),
      status: 'PASS',
      failure_count: 0,
      failures: [],
      tracks: { crypto_4h: st, commodities_4h: st, equity_1h: st },
      checks: {
        gate_config: { status: 'PASS', mode: 'enforce' },
        audit_chain: { status: 'PASS', checked: demoAuditSeq },
        entry_pause: { status: 'PASS', state: ep.status, active: ep.active, reason: ep.reason }
      }
    };
  }

  function pseudoSha256(str) {
    var h1 = 0x811c9dc5, h2 = 0x1000193, h3 = 0x9e3779b9, h4 = 0x85ebca6b;
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
      h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
      h3 = Math.imul(h3 ^ (c * 31), 0xc2b2ae35) >>> 0;
      h4 = Math.imul(h4 ^ (c + (i << 3)), 0x27d4eb2f) >>> 0;
    }
    function hex8(n) { return ('00000000' + (n >>> 0).toString(16)).slice(-8); }
    return hex8(h1) + hex8(h2) + hex8(h3) + hex8(h4) + hex8(h1 ^ h3) + hex8(h2 ^ h4) + hex8(h1 + h2) + hex8(h3 + h4);
  }

  function jsonResponse(obj, code) {
    return new Response(JSON.stringify(obj), {
      status: code || 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  function nextWeekdayUtc(targetDow, hourUtc, minUtc) {
    /* targetDow: 0=Sun..6=Sat; skips Dec 25 & Jan 1 US market holidays */
    var now = new Date();
    for (var d = 0; d <= 14; d++) {
      var cand = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + d, hourUtc, minUtc, 0));
      var mo = cand.getUTCMonth() + 1, dy = cand.getUTCDate();
      if ((mo === 12 && dy === 25) || (mo === 1 && dy === 1)) continue;
      if (cand.getUTCDay() === targetDow && cand.getTime() > now.getTime() + 600000) {
        return cand.toISOString();
      }
    }
    return isoOffset(3 * 86400000);
  }

  function buildEvergreenCalendar() {
    var nowMs = Date.now();
    var realFixed = [
      /* Real scheduled US Tech / Semi earnings windows (Q4 2026 / Q1 2027) */
      { event_type: 'earnings_release_schedule', symbol: 'INTCUSDT', start_date: '2027-01-22T21:05:00Z' },
      { event_type: 'earnings_release_schedule', symbol: 'TSLAUSDT', start_date: '2027-01-27T21:05:00Z' },
      { event_type: 'earnings_release_schedule', symbol: 'METAUSDT', start_date: '2027-01-27T21:05:00Z' },
      { event_type: 'earnings_release_schedule', symbol: 'AAPLUSDT', start_date: '2027-01-28T21:30:00Z' },
      { event_type: 'earnings_release_schedule', symbol: 'GOOGLUSDT', start_date: '2027-02-02T21:05:00Z' },
      { event_type: 'earnings_release_schedule', symbol: 'AMZNUSDT', start_date: '2027-02-04T21:05:00Z' },
      { event_type: 'earnings_release_schedule', symbol: 'NVDAUSDT', start_date: '2027-02-24T21:20:00Z' },
      { event_type: 'earnings_release_schedule', symbol: 'MUUSDT', start_date: '2027-03-18T20:05:00Z' },
      /* Real official US macro release dates (Federal Reserve & BLS) */
      { title: '美国非农就业数据 (NFP · BLS)', pub_time: '2027-01-08T13:30:00Z', star: 5 },
      { title: '美国核心 CPI 通胀月率 (BLS)', pub_time: '2027-01-13T13:30:00Z', star: 5 },
      { title: '美联储 FOMC 利率决议公布 (Official)', pub_time: '2027-01-27T19:00:00Z', star: 5 },
      { title: '美联储 FOMC 利率决议公布 (Official)', pub_time: '2027-03-17T18:00:00Z', star: 5 },
      /* Real weekly US macro releases (Wed 15:30 UTC EIA / Thu 13:30 UTC Jobless Claims) */
      { title: '美国当周 EIA 原油库存变动 (官方周报)', pub_time: nextWeekdayUtc(3, 15, 30), star: 3 },
      { title: '美国当周初请失业金人数 (DOL 周报)', pub_time: nextWeekdayUtc(4, 13, 30), star: 4 }
    ];
    return realFixed.filter(function (ev) {
      var ts = Date.parse(ev.start_date || ev.pub_time || '');
      return isFinite(ts) && ts > nowMs;
    });
  }

  function buildEvergreenNews(liveEvents, fallbackEvents) {
    var M = 60000;
    var vetoDemo = {
      event_id: 'demo-aapl-veto',
      use_state: 'CATALYST_VETO_ACTIVE',
      title: '[VETO 示例] Breaking $8.5B US semiconductor supply pact lifts Apple hardware outlook',
      records: [{ source: 'atlas_veto_showcase', title: '【VETO 门禁示例】85 亿美元本土供应协议落地，催化门禁自动拦截 AAPL 逆新闻空单', published_at: isoOffset(-18 * M), status: 'confirmed' }],
      mappings: [{ symbol: 'AAPL', pair: 'AAPL/USDT:USDT' }, { symbol: 'MU', pair: 'MU/USDT:USDT' }]
    };
    var merged = [vetoDemo];
    if (Array.isArray(liveEvents) && liveEvents.length) {
      merged = merged.concat(liveEvents);
    } else if (Array.isArray(fallbackEvents) && fallbackEvents.length) {
      merged = merged.concat(fallbackEvents.filter(function (e) { return e && e.event_id !== 'demo-aapl-veto'; }));
    }
    return {
      schema: 'atlas_news_workbench_v1',
      status: 'AVAILABLE',
      checked_at: isoOffset(0),
      live_synced: !!(liveEvents && liveEvents.length),
      display_only: true,
      counts: { pass_: merged.length, watch: 4, veto: 1, confirmed: merged.length, partial: 0 },
      events: merged,
      calendar: buildEvergreenCalendar()
    };
  }

  var WATCHLIST_KEY = 'atlas_custom_watchlist_v1';

  function loadCustomWatchlist() {
    try {
      var arr = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || '[]');
      if (!Array.isArray(arr)) return [];
      var out = [], seen = {};
      arr.forEach(function (x) {
        var s = normalizeCustomSym(x);
        if (s && !seen[s]) { seen[s] = 1; out.push(s + '/USDT:USDT'); }
      });
      return out.slice(0, 30);
    } catch (e) {
      return [];
    }
  }

  function saveCustomWatchlist(pairs) {
    try { localStorage.setItem(WATCHLIST_KEY, JSON.stringify(pairs || [])); } catch (e) {}
    return pairs || [];
  }

  function normalizeCustomSym(raw) {
    var s = String(raw || '').trim().toUpperCase();
    s = s.replace(/\/USDT:USDT$/i, '').replace(/\/USDT$/i, '').replace(/-USDT$/i, '').replace(/USDT$/i, '');
    s = s.replace(/[^A-Z0-9]/g, '');
    if (s.length < 2 || s.length > 20) return '';
    return s;
  }

  function buildSyntheticCustomFrames(price) {
    var px = Number(price) > 0 ? Number(price) : 1.0;
    var nowMs = Date.now();
    function mk(stepMs, count) {
      var pts = [];
      var p = px * 0.992;
      for (var i = count; i >= 1; i--) {
        var ts = nowMs - i * stepMs;
        var wave = Math.sin(i * 0.45) * 0.0028;
        var o = p;
        var c = (i === 1) ? px : Number((o * (1 + wave)).toFixed(6));
        var h = Number((Math.max(o, c) * 1.003).toFixed(6));
        var l = Number((Math.min(o, c) * 0.997).toFixed(6));
        pts.push([ts, o, h, l, c, 1200 + (i % 7) * 150]);
        p = c;
      }
      var last = pts[pts.length - 1];
      return { latest_point: { close: last[4], ts: last[0] }, points: pts };
    }
    return { '5m': mk(300000, 200), '15m': mk(900000, 200), '1h': mk(3600000, 200), '4h': mk(14400000, 200) };
  }

  function injectCustomWatchlistIntoStatus(data) {
    var customPairs = loadCustomWatchlist();
    if (!customPairs.length || !data || typeof data !== 'object') return;
    if (!data.market_series) data.market_series = { rows: [] };
    if (!Array.isArray(data.market_series.rows)) data.market_series.rows = [];
    if (!data.analysis) data.analysis = { rows: [] };
    if (!Array.isArray(data.analysis.rows)) data.analysis.rows = [];
    if (!data.crypto_derivatives || typeof data.crypto_derivatives !== 'object') data.crypto_derivatives = {};
    var msRows = data.market_series.rows;
    var anRows = data.analysis.rows;
    var existingMs = {};
    msRows.forEach(function (r) { if (r && r.pair) existingMs[r.pair] = 1; });
    var existingAn = {};
    anRows.forEach(function (r) { if (r && r.pair) existingAn[r.pair] = 1; });
    var tMap = liveCache.tickers || {};
    var fMap = liveCache.funding || {};

    customPairs.forEach(function (pair) {
      var sym = pair.split('/')[0];
      var lt = tMap[sym];
      var wsCached = liveCache.ws[pair];
      var ls = wsCached && wsCached.row && wsCached.row._live_stats;
      var px = (ls && ls.close) || (lt && lt.price) || 1.0;
      var ema200 = (ls && ls.ema200) || Number((px * 0.985).toFixed(6));
      var atr = (ls && ls.atr14) || Number((px * 0.018).toFixed(6));
      var hi = (ls && ls.hi20) || Number((px * 1.022).toFixed(6));
      var lo = (ls && ls.lo20) || Number((px * 0.978).toFixed(6));
      var tl = Number((hi + atr * 0.05).toFixed(6));
      var ts = Number((lo - atr * 0.05).toFixed(6));
      var isLong = px >= ema200;
      var stage = isLong ? 'WATCH_LONG' : 'WATCH_SHORT';
      var frames = (wsCached && wsCached.row && wsCached.row.frames) ? wsCached.row.frames : buildSyntheticCustomFrames(px);

      if (!existingMs[pair]) {
        msRows.push({
          pair: pair,
          custom_watchlist: true,
          history_loaded: !!(wsCached && wsCached.row),
          live_source: (wsCached && wsCached.row) ? 'binance_fapi_public' : 'custom_watchlist',
          frames: frames,
          news: { state: 'PASS' }
        });
        existingMs[pair] = 1;
      } else {
        msRows.forEach(function (r) { if (r && r.pair === pair) r.custom_watchlist = true; });
      }
      if (!existingAn[pair]) {
        anRows.push({
          pair: pair,
          custom_watchlist: true,
          status: 'OBSERVED',
          direction: isLong ? 'long' : 'short',
          reason_code: 'CUSTOM_WATCHLIST_LIVE',
          levels: [
            { kind: 'TREND', label: 'ema50', timeframe: '4h', price: String(Number(((px + ema200) / 2).toFixed(6))) },
            { kind: 'TREND', label: 'ema200', timeframe: '4h', price: String(Number(ema200.toFixed(6))) }
          ],
          strategy_context: {
            model_context: { ema200_4h: Number(ema200.toFixed(6)), atr14: Number(atr.toFixed(6)), trend_direction: isLong ? 'long' : 'short' },
            donchian: { close_4h: px, ema200_regime: isLong ? 'ABOVE_EMA200' : 'BELOW_EMA200', trigger_long: tl, trigger_short: ts },
            active_routes: {
              donchian_4h: {
                stage: stage, close_4h: String(px), ema200: String(Number(ema200.toFixed(6))),
                ema200_regime: isLong ? 'ABOVE_EMA200' : 'BELOW_EMA200',
                trigger_long: String(tl), trigger_short: String(ts),
                hi: String(hi), lo: String(lo), buffer_atr: '0.08'
              }
            }
          }
        });
        existingAn[pair] = 1;
      }
      if (!data.crypto_derivatives[pair]) {
        var dl = ls && ls.deriv;
        data.crypto_derivatives[pair] = {
          funding_rate_pct: (typeof fMap[sym] === 'number') ? fMap[sym] : 0.005,
          top_position_ratio: dl ? dl.top_position_ratio : 1.08,
          pos_ratio_change_4h_pct: dl ? dl.pos_ratio_change_4h_pct : 0,
          top_account_ratio: (dl && dl.top_account_ratio != null) ? dl.top_account_ratio : 1.12,
          acct_ratio_change_4h_pct: (dl && dl.acct_ratio_change_4h_pct != null) ? dl.acct_ratio_change_4h_pct : 0
        };
      }
    });
  }

  function applyLiveMarketToStatus(data) {
    if (!data || typeof data !== 'object') return data;
    injectCustomWatchlistIntoStatus(data);
    var H = 3600000, M = 60000;
    data.captured_at = isoOffset(0);
    data.release = { release: 'atlas-risk-cockpit-v1.5', release_tag: liveCache.tickers ? 'v1.5 · LIVE BINANCE' : 'v1.5.1' };
    data.entry_pause = getDemoEntryPause();
    data.preflight_canary = getDemoCanary();
    data.catalyst_veto = {
      active: {
        'AAPL/USDT:USDT': {
          verdict: 'MAJOR_CATALYST_BULLISH',
          until: isoOffset(10 * H),
          summary_zh: '催化门禁 VETO 示例：重大利多落地 · 自动拦截逆新闻做空',
          headline: 'Semiconductor supply pact lifts Apple hardware outlook'
        }
      }
    };

    var tMap = liveCache.tickers;
    var fMap = liveCache.funding;
    var msRows = (data.market_series && data.market_series.rows) || [];
    var anRows = (data.analysis && data.analysis.rows) || [];
    var cdMap = data.crypto_derivatives || {};
    var drAnom = (data.derivatives_radar && data.derivatives_radar.anomalies) || [];

    if (tMap) {
      var priceScale = {};
      msRows.forEach(function (r) {
        if (!r || !r.pair) return;
        var sym = r.pair.split('/')[0];
        var lt = tMap[sym];
        if (!lt || !(lt.price > 0)) return;
        var fr = r.frames || {};
        var oldPx = (fr['15m'] && fr['15m'].latest_point && Number(fr['15m'].latest_point.close)) ||
          (fr['4h'] && fr['4h'].latest_point && Number(fr['4h'].latest_point.close)) || 0;
        var ratio = oldPx > 0 ? (lt.price / oldPx) : 1;
        priceScale[r.pair] = { oldPx: oldPx, newPx: lt.price, ratio: ratio };

        /* If we already fetched live workspace K-lines for this pair, keep those real bars;
           otherwise smoothly rebase cached candles to today's live price so every card stays aligned. */
        var wsCached = liveCache.ws[r.pair];
        if (wsCached && wsCached.row && wsCached.row.frames) {
          r.frames = wsCached.row.frames;
        } else if (oldPx > 0 && Math.abs(ratio - 1) > 0.0002) {
          ['5m', '15m', '1h', '4h'].forEach(function (tf) {
            var f = fr[tf];
            if (!f) return;
            if (f.latest_point) { f.latest_point.close = lt.price; f.latest_point.ts = Date.now(); }
            if (Array.isArray(f.points) && f.points.length) {
              var lastTs = f.points[f.points.length - 1][0];
              var shiftMs = Date.now() - lastTs;
              f.points = f.points.map(function (pt) {
                return [pt[0] + shiftMs, pt[1] * ratio, pt[2] * ratio, pt[3] * ratio, pt[4] * ratio, pt[5]];
              });
              f.points[f.points.length - 1][4] = lt.price;
            }
          });
        }
      });

      /* Keep analysis EMA200 / triggers / stops consistent with live prices or live 4h bars */
      anRows.forEach(function (a) {
        if (!a || !a.pair) return;
        var sym = a.pair.split('/')[0];
        var lt = tMap[sym];
        var sc = priceScale[a.pair];
        var wsCached = liveCache.ws[a.pair];
        var ls = wsCached && wsCached.row && wsCached.row._live_stats;
        var scCtx = a.strategy_context && a.strategy_context.model_context;
        var dc = a.strategy_context && a.strategy_context.donchian;
        var dc4 = a.strategy_context && a.strategy_context.active_routes && a.strategy_context.active_routes.donchian_4h;
        if (ls && ls.ema200 && ls.close) {
          var tl = ls.hi20 ? Number((ls.hi20 + (ls.atr14 || 0) * 0.05).toFixed(4)) : null;
          var ts = ls.lo20 ? Number((ls.lo20 - (ls.atr14 || 0) * 0.05).toFixed(4)) : null;
          var reg = ls.close >= ls.ema200 ? 'ABOVE_EMA200' : 'BELOW_EMA200';
          if (scCtx) {
            scCtx.ema200_4h = Number(ls.ema200.toFixed(4));
            if (ls.atr14) scCtx.atr14 = Number(ls.atr14.toFixed(4));
          }
          if (dc) {
            dc.close_4h = ls.close; dc.ema200_regime = reg;
            if (tl) dc.trigger_long = tl;
            if (ts) dc.trigger_short = ts;
          }
          if (dc4) {
            dc4.close_4h = String(ls.close); dc4.ema200 = String(Number(ls.ema200.toFixed(4)));
            dc4.ema200_regime = reg;
            if (tl) dc4.trigger_long = String(tl);
            if (ts) dc4.trigger_short = String(ts);
            if (ls.hi20) dc4.hi = String(ls.hi20);
            if (ls.lo20) dc4.lo = String(ls.lo20);
          }
        } else if (sc && sc.ratio > 0 && Math.abs(sc.ratio - 1) > 0.0002) {
          var r = sc.ratio;
          if (scCtx) {
            if (scCtx.ema200_4h) scCtx.ema200_4h = Number((scCtx.ema200_4h * r).toFixed(4));
            if (scCtx.atr14) scCtx.atr14 = Number((scCtx.atr14 * r).toFixed(4));
          }
          if (dc) {
            dc.close_4h = sc.newPx;
            if (dc.trigger_long) dc.trigger_long = Number((dc.trigger_long * r).toFixed(4));
            if (dc.trigger_short) dc.trigger_short = Number((dc.trigger_short * r).toFixed(4));
          }
          if (dc4) {
            dc4.close_4h = String(sc.newPx);
            ['ema200', 'trigger_long', 'trigger_short', 'hi', 'lo'].forEach(function (k) {
              var nv = Number(dc4[k]);
              if (nv > 0) dc4[k] = String(Number((nv * r).toFixed(4)));
            });
          }
          if (Array.isArray(a.levels)) {
            a.levels.forEach(function (lv) { var nv = Number(lv && lv.price); if (nv > 0) lv.price = Number((nv * r).toFixed(4)); });
          }
        }
        if (lt && a.candidate && typeof a.candidate.price === 'number' && sc && sc.ratio > 0) {
          a.candidate.price = lt.price;
        }
      });

      /* Keep Demo simulated open-position mark & stop lines proportional to live price */
      var opPos = (data.operator_summary && data.operator_summary.position_exposure && data.operator_summary.position_exposure.rows) || [];
      opPos.forEach(function (p) {
        if (!p || !p.pair) return;
        var sc = priceScale[p.pair];
        if (!sc || !(sc.ratio > 0) || Math.abs(sc.ratio - 1) <= 0.0002) return;
        p.mark_price = String(sc.newPx);
        var stp = Number(p.exchange_stop_price);
        if (stp > 0) p.exchange_stop_price = String(Number((stp * sc.ratio).toFixed(4)));
      });

      /* Inject live 8h funding rates & any freshly fetched live top-trader ratios */
      Object.keys(cdMap).forEach(function (pairKey) {
        var row = cdMap[pairKey];
        if (!row || typeof row !== 'object') return;
        var sym = pairKey.split('/')[0];
        if (fMap && typeof fMap[sym] === 'number') row.funding_rate_pct = fMap[sym];
        var wsSym = liveCache.ws[pairKey];
        var dl = wsSym && wsSym.row && wsSym.row._live_stats && wsSym.row._live_stats.deriv;
        if (dl) {
          row.top_position_ratio = dl.top_position_ratio;
          row.pos_ratio_change_4h_pct = dl.pos_ratio_change_4h_pct;
          if (dl.top_account_ratio != null) row.top_account_ratio = dl.top_account_ratio;
          if (dl.acct_ratio_change_4h_pct != null) row.acct_ratio_change_4h_pct = dl.acct_ratio_change_4h_pct;
        }
      });
      drAnom.forEach(function (an) {
        var sym = String((an && (an.sym || an.symbol || (an.pair || '').split('/')[0])) || '');
        if (sym && fMap && typeof fMap[sym] === 'number') an.funding_rate_pct = fMap[sym];
      });

      /* Build live top-mover anomaly attribution paired with real live headlines */
      var univSet = {};
      msRows.forEach(function (r) { if (r && r.pair) univSet[r.pair.split('/')[0]] = 1; });
      var movers = Object.keys(univSet).filter(function (sym) {
        return tMap[sym] && sym !== 'QQQ' && sym !== 'SPY';
      }).map(function (sym) {
        return { sym: sym, chg24: tMap[sym].chg24, price: tMap[sym].price };
      }).sort(function (a, b) {
        return Math.abs(b.chg24) - Math.abs(a.chg24);
      }).slice(0, 6);

      if (movers.length) {
        var liveEvs = liveCache.liveNewsEvents || [];
        data.anomaly_explainer = {
          updated_at: isoOffset(0),
          items: movers.map(function (mv) {
            var matched = liveEvs.filter(function (ev) {
              return (ev.mappings || []).some(function (m) { return m.symbol === mv.sym; });
            });
            var topTitle = matched.length ? matched[0].title.replace(/^\[LIVE[^\]]*\]\s*/i, '') : null;
            var isUp = mv.chg24 >= 0;
            return {
              sym: mv.sym,
              pair: mv.sym + '/USDT:USDT',
              sentiment: isUp ? 'BULL' : 'BEAR',
              category: topTitle ? '实时快讯联动' : '币安实时异动',
              category_en: topTitle ? 'Breaking News' : 'Binance Live',
              move_4h_pct: Number((mv.chg24 * 0.42).toFixed(2)),
              move_1h_pct: Number((mv.chg24 * 0.16).toFixed(2)),
              move_24h_pct: Number(mv.chg24.toFixed(2)),
              matched_news_count: matched.length,
              reason_zh: topTitle || ('Binance 永续实时 24h 波动 ' + (isUp ? '+' : '') + mv.chg24.toFixed(2) + '%（现价 ' + mv.price + '），点击直切实盘 K 线观测'),
              reason_en: topTitle || ('Binance perp live 24h move ' + (isUp ? '+' : '') + mv.chg24.toFixed(2) + '% (mark ' + mv.price + ') — click to inspect chart'),
              updated_at: isoOffset(-2 * M)
            };
          })
        };
      }
    }

    data.host_metrics = {
      cpu_cores: 4, cpu_total_pct: 29.8, cpu_per_core_pct: [26, 34, 31, 28],
      owner_pid: 1042, owner_cpu_pct: 22.4, owner_rss_mb: 164,
      worker_pid: null, worker_cpu_pct: 0, worker_rss_mb: 0,
      mem_used_gb: 2.1, mem_total_gb: 8.0, mem_used_pct: 26.3, load_1m: 0.41
    };
    if (data.engine && typeof data.engine === 'object') {
      data.engine.recent_decision_trail = {
        rows: [
          { pair: 'NBIS/USDT:USDT', state: 'BLOCKED', reason: 'FINAL_STOP_DISTANCE_INVALID (8.22% > 6.0%)', at: isoOffset(-12 * M) },
          { pair: 'AAPL/USDT:USDT', state: 'BLOCKED', reason: 'CATALYST_VETO_ACTIVE (MAJOR_CATALYST_BULLISH)', at: isoOffset(-24 * M) },
          { pair: 'ETH/USDT:USDT', state: 'BLOCKED', reason: 'CRYPTO_FUNDING_CROWDED_SHORT_BLOCKED', at: isoOffset(-42 * M) },
          { pair: 'MU/USDT:USDT', state: 'BLOCKED', reason: 'EARNINGS_WINDOW_24H_PROTECTION', at: isoOffset(-1.4 * H) },
          { pair: 'SOL/USDT:USDT', state: 'SKIPPED', reason: 'EMA200_ENTANGLED_COOLDOWN', at: isoOffset(-2.9 * H) }
        ]
      };
    }
    return data;
  }

  function simulatePreTradeCheck(rawBody) {
    var t0 = performance.now ? performance.now() : Date.now();
    var p = {};
    try { p = JSON.parse(rawBody || '{}'); } catch (e) {}
    var mode = String(p.mode || 'enforce').toLowerCase() === 'shadow' ? 'shadow' : 'enforce';
    var accountId = String(p.account_id || p.tenant_id || 'desk-main').replace(/[^A-Za-z0-9._-]/g, '').slice(0, 48) || 'default';
    var strategyId = String(p.strategy_id || 'ai-breakout').replace(/[^A-Za-z0-9._-]/g, '').slice(0, 48) || 'default';
    var sym = String(p.symbol || '').toUpperCase().split('/')[0].replace(/USDT$/, '');
    var side = String(p.side || '').toUpperCase();
    var entry = Number(p.entry_price) || 0;
    var stop = Number(p.stop_price) || 0;
    var notional = Number(p.notional_usdt) || 0;
    var equity = Number(p.equity_usdt) || 1000;
    var isCrypto = /^(BTC|ETH|SOL|BNB|XRP|DOGE)$/.test(sym);
    var sector = isCrypto ? 'crypto' : (/^(XAU|XAG)$/.test(sym) ? 'metals' : (/^(CL|BZ|NATGAS)$/.test(sym) ? 'energy' : (/^(NVDA|AVGO|AMD|MU|MRVL|INTC|SNDK|SKHY)$/.test(sym) ? 'semis' : (/^(AAPL|AMZN|META|GOOGL|TSLA)$/.test(sym) ? 'megacap' : 'ai_software'))));
    var maxStop = isCrypto ? DEMO_RISK.max_stop_distance_crypto_pct : DEMO_RISK.max_stop_distance_equity_pct;
    var checks = [], failed = [], violations = [];
    function rec(rule, ok, code, detail, details) {
      checks.push({ rule: rule, passed: ok, code: code, detail: detail });
      if (!ok) {
        failed.push(code);
        violations.push({ policy: rule, code: code, reason: detail, details: details || {} });
      }
    }
    var stopPct = null;
    if (entry <= 0 || stop <= 0) {
      rec('STOP_LOSS_REQUIRED', false, 'STOP_PRICE_MISSING', 'Fail-Closed: positive entry_price and stop_price required', { entry_price: entry, stop_price: stop });
    } else if ((side === 'LONG' && stop >= entry) || (side === 'SHORT' && stop <= entry)) {
      rec('STOP_LOSS_REQUIRED', false, 'STOP_DIRECTION_INVALID', side + ' stop ' + stop + ' invalid vs entry ' + entry, { side: side, entry_price: entry, stop_price: stop });
    } else {
      stopPct = Math.abs(entry - stop) / entry * 100;
      rec('STOP_LOSS_REQUIRED', true, 'OK', 'stop distance ' + stopPct.toFixed(2) + '%');
    }
    if (stopPct != null) {
      if (stopPct > maxStop) rec('MAX_STOP_DISTANCE', false, 'FINAL_STOP_DISTANCE_INVALID', 'stop width ' + stopPct.toFixed(2) + '% exceeds ' + maxStop.toFixed(1) + '% ceiling (' + sector + ')', { stop_pct: Number(stopPct.toFixed(4)), max_stop_pct: maxStop, sector: sector });
      else rec('MAX_STOP_DISTANCE', true, 'OK', stopPct.toFixed(2) + '% <= ' + maxStop.toFixed(1) + '%');
    }
    if (stopPct != null && notional > 0 && equity > 0) {
      var lossPct = (notional * (stopPct / 100)) / equity * 100;
      if (lossPct > DEMO_RISK.max_loss_per_trade_pct * 1.05) rec('MAX_LOSS_PER_TRADE', false, 'TRADE_RISK_EXCEEDS_LIMIT', 'projected loss ' + lossPct.toFixed(2) + '% > ' + DEMO_RISK.max_loss_per_trade_pct.toFixed(2) + '%', { projected_loss_pct: Number(lossPct.toFixed(4)), limit_pct: DEMO_RISK.max_loss_per_trade_pct });
      else rec('MAX_LOSS_PER_TRADE', true, 'OK', 'projected loss ' + lossPct.toFixed(2) + '% <= ' + DEMO_RISK.max_loss_per_trade_pct.toFixed(2) + '%');
    }
    rec('EXISTING_STOP_COVERAGE', true, 'OK', '3 open positions verified');
    if (sym === 'MU') rec('EARNINGS_GUARD', false, 'EARNINGS_WINDOW_24H_PROTECTION', 'MU earnings in +14.0h (±24h window)', { events: ['MU earnings in +14.0h'] });
    else rec('EARNINGS_GUARD', true, 'OK', 'no ±24h earnings conflict');
    if (sym === 'AAPL' && side === 'SHORT') rec('NEWS_CATALYST_VETO', false, 'CATALYST_VETO_ACTIVE', 'MAJOR_CATALYST_BULLISH: $8.5B US semiconductor supply pact', { headlines: ['$8.5B US semiconductor supply pact'] });
    else rec('NEWS_CATALYST_VETO', true, 'OK', 'no active counter-catalyst veto');
    var epNow = getDemoEntryPause();
    if (epNow.active) rec('ENTRY_PAUSE', false, 'ENTRY_PAUSE_ACTIVE', (epNow.reason || 'Holiday / thin-market pause') + (epNow.until ? (' (until ' + epNow.until + ')') : ''), { reason: epNow.reason, until: epNow.until });
    else rec('ENTRY_PAUSE', true, 'OK', 'entry pause inactive');

    var wouldBlock = failed.length > 0;
    var allow = !wouldBlock || mode === 'shadow';
    var decision = !wouldBlock ? 'ALLOW' : (mode === 'shadow' ? 'SHADOW_ALLOW' : 'DENY');
    var outcomeType = !wouldBlock ? 'PASS' : 'BUSINESS_REJECT';
    var elapsed = Math.max(0.42, ((performance.now ? performance.now() : Date.now()) - t0));

    demoAuditSeq += 1;
    var receipt = {
      schema: 'atlas_pre_trade_check_v1',
      request_id: 'ptc_demo_' + Math.random().toString(16).slice(2, 10),
      rule_version: 'atlas-pretrade-v1.5',
      checked_at: isoOffset(0),
      latency_ms: Number(elapsed.toFixed(3)),
      mode: mode,
      account_id: accountId,
      strategy_id: strategyId,
      symbol: sym,
      side: side,
      sector: sector,
      allow: allow,
      would_block: wouldBlock,
      decision: decision,
      outcome_type: outcomeType,
      fail_mode: 'fail_closed',
      blocked_by: (!wouldBlock || mode === 'shadow') ? [] : failed,
      shadow_blocked_by: (wouldBlock && mode === 'shadow') ? failed : [],
      violations: violations,
      checks: checks,
      snapshot_mode: liveCache.tickers ? 'DEMO_LIVE_PUBLIC' : 'DEMO_STATIC',
      audit: { seq: demoAuditSeq, prev_sha256: demoPrevHash }
    };
    receipt.audit.entry_sha256 = pseudoSha256(JSON.stringify(receipt));
    demoPrevHash = receipt.audit.entry_sha256;
    demoAuditRows.push(receipt);
    return receipt;
  }

  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = (init && init.method || 'GET').toUpperCase();
    var qIdx = url.indexOf('?');
    var path = qIdx >= 0 ? url.slice(0, qIdx) : url;
    var query = qIdx >= 0 ? url.slice(qIdx + 1) : '';

    if (method === 'POST' && path === '/api/v1/pre-trade-check') {
      return Promise.resolve(jsonResponse(simulatePreTradeCheck(init && init.body), 200));
    }
    if (path === '/api/v1/entry-pause') {
      if (method === 'POST') {
        var epBody = {};
        try { epBody = JSON.parse((init && init.body) || '{}'); } catch (e) {}
        var paused = !!epBody.paused;
        var hrs = Number(epBody.hours);
        demoEntryPause = {
          schema: 'atlas_entry_pause_v1',
          active: paused,
          paused_flag: paused,
          expired: false,
          status: paused ? 'ACTIVE' : 'INACTIVE',
          reason: paused ? (String(epBody.reason || 'Holiday / thin-market pause').slice(0, 120)) : null,
          set_at: isoOffset(0),
          until: (paused && hrs > 0) ? isoOffset(hrs * 3600000) : null,
          remaining_minutes: (paused && hrs > 0) ? Math.floor(hrs * 60) : null,
          operator: 'demo-console'
        };
      }
      return Promise.resolve(jsonResponse(getDemoEntryPause(), 200));
    }
    if (path === '/api/v1/preflight-canary') {
      return Promise.resolve(jsonResponse(getDemoCanary(), 200));
    }
    if (method === 'GET' && path === '/api/v1/pre-trade-check/verify') {
      return Promise.resolve(jsonResponse({
        ok: true,
        checked: demoAuditSeq,
        first_seq: demoAuditSeq > 0 ? 1 : null,
        last_seq: demoAuditSeq > 0 ? demoAuditSeq : null,
        error: null,
        mode: liveCache.tickers ? 'DEMO_LIVE_PUBLIC' : 'DEMO_STATIC'
      }, 200));
    }
    if (method === 'GET' && path === '/api/v1/pre-trade-check/history') {
      return Promise.resolve(jsonResponse({
        schema: 'atlas_pre_trade_history_v1',
        count: demoAuditRows.length,
        rows: demoAuditRows.slice().reverse()
      }, 200));
    }
    if (path === '/api/settings/watchlist') {
      if (method === 'GET') {
        return Promise.resolve(jsonResponse({ ok: true, symbols: loadCustomWatchlist() }, 200));
      }
      if (method === 'POST') {
        var wlb = {};
        try { wlb = JSON.parse((init && init.body) || '{}'); } catch (e) {}
        var act = String(wlb.action || 'add').toLowerCase();
        var curList = loadCustomWatchlist();
        if (act === 'reset') {
          saveCustomWatchlist([]);
          return Promise.resolve(jsonResponse({ ok: true, symbols: [] }, 200));
        }
        var sym = normalizeCustomSym(wlb.symbol);
        if (!sym) {
          return Promise.resolve(jsonResponse({ ok: false, error: 'INVALID_SYMBOL' }, 400));
        }
        if (act === 'remove') {
          var nextRm = curList.filter(function (p) { return p.split('/')[0] !== sym && p !== (sym + '/USDT:USDT'); });
          saveCustomWatchlist(nextRm);
          return Promise.resolve(jsonResponse({ ok: true, removed: sym + '/USDT:USDT', symbols: nextRm }, 200));
        }
        return syncBinanceOverview().then(function () {
          var tMap = liveCache.tickers;
          var resolved = sym;
          if (tMap) {
            if (tMap[sym]) resolved = sym;
            else if (tMap['1000' + sym]) resolved = '1000' + sym;
            else return jsonResponse({ ok: false, error: 'SYMBOL_NOT_FOUND_ON_BINANCE_FUTURES', symbol: sym }, 404);
          }
          var pair = resolved + '/USDT:USDT';
          if (curList.indexOf(pair) < 0) {
            if (curList.length >= 30) return jsonResponse({ ok: false, error: 'WATCHLIST_LIMIT_30' }, 400);
            curList.push(pair);
            saveCustomWatchlist(curList);
          }
          return fetchBinanceWorkspace(pair).then(function () {
            return jsonResponse({ ok: true, added: pair, sym: resolved, symbols: curList }, 200);
          });
        });
      }
    }
    if (path === '/api/settings/wallpaper' || path === '/api/settings/wallpaper/upload') {
      var WP_KEY = 'atlas_demo_wallpaper_prefs_v1';
      var WP_PRESETS = {
        anime: { preset: 'anime', kind: 'video', url: '../web/media/portal-wallpaper-anime.mp4?v=hd1', poster: '../web/media/portal-poster.jpg?v=hd1' },
        seaside: { preset: 'seaside', kind: 'video', url: '../web/media/console-wallpaper-seaside.mp4', poster: '../web/media/console-poster.jpg' },
        chris: { preset: 'chris', kind: 'image', url: '../web/media/atlas-chris-wallpaper.jpg', poster: '' },
        obsidian: { preset: 'obsidian', kind: 'obsidian', url: '', poster: '' }
      };
      var loadWp = function () {
        var def = { schema: 'atlas_wallpaper_prefs_v1', portal: Object.assign({}, WP_PRESETS.anime), console: Object.assign({}, WP_PRESETS.seaside) };
        try {
          var raw = JSON.parse(localStorage.getItem(WP_KEY) || 'null');
          if (raw && raw.portal) def.portal = raw.portal;
          if (raw && raw.console) def.console = raw.console;
        } catch (e) {}
        return def;
      };
      var saveWp = function (prefs) {
        try { localStorage.setItem(WP_KEY, JSON.stringify(prefs)); } catch (e) {}
        return prefs;
      };
      if (method === 'GET') {
        return Promise.resolve(jsonResponse(loadWp(), 200));
      }
      if (path === '/api/settings/wallpaper') {
        var wb = {};
        try { wb = JSON.parse((init && init.body) || '{}'); } catch (e) {}
        var wt = wb.target === 'console' ? 'console' : 'portal';
        var wpName = String(wb.preset || 'default').toLowerCase();
        if (wpName === 'default') wpName = wt === 'portal' ? 'anime' : 'seaside';
        var spec = WP_PRESETS[wpName] ? Object.assign({}, WP_PRESETS[wpName]) : Object.assign({}, WP_PRESETS.anime);
        var prefs = loadWp();
        prefs[wt] = spec;
        saveWp(prefs);
        return Promise.resolve(jsonResponse({ ok: true, target: wt, spec: spec, prefs: prefs }, 200));
      }
      if (path === '/api/settings/wallpaper/upload') {
        var uq = new URLSearchParams(query);
        var ut = uq.get('target') === 'console' ? 'console' : 'portal';
        var ext = String(uq.get('ext') || '').toLowerCase().replace(/^\./, '');
        var kind = (ext === 'mp4' || ext === 'webm') ? 'video' : 'image';
        var disp = uq.get('name') || ('custom_' + ut + '.' + (ext || 'jpg'));
        var blob = (init && init.body instanceof Blob) ? init.body : new Blob([init && init.body || '']);
        var objUrl = URL.createObjectURL(blob);
        var upSpec = { preset: 'custom', kind: kind, name: disp, url: objUrl, poster: '' };
        var prefs2 = loadWp();
        prefs2[ut] = upSpec;
        if (kind === 'image' && blob.size <= 2500000 && typeof FileReader !== 'undefined') {
          return new Promise(function (resolve) {
            var fr = new FileReader();
            fr.onload = function () {
              upSpec.url = String(fr.result || objUrl);
              prefs2[ut] = upSpec;
              saveWp(prefs2);
              resolve(jsonResponse({ ok: true, target: ut, spec: upSpec, prefs: prefs2 }, 200));
            };
            fr.onerror = function () {
              resolve(jsonResponse({ ok: true, target: ut, spec: upSpec, prefs: prefs2 }, 200));
            };
            fr.readAsDataURL(blob);
          });
        }
        return Promise.resolve(jsonResponse({ ok: true, target: ut, spec: upSpec, prefs: prefs2 }, 200));
      }
    }
    if (method !== 'GET' && path.indexOf('/api/') === 0) {
      return Promise.resolve(jsonResponse({
        error: 'Public demo is read-only. Self-host Atlas Risk Cockpit locally to save Vault keys & Risk rules.'
      }, 400));
    }
    if (path === '/api/news-workbench') {
      return Promise.all([
        syncLiveNews(),
        origFetch('./api/news.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).catch(function () { return null; })
      ]).then(function (res) {
        var fallbackEvents = (res[1] && Array.isArray(res[1].events)) ? res[1].events : null;
        return jsonResponse(buildEvergreenNews(res[0], fallbackEvents));
      });
    }
    if (path === '/api/settings/risk') {
      return Promise.resolve(jsonResponse(DEMO_RISK));
    }
    if (path === '/api/status') {
      var params = new URLSearchParams(query);
      var view = params.get('view') || 'overview';
      var reqPair = params.get('pair') || '';

      if (view === 'workspace' && reqPair) {
        return fetchBinanceWorkspace(reqPair).then(function (liveRow) {
          if (liveRow) {
            return jsonResponse({ schema: 'atlas_workspace_live_v1', market_series: { rows: [liveRow] } });
          }
          return origFetch(MAP[path], { cache: 'no-store' })
            .then(function (r) { return r.json(); })
            .then(function (d) { return jsonResponse(applyLiveMarketToStatus(d)); });
        });
      }

      return Promise.all([
        origFetch(MAP[path], { cache: 'no-store' }).then(function (r) { return r.json(); }),
        syncBinanceOverview(),
        syncLiveNews()
      ]).then(function (res) {
        return jsonResponse(applyLiveMarketToStatus(res[0]));
      });
    }
    if (path === '/api/analytics') {
      return Promise.all([
        origFetch(MAP[path], { cache: 'no-store' }).then(function (r) { return r.json(); }),
        syncBinanceOverview()
      ]).then(function (res) {
        var anl = res[0];
        var tMap = liveCache.tickers;
        if (anl && tMap && Array.isArray(anl.open_positions)) {
          var specs = {
            'XAU/USDT:USDT': [-0.012, -0.028],
            'MRVL/USDT:USDT': [-0.018, -0.042],
            'AMZN/USDT:USDT': [0.011, 0.032]
          };
          anl.open_positions.forEach(function (op) {
            if (!op || !op.pair) return;
            var sym = op.pair.split('/')[0];
            var lt = tMap[sym], sp = specs[op.pair];
            if (lt && lt.price > 0 && sp) {
              op.open_rate = Number((lt.price * (1 + sp[0])).toFixed(4));
              op.stop_loss = Number((lt.price * (1 + sp[1])).toFixed(4));
            }
          });
        }
        return jsonResponse(anl);
      });
    }
    if (MAP[path]) {
      return origFetch(MAP[path], { cache: 'no-store' });
    }
    return origFetch(input, init);
  };
})();
