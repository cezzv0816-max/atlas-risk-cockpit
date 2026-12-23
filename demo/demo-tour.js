/* Atlas Risk Cockpit v1.4 (V5.0) — Strict-CSP Guided Demo Portal Prompt & Interactive Console Module Annotations.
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
      sel: '#kpi-row',
      shortZh: '全局风控态势', shortEn: 'Risk Telemetry',
      titleZh: '① 顶部全局风控态势栏', titleEn: '1. Global Risk Telemetry Bar',
      descZh: '一眼掌握引擎自愈状态、只读实盘持仓与止损覆盖率（3/3）、全盘 31 合约顺势/逆滤分流、新闻催化 VETO 拦截计数，以及美股财报 ±24h 倒计时。',
      descEn: 'Monitor engine heartbeat, read-only open positions & exchange stop coverage (3/3), 31-contract trend split, active news VETO gates, and ±24h earnings countdown.',
      pinPos: 'tl', cardPref: 'bottom'
    },
    {
      id: 'radar',
      num: '2',
      sel: 'aside.sidebar',
      shortZh: '31 合约实时雷达', shortEn: '31-Asset Radar',
      titleZh: '② 左侧 31 合约多资产雷达', titleEn: '2. 31-Contract Multi-Asset Radar',
      descZh: '统一监控加密、美股 AI 芯片与云算力、黄金与原油 31 标的；支持按操作价值或波动异动排序，实时标出最临近 4h 触发线的合约。',
      descEn: 'Track 31 Crypto, US AI Semis/Cloud, Gold & Oil contracts. Sort by actionable value or volatility anomaly — pulsing badges mark symbols nearest 4h triggers.',
      pinPos: 'tr', cardPref: 'right'
    },
    {
      id: 'pulse',
      num: '3',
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
      sel: '.desk-kline-card',
      shortZh: 'TradingView 主图', shortEn: 'TradingView Chart',
      titleZh: '④ TradingView 4.2.3 互动主 K 线', titleEn: '4. TradingView 4.2.3 Main Chart',
      descZh: '内联专业 K 线引擎（零外部 CDN），直接叠加 4h EMA200、触发线、入场价与交易所实盘硬止损线；按 M 键秒切机构极简纯黑终端。',
      descEn: 'Bundled TradingView engine (zero CDN) with 4h EMA200, trigger rail, entry price & verified exchange stop lines. Press M for Institutional Obsidian Dark.',
      pinPos: 'tr', cardPref: 'left'
    },
    {
      id: 'bottom',
      num: '5',
      sel: '.desk-bottom-row',
      shortZh: '治理栏 & 2×4风险簇', shortEn: 'Governance & 2×4 Matrix',
      titleZh: '⑤ 组合风控治理栏 & 2×4 风险簇矩阵', titleEn: '5. Portfolio Governance & 2×4 Risk Clusters',
      descZh: '顶部治理栏实时展示 QQQ 大盘体制、滚动 Beta 敞口帽与三灯防退化监控；下方 2×4 矩阵清晰监控 8 大跨资产同簇槽位限仓与静默原因。',
      descEn: 'Top governance pills track QQQ regime, rolling Beta caps & 3-light stability watch; below, the 2×4 matrix monitors slot utilization across 8 correlated risk clusters.',
      pinPos: 'tl', cardPref: 'top'
    },
    {
      id: 'right',
      num: '6',
      sel: 'aside.right-panel',
      shortZh: 'SVG 多空仪 & 准入链', shortEn: 'SVG Gauge & Gates',
      titleZh: '⑥ CSP 安全纯 SVG 大户多空仪 & 5 项准入链', titleEn: '6. CSP-Safe SVG Ratio Gauge & 5-Gate Chain',
      descZh: '右栏集成零内联样式纯 SVG 大户多空比例仪、4 项衍生品硬指标与 5 枚准入灯，紧凑呈现单合约风控全景与财报日程。',
      descEn: 'Right panel pairs a strict-CSP pure SVG top-trader long/short ratio gauge with 4 tabular derivatives metrics, 5-lamp admission strip & earnings calendar.',
      pinPos: 'tl', cardPref: 'left'
    },
    {
      id: 'settings',
      num: '7',
      sel: '#nav-btn-settings',
      shortZh: 'v1.4 门禁 & 影子模式', shortEn: 'v1.4 Shadow/Enforce Gate',
      titleZh: '⑦ v1.4 门禁压测（Shadow / Enforce）& 哈希链验真', titleEn: '7. v1.4 Pre-Trade Gate & Audit Chain Verify',
      descZh: '点击顶部「⚙ 设置与门禁」即可一键测试 v1.4 enforce / shadow 双模式、查看结构化 violations 拒绝枚举，并校验 SHA-256 防篡改审计链。',
      descEn: 'Click Settings & Gate to run one-click enforce/shadow checks, inspect structured violations, and verify the tamper-evident SHA-256 audit chain.',
      pinPos: 'bl', cardPref: 'bottom', isSettingsBtn: true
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
        startConsoleAnnotations(0, true);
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
        ? '<strong>Welcome to Atlas v1.4 (V5.0) Demo.</strong> Click any star node to preview telemetry, or enter the Console with interactive module annotations.'
        : '<strong>欢迎体验 Atlas v1.4 (V5.0) 在线演示。</strong>可先点周围星图节点预览全盘行情与催化，或直接进入主控制台开启「全模块功能标注」。') + '</div>' +
      '<button type="button" class="atour-btn primary" id="atour-go-console">' + (isEn ? 'Enter Console + Annotations →' : '进入控制台并开启标注 →') + '</button>' +
      '<button type="button" class="atour-btn" id="atour-skip">' + (isEn ? 'Skip' : '跳过') + '</button>';
    document.body.appendChild(portalBar);

    var dockBtn = document.querySelector('.pdock-go');
    if (dockBtn) {
      dockBtnRef = dockBtn;
      dockBtn.classList.add('atour-dock-ring');
      dockCallout = document.createElement('div');
      dockCallout.className = 'atour-dock-callout';
      dockCallout.textContent = isEn ? 'Click here to enter Risk Console' : '点此进入主控制台 · 查看各模块标注';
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
    var subMain = document.getElementById('sub-main');
    var inMain = !subMain || subMain.classList.contains('active');

    STEPS.forEach(function (st, idx) {
      var pin = pinEls[idx];
      if (!pin) return;
      var target = document.querySelector(st.sel);
      if (!target || (!inMain && !st.isSettingsBtn)) {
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
      if (st.isSettingsBtn) { top = Math.max(4, r.top - 8); left = Math.max(12, r.left - 4); }
      left = Math.min(window.innerWidth - pin.offsetWidth - 12, Math.max(10, left));
      top = Math.min(window.innerHeight - 36, Math.max(4, top));
      pin.style.left = left + 'px';
      pin.style.top = top + 'px';
    });

    var cur = STEPS[state.stepIdx];
    var curEl = cur ? document.querySelector(cur.sel) : null;
    var spotlightActive = !!(spotRing && cardEl && state.cardOpen && curEl && (inMain || cur.isSettingsBtn));
    if (pinsLayer) pinsLayer.classList.toggle('spotlight-on', spotlightActive);
    if (spotlightActive) {
      var cr = curEl.getBoundingClientRect();
      var pad = 5;
      var sl = Math.max(3, cr.left - pad);
      var stTop = Math.max(3, cr.top - pad);
      var sw = Math.min(window.innerWidth - sl - 3, cr.width + pad * 2);
      var sh = Math.min(window.innerHeight - stTop - 3, cr.height + pad * 2);
      spotRing.style.display = 'block';
      spotRing.style.left = sl + 'px';
      spotRing.style.top = stTop + 'px';
      spotRing.style.width = sw + 'px';
      spotRing.style.height = sh + 'px';

      cardEl.style.display = 'block';
      var cw = cardEl.offsetWidth || 360;
      var ch = cardEl.offsetHeight || 190;
      var cx = cr.left + 16, cy = cr.bottom + 18;
      if (cur.cardPref === 'right' && cr.right + cw + 24 < window.innerWidth) {
        cx = cr.right + 18; cy = Math.max(72, cr.top + 12);
      } else if (cur.cardPref === 'left' && cr.left - cw - 24 > 0) {
        cx = cr.left - cw - 18; cy = Math.max(72, cr.top + 20);
      } else if (cur.cardPref === 'top' && cr.top - ch - 20 > 64) {
        cx = Math.min(window.innerWidth - cw - 16, Math.max(16, cr.left + 12));
        cy = cr.top - ch - 18;
      } else {
        cx = Math.min(window.innerWidth - cw - 16, Math.max(16, cr.left + (cr.width - cw) / 2));
        cy = cr.bottom + 18;
        if (cy + ch > window.innerHeight - 16) cy = Math.max(72, window.innerHeight - ch - 20);
      }
      cardEl.style.left = Math.max(12, Math.min(window.innerWidth - cw - 12, cx)) + 'px';
      cardEl.style.top = Math.max(66, Math.min(window.innerHeight - ch - 12, cy)) + 'px';
    } else {
      if (spotRing) spotRing.style.display = 'none';
      if (cardEl) cardEl.style.display = 'none';
    }
  }

  function renderTourCard() {
    if (!cardEl) return;
    var st = STEPS[state.stepIdx];
    var isLast = state.stepIdx === STEPS.length - 1;
    cardEl.innerHTML =
      '<div class="atour-card-top"><h4>' + (isEn ? st.titleEn : st.titleZh) + '</h4>' +
      '<span class="atour-card-step">' + (state.stepIdx + 1) + ' / ' + STEPS.length + '</span></div>' +
      '<p>' + (isEn ? st.descEn : st.descZh) + '</p>' +
      '<div class="atour-card-foot">' +
        '<div class="atour-card-btns">' +
          '<button type="button" class="atour-btn" id="atour-prev"' + (state.stepIdx === 0 ? ' disabled' : '') + '>' + (isEn ? 'Prev' : '上一项') + '</button>' +
          '<button type="button" class="atour-btn primary" id="atour-next">' + (isLast ? (isEn ? 'Open Gate Tester →' : '前往门禁压测 →') : (isEn ? 'Next Module →' : '下一模块 →')) + '</button>' +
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
        var setBtn = document.getElementById('nav-btn-settings');
        if (setBtn) setBtn.click();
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
    var el = document.querySelector(st.sel);
    if (el && st.id === 'bottom') {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (st.id === 'kpi' || st.id === 'settings') {
      var av = document.getElementById('view-app');
      if (av) av.scrollTo({ top: 0, behavior: 'smooth' });
    }
    renderTourCard();
    setTimeout(layoutConsoleAnnotations, 120);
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

    renderTourCard();
    layoutConsoleAnnotations();
    setTimeout(layoutConsoleAnnotations, 280);
  }

  /* Observe view switches & modal dismissal */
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
