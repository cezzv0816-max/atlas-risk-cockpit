/* Atlas Risk Cockpit v1.5 (V5.1) — Strict-CSP Guided Demo Portal Prompt & Interactive Console Module Annotations.
   Covers Portal -> Main Desk (Steps 1-7 incl. Verification Ledger) -> Settings & Pre-Trade Gate (Steps 8-9).
   All styles live in terminal.css (zero <style> injection, zero inline style attributes). */
(function () {
  if (location.search.indexOf('shot=1') >= 0) return;
  var isDemoPath = location.pathname.indexOf('/demo') >= 0;
  var hasTourParam = location.search.indexOf('tour=1') >= 0;
  if (!isDemoPath && !hasTourParam) return;

  var isEn = false;
  try { isEn = localStorage.getItem('atlas_landing_lang') === 'en'; } catch (e) {}

  var STEPS = [
    {
      id: 'kpi',
      num: '1',
      sub: 'main',
      sel: '#kpi-row',
      shortZh: '全局风控态势', shortEn: 'Risk Telemetry',
      titleZh: '① 顶部全局风控态势栏', titleEn: '1. Global Risk Telemetry Bar',
      descZh: '一眼掌握引擎自愈状态、演示/实盘持仓与止损覆盖率（3/3）、全盘 31 合约顺势/逆滤分流、新闻催化 VETO 拦截计数，以及美股财报 ±24h 倒计时。',
      descEn: 'Monitor engine self-heal status, open positions & exchange stop coverage (3/3), 31-contract trend split, active news VETO count, and ±24h earnings countdown.',
      pinPos: 'tl', cardPref: 'bottom'
    },
    {
      id: 'radar',
      num: '2',
      sub: 'main',
      sel: 'aside.sidebar',
      shortZh: '31 合约实时雷达', shortEn: '31-Asset Radar',
      titleZh: '② 左侧 31 合约多资产雷达', titleEn: '2. 31-Contract Multi-Asset Radar',
      descZh: '统一监控加密、美股 AI 芯片与云算力、黄金与原油 31 标的（在线 Demo 实时同步币安永续公开行情）；按操作价值或波动异动排序，实时标出最临近 4h 触发线的合约。',
      descEn: 'Track 31 Crypto, US AI Semis/Cloud, Gold & Oil contracts with live Binance Futures public pricing. Sort by actionable value or volatility anomaly.',
      pinPos: 'tr', cardPref: 'right'
    },
    {
      id: 'pulse',
      num: '3',
      sub: 'main',
      sel: '#deriv-pulse-bar',
      shortZh: '衍生品脉冲 & 31全景', shortEn: 'Derivatives Pulse',
      titleZh: '③ 全盘 31 合约衍生品脉冲条 & 全景矩阵', titleEn: '3. 31-Contract Derivatives Pulse & Matrix',
      descZh: '实时筛选全盘资金费率、4h OI 异动与大户多空拥挤警报；点击「31全景 ▾」展开可排序对比矩阵，点击任意标的直跳主 K 线。',
      descEn: 'Filter funding rate spikes, 4h OI surges & top-trader crowding across 31 pairs. Open the sortable 31-pair drawer or click any chip to jump to its chart.',
      pinPos: 'tr', cardPref: 'bottom'
    },
    {
      id: 'kline',
      num: '4',
      sub: 'main',
      sel: '.desk-kline-card',
      shortZh: 'TradingView 实时主图', shortEn: 'Live TV Chart',
      titleZh: '④ TradingView 4.2.3 实时主 K 线', titleEn: '4. TradingView 4.2.3 Live Main Chart',
      descZh: '内联专业 K 线引擎（零外部 CDN，Demo 直连币安公开 320 根实盘 K 线），叠加 4h EMA200、触发线、入场价与止损线；按 M 键秒切机构极简纯黑终端。',
      descEn: 'Bundled TradingView engine (zero CDN, live 320-bar Binance public K-lines in Demo) with 4h EMA200, trigger rail, entry & stop lines. Press M for Obsidian Dark.',
      pinPos: 'tr', cardPref: 'left'
    },
    {
      id: 'bottom',
      num: '5',
      sub: 'main',
      sel: '.desk-bottom-row',
      shortZh: '治理栏 & 2×4风险簇', shortEn: 'Governance & 2×4 Matrix',
      titleZh: '⑤ 组合风控治理栏 & 2×4 风险簇矩阵', titleEn: '5. Portfolio Governance & 2×4 Risk Clusters',
      descZh: '顶部治理栏实时展示「哨兵 PASS」、QQQ 大盘体制、滚动 Beta 敞口帽与三灯防退化监控；下方 2×4 矩阵清晰监控 8 大跨资产同簇槽位限仓与静默原因。',
      descEn: 'Governance strip tracks Canary PASS, QQQ regime, rolling Beta caps & 3-light stability watch; below, the 2×4 matrix tracks slot caps across 8 risk clusters.',
      pinPos: 'tl', cardPref: 'top'
    },
    {
      id: 'right',
      num: '6',
      sub: 'main',
      sel: 'aside.right-panel',
      shortZh: 'SVG 多空仪 & 准入链', shortEn: 'SVG Gauge & Gates',
      titleZh: '⑥ CSP 安全纯 SVG 大户多空仪 & 5 项准入链', titleEn: '6. CSP-Safe SVG Ratio Gauge & 5-Gate Chain',
      descZh: '右栏集成零内联样式纯 SVG 大户多空比例仪、4 项衍生品硬指标、5 枚准入灯，以及同步官方排期的美股财报与宏观议息日程（FOMC / CPI / 非农）。',
      descEn: 'Right panel pairs a strict-CSP pure SVG top-trader long/short gauge with 4 derivatives metrics, 5-lamp admission strip & official macro/earnings calendar.',
      pinPos: 'tl', cardPref: 'left'
    },
    {
      id: 'verify',
      num: '7',
      sub: 'main',
      sel: '#nav-btn-verify',
      shortZh: '90天公开验证账本', shortEn: '90-Day Audit Ledger',
      titleZh: '⑦ 公开前向验证账本（真实预注册 · 非 Demo 数据）', titleEn: '7. Public Forward Verification Ledger (Real Audit)',
      descZh: '随时可点顶部「🛡️ 验证账本」查看 90 天冻结期真实预注册记录：不披露初始资金、不晒收益截图，锁定 8 层风控规则源码 SHA-256，双周如实公开纯收益率与哨兵健康率。',
      descEn: 'Click Audit Ledger anytime to inspect the real 90-day pre-registered freeze ledger: zero initial capital disclosed, canonical ruleset SHA-256 & bi-weekly pure-% tracking.',
      pinPos: 'bl', cardPref: 'bottom', isNavBtn: true
    },
    {
      id: 'ops-guard',
      num: '8',
      sub: 'settings',
      sel: '#card-ops-guard',
      shortZh: 'v1.5 禁新开 & 哨兵', shortEn: 'v1.5 Pause & Canary',
      titleZh: '⑧ v1.5 节假日一键禁新开 & 盘前只读哨兵', titleEn: '8. v1.5 Holiday Entry Pause & Pre-Flight Canary',
      descZh: '这是「⚙ 设置与门禁」页的运维护栏：左卡「第 8 层 entry_pause」可在节假日或薄盘时一键暂停全新开仓（不影响现有持仓止损）；右卡「盘前哨兵」只读自检三轨就绪度，零下单、不污染日志。',
      descEn: 'Inside Gate & Vault: Layer-8 entry_pause blocks brand-new entries during holidays/thin liquidity without touching open stops; Pre-Flight Canary probes all 3 tracks read-only.',
      pinPos: 'tl', cardPref: 'bottom'
    },
    {
      id: 'ptc-tester',
      num: '9',
      sub: 'settings',
      sel: '#card-ptc-tester',
      shortZh: '8 层下单前门禁实测', shortEn: 'Pre-Trade Gate Tester',
      titleZh: '⑨ 下单前 8 层风控演练台', titleEn: '9. 8-Layer Pre-Trade Gate Sandbox',
      descZh: '模拟你的量化机器人准备下单：已自动试跑 NBIS 宽止损单——红框用白话解释拦截原因，黑框是返回给程序的 JSON。点上方按钮可切「影子试跑 / AAPL 避雷 / BTC 放行」并验 SHA-256 链。',
      descEn: 'Simulate your bot before sending an order: read the plain-English red verdict box above the raw JSON, switch Shadow / VETO / Allow presets, or verify the SHA-256 audit chain.',
      pinPos: 'tl', cardPref: 'top'
    }
  ];

  var state = {
    dismissed: false,
    consoleTourStarted: false,
    annotationsOn: false,
    stepIdx: 0,
    cardOpen: true
  };

  var portalBar = null, dockCallout = null, dockBtnRef = null;
  var pinsLayer = null, spotRing = null, cardEl = null, reopenBtn = null;
  var pinEls = [];

  function getActiveSub() {
    var sSet = document.getElementById('sub-settings');
    if (sSet && sSet.classList.contains('active')) return 'settings';
    var sVfy = document.getElementById('sub-verify');
    if (sVfy && sVfy.classList.contains('active')) return 'verify';
    return 'main';
  }

  function removePortalUI() {
    if (portalBar) { portalBar.remove(); portalBar = null; }
    if (dockCallout) { dockCallout.remove(); dockCallout = null; }
    if (dockBtnRef) { dockBtnRef.classList.remove('atour-dock-ring'); dockBtnRef = null; }
  }

  function removeConsoleUI() {
    if (pinsLayer) { pinsLayer.remove(); pinsLayer = null; }
    if (spotRing) { spotRing.remove(); spotRing = null; }
    if (cardEl) { cardEl.remove(); cardEl = null; }
    pinEls = [];
  }

  function ensureReopenBtn() {
    if (reopenBtn) return;
    reopenBtn = document.createElement('button');
    reopenBtn.type = 'button';
    reopenBtn.className = 'atour-reopen';
    reopenBtn.textContent = isEn ? '📍 Module Annotations' : '📍 开启功能标注';
    reopenBtn.addEventListener('click', function () {
      state.dismissed = false;
      var appView = document.getElementById('view-app');
      if (appView && appView.classList.contains('active')) {
        var activeSub = getActiveSub();
        var startIdx = activeSub === 'settings' ? 7 : 0;
        startConsoleAnnotations(startIdx, true);
      } else {
        showPortalPrompt();
      }
    });
    document.body.appendChild(reopenBtn);
  }

  function positionDockCallout() {
    if (!dockCallout) return;
    var btn = document.querySelector('.pdock-go');
    if (!btn) return;
    var r = btn.getBoundingClientRect();
    if (r.width <= 0) return;
    dockCallout.style.left = (r.left + r.width / 2) + 'px';
    dockCallout.style.top = Math.max(12, r.top - 42) + 'px';
  }

  function showPortalPrompt() {
    if (state.dismissed) return;
    var portalView = document.getElementById('view-portal');
    if (!portalView || !portalView.classList.contains('active')) return;
    var ack = document.getElementById('ack-mask');
    if (ack && !ack.hidden) return;
    removePortalUI();

    portalBar = document.createElement('div');
    portalBar.className = 'atour-portal-bar';
    portalBar.innerHTML =
      '<span class="atour-step-tag">' + (isEn ? 'STEP 1/2 · PORTAL' : '导览 1/2 · 空间引导页') + '</span>' +
      '<div class="atour-portal-txt">' + (isEn
        ? '<strong>Welcome to Atlas v1.5 (V5.1) Live Demo.</strong> Preview live 31-pair star nodes or enter the Console for the 9-step walkthrough (including Audit Ledger & Pre-Trade Gate Tester).'
        : '<strong>欢迎体验 Atlas v1.5 (V5.1) 在线演示。</strong>可先点周围星图节点预览 31 合约实时行情与催化，或进入控制台开启「9 步全模块标注」（含验证账本与下单前风控演练台）。') + '</div>' +
      '<button type="button" class="atour-btn primary" id="atour-go-console">' + (isEn ? 'Enter Console + Walkthrough →' : '进入控制台并开启标注 →') + '</button>' +
      '<button type="button" class="atour-btn" id="atour-skip">' + (isEn ? 'Skip' : '跳过') + '</button>';
    document.body.appendChild(portalBar);

    var dockBtn = document.querySelector('.pdock-go');
    if (dockBtn) {
      dockBtnRef = dockBtn;
      dockBtn.classList.add('atour-dock-ring');
      dockCallout = document.createElement('div');
      dockCallout.className = 'atour-dock-callout';
      dockCallout.textContent = isEn ? 'Click here to enter Risk Console' : '点此进入主控制台 · 查看 9 步模块标注';
      document.body.appendChild(dockCallout);
      positionDockCallout();
    }

    document.getElementById('atour-go-console').addEventListener('click', function () {
      removePortalUI();
      if (window.ATLAS_V4 && window.ATLAS_V4.enterConsole) {
        window.ATLAS_V4.enterConsole('main');
      } else {
        var b = document.querySelector('.pdock-go');
        if (b) b.click();
      }
      setTimeout(function () { startConsoleAnnotations(0, true); }, 550);
    });
    document.getElementById('atour-skip').addEventListener('click', function () {
      state.dismissed = true;
      removePortalUI();
      ensureReopenBtn();
    });
  }

  function layoutConsoleAnnotations() {
    if (!state.annotationsOn) return;
    var appView = document.getElementById('view-app');
    if (!appView || !appView.classList.contains('active')) {
      removeConsoleUI();
      return;
    }
    var activeSub = getActiveSub();

    STEPS.forEach(function (st, idx) {
      var pin = pinEls[idx];
      if (!pin) return;
      var target = document.querySelector(st.sel);
      if (!target || st.sub !== activeSub) {
        pin.style.display = 'none';
        return;
      }
      var r = target.getBoundingClientRect();
      if (r.width < 10 || r.height < 10 || r.bottom < 0 || r.top > window.innerHeight) {
        pin.style.display = 'none';
        return;
      }
      pin.style.display = 'inline-flex';
      pin.classList.toggle('active', state.cardOpen && idx === state.stepIdx);
      var left = r.left + 14, top = r.top - 12;
      if (st.pinPos === 'tr') { left = Math.max(12, r.right - pin.offsetWidth - 14); }
      if (st.id === 'pulse') { top = Math.max(4, r.top - 22); }
      if (st.id === 'kline') { left = r.left + Math.min(240, Math.max(120, r.width * 0.28)); }
      if (st.isNavBtn) { top = Math.max(4, r.top - 8); left = Math.max(12, r.left - 4); }
      left = Math.min(window.innerWidth - pin.offsetWidth - 12, Math.max(10, left));
      top = Math.min(window.innerHeight - 36, Math.max(4, top));
      pin.style.left = left + 'px';
      pin.style.top = top + 'px';
    });

    var cur = STEPS[state.stepIdx];
    var curEl = cur ? document.querySelector(cur.sel) : null;
    var spotlightActive = !!(spotRing && cardEl && state.cardOpen && cur && curEl && cur.sub === activeSub);
    if (pinsLayer) pinsLayer.classList.toggle('spotlight-on', spotlightActive);
    if (spotlightActive) {
      var cr = curEl.getBoundingClientRect();
      var pad = 5;
      var minTop = cur.isNavBtn ? 3 : 56;
      var sl = Math.max(3, cr.left - pad);
      var stTop = Math.max(minTop, cr.top - pad);
      var rawBottom = Math.min(window.innerHeight - 4, cr.bottom + pad);
      var sw = Math.min(window.innerWidth - sl - 3, cr.width + pad * 2);
      var sh = Math.max(24, rawBottom - stTop);
      spotRing.style.display = 'block';
      spotRing.style.left = sl + 'px';
      spotRing.style.top = stTop + 'px';
      spotRing.style.width = sw + 'px';
      spotRing.style.height = sh + 'px';

      cardEl.style.display = 'block';
      var cw = cardEl.offsetWidth || 372;
      var ch = cardEl.offsetHeight || 200;
      var cx = cr.left + 16, cy = cr.bottom + 18;
      if (cur.cardPref === 'right' && cr.right + cw + 24 < window.innerWidth) {
        cx = cr.right + 18; cy = Math.max(72, cr.top + 12);
      } else if (cur.cardPref === 'left' && cr.left - cw - 24 > 0) {
        cx = cr.left - cw - 18; cy = Math.max(72, cr.top + 20);
      } else if (cur.cardPref === 'top') {
        if (stTop - ch - 16 >= 60) {
          cx = Math.min(window.innerWidth - cw - 16, Math.max(16, cr.left + (cr.width - cw) / 2));
          cy = stTop - ch - 14;
        } else if (rawBottom + ch + 18 <= window.innerHeight) {
          cx = Math.min(window.innerWidth - cw - 16, Math.max(16, cr.left + (cr.width - cw) / 2));
          cy = rawBottom + 14;
        } else {
          cx = window.innerWidth - cw - 18;
          cy = 64;
        }
      } else {
        cx = Math.min(window.innerWidth - cw - 16, Math.max(16, cr.left + (cr.width - cw) / 2));
        cy = rawBottom + 16;
        if (cy + ch > window.innerHeight - 14) {
          if (stTop - ch - 16 >= 60) cy = stTop - ch - 14;
          else cy = Math.max(66, window.innerHeight - ch - 16);
        }
      }
      cardEl.style.left = Math.max(12, Math.min(window.innerWidth - cw - 12, cx)) + 'px';
      cardEl.style.top = Math.max(62, Math.min(window.innerHeight - ch - 12, cy)) + 'px';
    } else {
      if (spotRing) spotRing.style.display = 'none';
      if (cardEl) cardEl.style.display = 'none';
    }
  }

  function renderTourCard() {
    if (!cardEl) return;
    var st = STEPS[state.stepIdx];
    var isLast = state.stepIdx === STEPS.length - 1;
    var nextLabel = isLast
      ? (isEn ? 'Start Testing ✓' : '开始自由试测 ✓')
      : (st.id === 'verify'
          ? (isEn ? 'Enter Gate & Vault →' : '进入设置与门禁 →')
          : (isEn ? 'Next Module →' : '下一模块 →'));
    cardEl.innerHTML =
      '<div class="atour-card-top"><h4>' + (isEn ? st.titleEn : st.titleZh) + '</h4>' +
      '<span class="atour-card-step">' + (state.stepIdx + 1) + ' / ' + STEPS.length + '</span></div>' +
      '<p>' + (isEn ? st.descEn : st.descZh) + '</p>' +
      '<div class="atour-card-foot">' +
        '<div class="atour-card-btns">' +
          '<button type="button" class="atour-btn" id="atour-prev"' + (state.stepIdx === 0 ? ' disabled' : '') + '>' + (isEn ? 'Prev' : '上一项') + '</button>' +
          '<button type="button" class="atour-btn primary" id="atour-next">' + nextLabel + '</button>' +
        '</div>' +
        '<div class="atour-card-btns">' +
          '<button type="button" class="atour-btn" id="atour-pins-only">' + (isEn ? 'Pins Only' : '仅留气泡') + '</button>' +
          '<button type="button" class="atour-btn" id="atour-close">' + (isEn ? 'Close' : '关闭') + '</button>' +
        '</div>' +
      '</div>';

    document.getElementById('atour-prev').addEventListener('click', function () {
      if (state.stepIdx > 0) selectStep(state.stepIdx - 1);
    });
    document.getElementById('atour-next').addEventListener('click', function () {
      if (isLast) {
        closeAnnotations();
      } else {
        selectStep(state.stepIdx + 1);
      }
    });
    document.getElementById('atour-pins-only').addEventListener('click', function () {
      state.cardOpen = false;
      layoutConsoleAnnotations();
    });
    document.getElementById('atour-close').addEventListener('click', closeAnnotations);
  }

  function selectStep(idx) {
    state.stepIdx = Math.max(0, Math.min(STEPS.length - 1, idx));
    state.cardOpen = true;
    var st = STEPS[state.stepIdx];
    var activeSub = getActiveSub();
    if (st.sub === 'settings' && activeSub !== 'settings') {
      var setBtn = document.getElementById('nav-btn-settings');
      if (setBtn) setBtn.click();
    } else if (st.sub === 'main' && activeSub !== 'main') {
      var deskBtn = document.getElementById('nav-btn-desk');
      if (deskBtn) deskBtn.click();
    }

    renderTourCard();

    setTimeout(function () {
      if (st.id === 'ptc-tester') {
        var hbox = document.getElementById('ptc-human-box');
        if (hbox && hbox.hidden) {
          var presetBtn = document.querySelector('[data-ptc-preset="nbis-enforce"]');
          if (presetBtn) presetBtn.click();
        }
      }
      var el = document.querySelector(st.sel);
      var av = document.getElementById('view-app');
      if (el && st.id === 'bottom') {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (el && st.id === 'ops-guard') {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (el && st.id === 'ptc-tester') {
        setTimeout(function () {
          el.scrollIntoView({ behavior: 'smooth', block: 'end' });
          setTimeout(layoutConsoleAnnotations, 220);
        }, 120);
      } else if (st.id === 'kpi' || st.id === 'verify') {
        if (av) av.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setTimeout(layoutConsoleAnnotations, 160);
      setTimeout(layoutConsoleAnnotations, 420);
    }, 60);
  }

  function closeAnnotations() {
    state.annotationsOn = false;
    state.dismissed = true;
    removeConsoleUI();
    ensureReopenBtn();
  }

  function startConsoleAnnotations(stepIdx, openCard) {
    removePortalUI();
    removeConsoleUI();
    if (reopenBtn) { reopenBtn.remove(); reopenBtn = null; }
    state.consoleTourStarted = true;
    state.annotationsOn = true;
    state.stepIdx = stepIdx || 0;
    state.cardOpen = openCard !== false;

    spotRing = document.createElement('div');
    spotRing.className = 'atour-spot-ring';
    document.body.appendChild(spotRing);

    pinsLayer = document.createElement('div');
    pinsLayer.className = 'atour-pins-layer';
    pinEls = STEPS.map(function (st, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'atour-pin';
      b.innerHTML = '<i>' + st.num + '</i><span>' + (isEn ? st.shortEn : st.shortZh) + '</span>';
      b.addEventListener('click', function () { selectStep(idx); });
      pinsLayer.appendChild(b);
      return b;
    });
    document.body.appendChild(pinsLayer);

    cardEl = document.createElement('div');
    cardEl.className = 'atour-card';
    document.body.appendChild(cardEl);

    selectStep(state.stepIdx);
  }

  /* Observe view & subpage switches + modal dismissal */
  function syncTourLifecycle() {
    var portalView = document.getElementById('view-portal');
    var appView = document.getElementById('view-app');
    if (appView && appView.classList.contains('active')) {
      removePortalUI();
      if (!state.consoleTourStarted && !state.dismissed) {
        setTimeout(function () { startConsoleAnnotations(0, true); }, 550);
      } else if (state.annotationsOn) {
        layoutConsoleAnnotations();
      } else {
        ensureReopenBtn();
      }
    } else if (portalView && portalView.classList.contains('active')) {
      removeConsoleUI();
      if (!state.dismissed) showPortalPrompt();
    }
  }

  function init() {
    var appView = document.getElementById('view-app');
    var portalView = document.getElementById('view-portal');
    var ackMask = document.getElementById('ack-mask');
    var mo = new MutationObserver(syncTourLifecycle);
    if (appView) mo.observe(appView, { attributes: true, attributeFilter: ['class'] });
    if (portalView) mo.observe(portalView, { attributes: true, attributeFilter: ['class'] });
    if (ackMask) mo.observe(ackMask, { attributes: true, attributeFilter: ['hidden'] });
    ['sub-main', 'sub-settings', 'sub-verify'].forEach(function (sid) {
      var subEl = document.getElementById(sid);
      if (subEl) mo.observe(subEl, { attributes: true, attributeFilter: ['class'] });
    });
    if (appView) appView.addEventListener('scroll', layoutConsoleAnnotations, { passive: true });
    window.addEventListener('resize', function () {
      positionDockCallout();
      layoutConsoleAnnotations();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && state.annotationsOn) closeAnnotations();
    });
    window.addEventListener('atlas:lang-change', function (ev) {
      isEn = !!(ev && ev.detail && ev.detail.lang === 'en');
      if (reopenBtn) reopenBtn.textContent = isEn ? '📍 Module Annotations' : '📍 开启功能标注';
      if (pinEls.length) {
        pinEls.forEach(function (b, idx) {
          var st = STEPS[idx];
          if (st) b.innerHTML = '<i>' + st.num + '</i><span>' + (isEn ? st.shortEn : st.shortZh) + '</span>';
        });
      }
      if (state.annotationsOn && cardEl) {
        renderTourCard();
        layoutConsoleAnnotations();
      } else if (portalBar) {
        showPortalPrompt();
      }
    });
    setTimeout(syncTourLifecycle, 450);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
