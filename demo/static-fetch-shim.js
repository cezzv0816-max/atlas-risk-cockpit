/* Static GitHub Pages evergreen fetch adapter (v1.4 · V5.0): maps /api/* to ./api/*.json,
   enriches evergreen timestamps, and simulates v1.4 POST /api/v1/pre-trade-check (enforce/shadow + violations + hash-chain verify) locally. */
(function () {
  var origFetch = window.fetch.bind(window);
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

  function isoOffset(msDelta) {
    return new Date(Date.now() + msDelta).toISOString();
  }
  function pseudoSha256(str) {
    /* Deterministic lightweight 64-hex digest for static browser demo audit preview */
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
  function buildEvergreenNews() {
    var H = 3600000, M = 60000, D = 86400000;
    return {
      schema: 'atlas_news_workbench_v1',
      status: 'AVAILABLE',
      checked_at: isoOffset(0),
      display_only: true,
      counts: { pass_: 24, watch: 4, veto: 1, confirmed: 22, partial: 2 },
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
          mappings: [{ symbol: 'NVDA', pair: 'NVDA/USDT:USDT' }, { symbol: 'AVGO', pair: 'AVGO/USDT:USDT' }, { symbol: 'MRVL', pair: 'MRVL/USDT:USDT' }]
        },
        {
          event_id: 'demo-btc-5',
          use_state: 'CURRENT_RESEARCH_CANDIDATE',
          title: 'ETH Perpetual Funding Turns Deeply Negative After Leverage Flush',
          records: [{ source: 'jin10_news', title: 'ETH 永续资金费率转负并伴随 4h OI 快速出清，加密衍生品硬门禁自动拦空', published_at: isoOffset(-4.5 * H), status: 'partial' }],
          mappings: [{ symbol: 'ETH', pair: 'ETH/USDT:USDT' }, { symbol: 'BTC', pair: 'BTC/USDT:USDT' }, { symbol: 'SOL', pair: 'SOL/USDT:USDT' }]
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
    data.release = { release: 'atlas-risk-cockpit-v1.5', release_tag: 'v1.5.0' };
    data.entry_pause = getDemoEntryPause();
    data.preflight_canary = getDemoCanary();
    data.catalyst_veto = {
      active: {
        'AAPL/USDT:USDT': {
          verdict: 'MAJOR_CATALYST_BULLISH',
          until: isoOffset(10 * H),
          summary_zh: '半导体供应链 85 亿美元本土协议落地 · 自动拦截逆新闻做空',
          headline: 'Semiconductor supply pact lifts Apple hardware outlook'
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
          { pair: 'ETH/USDT:USDT', state: 'BLOCKED', reason: 'CRYPTO_FUNDING_CROWDED_SHORT_BLOCKED (-0.042%)', at: isoOffset(-42 * M) },
          { pair: 'MU/USDT:USDT', state: 'BLOCKED', reason: 'EARNINGS_WINDOW_24H_PROTECTION', at: isoOffset(-1.4 * H) },
          { pair: 'SOL/USDT:USDT', state: 'SKIPPED', reason: 'EMA200_ENTANGLED_COOLDOWN', at: isoOffset(-2.9 * H) },
          { pair: 'XAU/USDT:USDT', state: 'ADOPTED', price: 2710.0, stop: 2665.0, at: isoOffset(-9.5 * H) }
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
      snapshot_mode: 'DEMO_STATIC',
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
    var path = url.split('?')[0];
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
        mode: 'DEMO_STATIC'
      }, 200));
    }
    if (method === 'GET' && path === '/api/v1/pre-trade-check/history') {
      return Promise.resolve(jsonResponse({
        schema: 'atlas_pre_trade_history_v1',
        count: demoAuditRows.length,
        rows: demoAuditRows.slice().reverse()
      }, 200));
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
