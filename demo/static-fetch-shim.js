/* Static GitHub Pages evergreen fetch adapter (V4.9.6): maps /api/* to ./api/*.json,
   enriches V4.9.6 dual-pulse & AI attribution, and simulates POST /api/v1/pre-trade-check locally. */
(function () {
  var origFetch = window.fetch.bind(window);
  var MAP = {
    '/api/branding': './api/branding.json',
    '/api/status': './api/status.json',
    '/api/analytics': './api/analytics.json',
    '/api/news-workbench': './api/news.json',
    '/api/commission-coverage': './api/commission.json',
    '/api/health': './api/health.json',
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
  function isoOffset(msDelta) {
    return new Date(Date.now() + msDelta).toISOString();
  }
  function jsonResponse(obj, code) {
    return new Response(JSON.stringify(obj), {
      status: code || 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
  function buildEvergreenNews() {
    var H = 3600000, M = 60000, D = 86400000;
    return {
      schema: 'atlas_news_workbench_v1',
      status: 'AVAILABLE',
      checked_at: isoOffset(0),
      display_only: true,
      counts: { pass_: 18, watch: 3, veto: 1, confirmed: 16, partial: 2 },
      events: [
        {
          event_id: 'demo-aapl-veto',
          use_state: 'CATALYST_VETO_ACTIVE',
          title: '[VETO] Breaking $8.5B US semiconductor supply pact lifts Apple hardware outlook',
          records: [{ source: 'yahoo_finance_ticker_rss', title: '【重大利多 · VETO】半导体大厂与苹果签署 85 亿美元本土供应协议，自动拦截逆新闻做空', published_at: isoOffset(-18 * M), status: 'confirmed' }],
          mappings: [{ symbol: 'AAPL', pair: 'AAPL/USDT:USDT' }, { symbol: 'MU', pair: 'MU/USDT:USDT' }]
        },
        {
          event_id: 'demo-fomc-1',
          use_state: 'CURRENT_RESEARCH_CANDIDATE',
          title: '[Macro Gate] FOMC Rate Decision approaching — Pre-meeting entry blackout armed',
          records: [{ source: 'us_fed_official_news', title: '【宏观风控预警】FOMC 利率决议临近，系统已启动会前新开仓黑窗保护', published_at: isoOffset(-34 * M), status: 'confirmed' }],
          mappings: [{ symbol: 'SPY', pair: 'SPY/USDT:USDT' }, { symbol: 'QQQ', pair: 'QQQ/USDT:USDT' }, { symbol: 'BTC', pair: 'BTC/USDT:USDT' }]
        },
        {
          event_id: 'demo-earn-2',
          use_state: 'CURRENT_RESEARCH_CANDIDATE',
          title: '[Earnings Gate] Major Semiconductor Earnings Window ±24h Active',
          records: [{ source: 'yahoo_finance_ticker_rss', title: '【财报门禁预警】存储龙头 MU 财报窗口 ±24h 生效，相关标的自动暂停新开仓', published_at: isoOffset(-55 * M), status: 'confirmed' }],
          mappings: [{ symbol: 'MU', pair: 'MU/USDT:USDT' }, { symbol: 'NVDA', pair: 'NVDA/USDT:USDT' }, { symbol: 'AMD', pair: 'AMD/USDT:USDT' }]
        },
        {
          event_id: 'demo-gold-3',
          use_state: 'CURRENT_RESEARCH_CANDIDATE',
          title: 'Spot Gold holds above 4h EMA200 support amid Treasury yield pullback',
          records: [{ source: 'jin10_flash', title: '现货黄金守稳 4h EMA200 顺势区间，美债收益率小幅回落提振避险买盘', published_at: isoOffset(-1.4 * H), status: 'confirmed' }],
          mappings: [{ symbol: 'XAU', pair: 'XAU/USDT:USDT' }, { symbol: 'XAG', pair: 'XAG/USDT:USDT' }]
        },
        {
          event_id: 'demo-ai-4',
          use_state: 'CURRENT_RESEARCH_CANDIDATE',
          title: 'Hyperscaler AI Infrastructure Capex Guidance Lifts ASIC & Memory Suppliers',
          records: [{ source: 'yahoo_finance_ticker_rss', title: '云厂商上调 AI 算力资本开支指引，ASIC 与高端存储板块维持相对强势', published_at: isoOffset(-2.8 * H), status: 'confirmed' }],
          mappings: [{ symbol: 'NVDA', pair: 'NVDA/USDT:USDT' }, { symbol: 'MRVL', pair: 'MRVL/USDT:USDT' }, { symbol: 'META', pair: 'META/USDT:USDT' }]
        },
        {
          event_id: 'demo-btc-5',
          use_state: 'CURRENT_RESEARCH_CANDIDATE',
          title: 'BTC Futures Funding Normalizes After Leverage Flush Across Major Venues',
          records: [{ source: 'jin10_news', title: '加密永续合约资金费率回归中性，大额清算后短期波动率进入收敛观察区', published_at: isoOffset(-4.5 * H), status: 'partial' }],
          mappings: [{ symbol: 'BTC', pair: 'BTC/USDT:USDT' }, { symbol: 'ETH', pair: 'ETH/USDT:USDT' }, { symbol: 'SOL', pair: 'SOL/USDT:USDT' }]
        }
      ],
      calendar: [
        { event_type: 'earnings_release_schedule', symbol: 'MUUSDT', start_date: isoOffset(14 * H) },
        { event_type: 'earnings_release_schedule', symbol: 'NVDAUSDT', start_date: isoOffset(5 * D + 6 * H) },
        { event_type: 'earnings_release_schedule', symbol: 'TSLAUSDT', start_date: isoOffset(9 * D + 6 * H) },
        { event_type: 'earnings_release_schedule', symbol: 'AAPLUSDT', start_date: isoOffset(14 * D + 6 * H) },
        { title: '美联储 FOMC 利率决议公布', pub_time: isoOffset(6 * H), star: 5 },
        { title: '美国当周初请失业金人数 (万人)', pub_time: isoOffset(18 * H), star: 4 },
        { title: '美国核心 CPI 月率终值', pub_time: isoOffset(2 * D + 3 * H), star: 5 },
        { title: '美国当周 EIA 原油库存变动 (万桶)', pub_time: isoOffset(3 * D + 5 * H), star: 3 }
      ]
    };
  }
  function enrichEvergreenStatus(data) {
    if (!data || typeof data !== 'object') return data;
    var H = 3600000, M = 60000;
    data.captured_at = isoOffset(0);
    data.release = { release: 'v1.3', release_tag: 'v1.3-demo' };
    data.catalyst_veto = {
      active: {
        'AAPL/USDT:USDT': {
          verdict: 'MAJOR_CATALYST_BULLISH',
          until: isoOffset(10 * H),
          summary_zh: '半导体供应链 85 亿美元本土协议落地 · 自动拦截逆新闻做空',
          headline: 'Micron-Apple $8.5B US supply pact lifts hardware outlook'
        }
      }
    };
    data.anomaly_explainer = {
      updated_at: isoOffset(-5 * M),
      items: [
        { sym: 'NVDA', pair: 'NVDA/USDT:USDT', sentiment: 'BEAR', category: '宏观板块联动', move_4h_pct: -2.14, move_1h_pct: -0.92, move_24h_pct: -3.45, matched_news_count: 4, reason_zh: '算力电力瓶颈报道引发 AI 基建板块共振回调，4h 跌破短期均线支撑', updated_at: isoOffset(-8 * M) },
        { sym: 'AAPL', pair: 'AAPL/USDT:USDT', sentiment: 'BULL', category: '个股利好', move_4h_pct: 1.86, move_1h_pct: 0.74, move_24h_pct: 2.41, matched_news_count: 3, reason_zh: '本土芯片供应链合作协议超预期，催化门禁自动触发逆新闻空单否决', updated_at: isoOffset(-18 * M) },
        { sym: 'MU', pair: 'MU/USDT:USDT', sentiment: 'BEAR', category: '财报催化', move_4h_pct: -1.62, move_1h_pct: -0.48, move_24h_pct: -2.88, matched_news_count: 2, reason_zh: '财报窗口 ±24h 临近叠加出口管制预期，资金提前降低敞口', updated_at: isoOffset(-32 * M) },
        { sym: 'XAU', pair: 'XAU/USDT:USDT', sentiment: 'BULL', category: '宏观板块联动', move_4h_pct: 0.94, move_1h_pct: 0.35, move_24h_pct: 1.42, matched_news_count: 3, reason_zh: '美债收益率回落推动现货黄金守稳 4h EMA200 顺势带', updated_at: isoOffset(-48 * M) }
      ]
    };
    data.host_metrics = {
      cpu_cores: 4, cpu_total_pct: 31.4, cpu_per_core_pct: [28, 36, 33, 29],
      owner_pid: 1042, owner_cpu_pct: 24.5, owner_rss_mb: 168,
      worker_pid: null, worker_cpu_pct: 0, worker_rss_mb: 0,
      mem_used_gb: 2.1, mem_total_gb: 8.0, mem_used_pct: 26.3, load_1m: 0.42
    };
    if (data.engine && typeof data.engine === 'object') {
      data.engine.recent_decision_trail = {
        rows: [
          { pair: 'NBIS/USDT:USDT', state: 'BLOCKED', reason: 'FINAL_STOP_DISTANCE_INVALID (8.22% > 6.0%)', at: isoOffset(-12 * M) },
          { pair: 'AAPL/USDT:USDT', state: 'BLOCKED', reason: 'CATALYST_VETO_ACTIVE (MAJOR_CATALYST_BULLISH)', at: isoOffset(-24 * M) },
          { pair: 'MU/USDT:USDT', state: 'BLOCKED', reason: 'EARNINGS_WINDOW_24H_PROTECTION', at: isoOffset(-1.4 * H) },
          { pair: 'SOL/USDT:USDT', state: 'SKIPPED', reason: 'EMA200_ENTANGLED_COOLDOWN', at: isoOffset(-2.9 * H) },
          { pair: 'ETH/USDT:USDT', state: 'ADOPTED', price: 3284.50, stop: 3348.20, at: isoOffset(-4.8 * H) },
          { pair: 'XAU/USDT:USDT', state: 'ADOPTED', price: 2710.0, stop: 2665.0, at: isoOffset(-9.5 * H) }
        ]
      };
    }
    return data;
  }
  function simulatePreTradeCheck(rawBody) {
    var p = {};
    try { p = JSON.parse(rawBody || '{}'); } catch (e) {}
    var sym = String(p.symbol || '').toUpperCase().split('/')[0].replace(/USDT$/, '');
    var side = String(p.side || '').toUpperCase();
    var entry = Number(p.entry_price) || 0;
    var stop = Number(p.stop_price) || 0;
    var notional = Number(p.notional_usdt) || 0;
    var equity = Number(p.equity_usdt) || 1000;
    var isCrypto = /^(BTC|ETH|SOL|BNB|XRP|DOGE)$/.test(sym);
    var maxStop = isCrypto ? DEMO_RISK.max_stop_distance_crypto_pct : DEMO_RISK.max_stop_distance_equity_pct;
    var checks = [], blocked = [];
    function rec(rule, ok, code, detail) {
      checks.push({ rule: rule, passed: ok, code: code, detail: detail });
      if (!ok) blocked.push(code);
    }
    var stopPct = null;
    if (entry <= 0 || stop <= 0) {
      rec('STOP_LOSS_REQUIRED', false, 'STOP_PRICE_MISSING', 'Fail-Closed: positive entry_price and stop_price required');
    } else if ((side === 'LONG' && stop >= entry) || (side === 'SHORT' && stop <= entry)) {
      rec('STOP_LOSS_REQUIRED', false, 'STOP_DIRECTION_INVALID', side + ' stop ' + stop + ' invalid vs entry ' + entry);
    } else {
      stopPct = Math.abs(entry - stop) / entry * 100;
      rec('STOP_LOSS_REQUIRED', true, 'OK', 'stop distance ' + stopPct.toFixed(2) + '%');
    }
    if (stopPct != null) {
      if (stopPct > maxStop) rec('MAX_STOP_DISTANCE', false, 'FINAL_STOP_DISTANCE_INVALID', 'stop width ' + stopPct.toFixed(2) + '% exceeds ' + maxStop.toFixed(1) + '% ceiling');
      else rec('MAX_STOP_DISTANCE', true, 'OK', stopPct.toFixed(2) + '% <= ' + maxStop.toFixed(1) + '%');
    }
    if (stopPct != null && notional > 0 && equity > 0) {
      var lossPct = (notional * (stopPct / 100)) / equity * 100;
      if (lossPct > DEMO_RISK.max_loss_per_trade_pct * 1.05) rec('MAX_LOSS_PER_TRADE', false, 'TRADE_RISK_EXCEEDS_LIMIT', 'projected loss ' + lossPct.toFixed(2) + '% > ' + DEMO_RISK.max_loss_per_trade_pct.toFixed(2) + '%');
      else rec('MAX_LOSS_PER_TRADE', true, 'OK', 'projected loss ' + lossPct.toFixed(2) + '% <= ' + DEMO_RISK.max_loss_per_trade_pct.toFixed(2) + '%');
    }
    if (sym === 'MU') rec('EARNINGS_GUARD', false, 'EARNINGS_WINDOW_24H_PROTECTION', 'MU earnings in +14.0h (±24h window)');
    else rec('EARNINGS_GUARD', true, 'OK', 'no ±24h earnings conflict');
    if (sym === 'AAPL' && side === 'SHORT') rec('NEWS_CATALYST_VETO', false, 'CATALYST_VETO_ACTIVE', 'MAJOR_CATALYST_BULLISH: Micron-Apple $8.5B deal');
    else rec('NEWS_CATALYST_VETO', true, 'OK', 'no active counter-catalyst veto');
    return {
      schema: 'atlas_pre_trade_check_v1',
      request_id: 'ptc_demo_' + Math.random().toString(16).slice(2, 10),
      rule_version: 'atlas-pretrade-v1.3',
      checked_at: isoOffset(0),
      symbol: sym,
      side: side,
      allow: blocked.length === 0,
      decision: blocked.length === 0 ? 'ALLOW' : 'DENY',
      blocked_by: blocked,
      checks: checks,
      snapshot_mode: 'DEMO_STATIC'
    };
  }
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var method = (init && init.method || 'GET').toUpperCase();
    var path = url.split('?')[0];
    if (method === 'POST' && path === '/api/v1/pre-trade-check') {
      return Promise.resolve(jsonResponse(simulatePreTradeCheck(init && init.body), 200));
    }
    if (method !== 'GET' && path.indexOf('/api/') === 0) {
      return Promise.resolve(jsonResponse({
        error: 'Public static demo is read-only. Self-host Atlas Risk Cockpit locally to save Vault keys & Risk rules.'
      }, 400));
    }
    if (path === '/api/news-workbench') {
      return Promise.resolve(jsonResponse(buildEvergreenNews()));
    }
    if (path === '/api/settings/risk') {
      return Promise.resolve(jsonResponse(DEMO_RISK));
    }
    if (path === '/api/status') {
      return origFetch(MAP[path], { cache: 'no-store' })
        .then(function (r) { return r.json(); })
        .then(function (d) { return jsonResponse(enrichEvergreenStatus(d)); });
    }
    if (MAP[path]) {
      return origFetch(MAP[path], { cache: 'no-store' });
    }
    return origFetch(input, init);
  };
})();
