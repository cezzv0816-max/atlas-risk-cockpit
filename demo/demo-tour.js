/* Atlas Risk Cockpit V4.9.6 — Guided Demo Portal Prompt & Interactive Console Module Annotations.
   Activates automatically on /demo/ or when ?tour=1 is present (never intrudes on normal live sessions). */
(function () {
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
      descZh: '一眼掌握引擎自愈状态、只读实盘持仓与止损覆盖率（3/3）、全盘顺势/逆滤分流、新闻催化 VETO 拦截计数，以及美股财报 ±24h 倒计时。',
      descEn: 'Monitor engine heartbeat, read-only open positions & exchange stop coverage (3/3), trend vs. blocked counts, active news VETO gates, and ±24h earnings countdown.',
      pinPos: 'tl', cardPref: 'bottom'
    },
    {
      id: 'radar',
      num: '2',
      sel: 'aside.sidebar',
      shortZh: '多资产实时雷达', shortEn: 'Asset Radar',
      titleZh: '② 左侧多资产实时雷达', titleEn: '2. Multi-Asset Opportunity Radar',
      descZh: '统一监控加密、美股、黄金与原油 26+ 标的；一键按「操作价值」或「异常波动」排序，绿色/红色脉冲点实时标出最临近 4h 触发线的合约。',
      descEn: 'Track 26+ Crypto, US Equities, Gold & Oil contracts. Sort by Actionable Value or Volatility Anomaly — pulsing badges mark symbols closest to 4h triggers.',
      pinPos: 'tr', cardPref: 'right'
    },
    {
      id: 'pulse',
      num: '3',
      sel: '#news-headline-span',
      shortZh: '双条催化脉冲带', shortEn: 'Catalyst Pulse',
      titleZh: '③ 双条催化脉冲 & 异动归因', titleEn: '3. Dual Catalyst Pulse Ribbon',
      descZh: '按 15m 滚动捕捉全市场 4h 涨跌幅异动并自动匹配对应新闻，顶部双条轮播实时标明利多 / 利空与 VETO 否决状态，无需点开合约即可秒辨催化。',
      descEn: 'Detects rolling 4h moves every 15m and pairs sudden spikes with matched headlines — see bullish/bearish catalysts and active VETO blocks without clicking in.',
      pinPos: 'tr', cardPref: 'bottom'
    },
    {
      id: 'kline',
      num: '4',
      sel: '.desk-kline-card',
      shortZh: 'TradingView 主图', shortEn: 'TradingView Chart',
      titleZh: '④ TradingView 4.2.3 互动主 K 线', titleEn: '4. TradingView 4.2.3 Main Chart',
      descZh: '内联专业 K 线引擎（零外部 CDN），支持滚轮缩放与十字光标 OHLC，直接叠加 4h EMA200、触发线、入场价与交易所实盘硬止损线；按 M 键秒切极简暗黑。',
      descEn: 'Bundled TradingView engine (zero CDN) with smooth zoom, OHLC crosshair, 4h EMA200, trigger rail, entry price & verified exchange stop lines. Press M for Minimal Dark.',
      pinPos: 'tr', cardPref: 'left'
    },
    {
      id: 'bottom',
      num: '5',
      sel: '.desk-bottom-row',
      shortZh: '基准对照 & 6板块', shortEn: 'Index & 6 Sectors',
      titleZh: '⑤ 大盘基准对照 & 6 大板块静默概览', titleEn: '5. Index Benchmark & 6-Sector Map',
      descZh: '左侧随时切换 QQQ / SPY / BTC 参照大盘风向；右侧直观解释黄金、原油、加密、芯片、大科技与 AI 前沿 6 大板块当前持仓或静默原因。',
      descEn: 'Compare QQQ / SPY / BTC market regime on the left, and inspect why each of the 6 asset sectors is holding or staying flat on the right.',
      pinPos: 'tl', cardPref: 'top'
    },
    {
      id: 'right',
      num: '6',
      sel: 'aside.right-panel',
      shortZh: '持仓与 5 项准入链', shortEn: 'Positions & Gates',
      titleZh: '⑥ 实盘持仓、止损核验与准入链', titleEn: '6. Live Positions & 5-Gate Chain',
      descZh: '实时列出每笔在仓盈亏与交易所硬止损价格，下方 5 枚准入灯逐项显示箱体 / EMA200 / 反抽 / 美股时段 / 催化门禁状态，并附财报与宏观日程。',
      descEn: 'Verifies live PnL and hard exchange stop prices, displays the 5-step admission chain (Channel / EMA200 / Pullback / US Session / Catalyst), plus upcoming earnings.',
      pinPos: 'tl', cardPref: 'left'
    },
    {
      id: 'settings',
      num: '7',
      sel: '#nav-btn-settings',
      shortZh: 'Pre-Trade 门禁压测', shortEn: 'Pre-Trade Gate',
      titleZh: '⑦ 设置与门禁压测 & 下滑情报复盘', titleEn: '7. Pre-Trade Gate Tester & Review',
      descZh: '点击顶部「⚙ 设置与门禁」即可在线实测本地 7 层 POST /api/v1/pre-trade-check（模拟 NBIS 宽止损拒绝 / AAPL 新闻 VETO）；或在当前页直接下滑查看纯比例资金曲线复盘。',
      descEn: 'Click Settings & Gate in the top bar to test POST /api/v1/pre-trade-check live (NBIS wide stop / AAPL news VETO), or scroll down for AI attribution & pure-% equity curve.',
      pinPos: 'bl', cardPref: 'bottom', isSettingsBtn: true
    }
  ];

  var CSS = [
    '.atour-portal-bar{position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:120;display:flex;align-items:center;gap:14px;max-width:min(820px,94vw);padding:11px 16px;border-radius:12px;background:rgba(12,17,28,.9);border:1px solid rgba(230,201,137,.46);backdrop-filter:blur(16px);box-shadow:0 18px 48px rgba(0,0,0,.62),0 0 0 1px rgba(255,255,255,.05) inset;color:#eef3fb;font-size:13px;line-height:1.45;}',
    '.atour-step-tag{flex-shrink:0;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;color:#0a0d14;background:#e6c989;}',
    '.atour-portal-txt{flex:1;color:rgba(232,240,252,.9);}',
    '.atour-portal-txt strong{color:#fff;}',
    '.atour-btn{flex-shrink:0;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#eef3fb;padding:7px 13px;border-radius:8px;font-size:12.5px;font-weight:600;cursor:pointer;white-space:nowrap;transition:all .15s ease;}',
    '.atour-btn:hover{background:rgba(255,255,255,.13);}',
    '.atour-btn.primary{border-color:rgba(230,201,137,.6);background:linear-gradient(135deg,#efd89e,#c9a252);color:#090c12;font-weight:700;}',
    '.atour-btn.primary:hover{filter:brightness(1.06);}',
    '.atour-dock-callout{position:fixed;z-index:121;pointer-events:none;padding:6px 12px;border-radius:8px;background:#e6c989;color:#090c12;font-size:12px;font-weight:700;box-shadow:0 10px 28px rgba(230,201,137,.38);white-space:nowrap;animation:atourBounce 1.8s ease-in-out infinite;}',
    '.atour-dock-callout::after{content:"";position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);border-width:6px 6px 0;border-style:solid;border-color:#e6c989 transparent transparent;}',
    '@keyframes atourBounce{0%,100%{transform:translate(-50%,0);}50%{transform:translate(-50%,-6px);}}',
    '.atour-dock-ring{box-shadow:0 0 0 2px #e6c989,0 0 24px rgba(230,201,137,.55) !important;}',

    '.atour-pins-layer{position:fixed;inset:0;z-index:115;pointer-events:none;}',
    '.atour-pin{position:fixed;pointer-events:auto;display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 5px;border-radius:999px;border:1px solid rgba(230,201,137,.62);background:rgba(12,17,28,.92);color:#f5f8fd;font-size:11.5px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.55),0 0 0 1px rgba(230,201,137,.18);backdrop-filter:blur(8px);transition:transform .16s ease,background .16s ease,border-color .16s ease;}',
    '.atour-pin i{width:19px;height:19px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;font-weight:800;background:#e6c989;color:#0a0d14;}',
    '.atour-pin:hover,.atour-pin.active{background:rgba(230,201,137,.22);border-color:#f3dca4;transform:scale(1.04);}',
    '.atour-pin.active{box-shadow:0 0 0 3px rgba(230,201,137,.28),0 10px 28px rgba(0,0,0,.65);}',

    '.atour-spot-ring{position:fixed;z-index:114;pointer-events:none;border-radius:12px;border:2px solid #e6c989;box-shadow:0 0 0 4px rgba(230,201,137,.16),0 0 36px rgba(230,201,137,.28);transition:all .22s cubic-bezier(.22,1,.36,1);}',

    '.atour-card{position:fixed;z-index:122;width:min(380px,92vw);padding:16px 18px;border-radius:12px;background:rgba(11,16,26,.96);border:1px solid rgba(230,201,137,.5);backdrop-filter:blur(16px);box-shadow:0 24px 64px rgba(0,0,0,.72);color:#eef3fb;}',
    '.atour-card-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;}',
    '.atour-card-top h4{margin:0;font-size:14.5px;color:#f5dfa8;font-weight:700;}',
    '.atour-card-step{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;color:#8fa3be;}',
    '.atour-card p{margin:0 0 14px;font-size:13px;line-height:1.6;color:rgba(222,232,248,.88);}',
    '.atour-card-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;}',
    '.atour-card-btns{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}',

    '.atour-reopen{position:fixed;right:18px;bottom:18px;z-index:118;display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:999px;border:1px solid rgba(230,201,137,.5);background:rgba(13,19,31,.92);color:#e6c989;font-size:12.5px;font-weight:700;cursor:pointer;backdrop-filter:blur(10px);box-shadow:0 12px 32px rgba(0,0,0,.55);}',
    '.atour-reopen:hover{background:rgba(230,201,137,.16);}',
    '@media (max-width:780px){.atour-portal-bar{flex-wrap:wrap;padding:10px 12px;font-size:12px;}.atour-pin span{display:none;}.atour-pin{padding:3px;}}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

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
        ? '<strong>Welcome to Atlas V4.9.6 Demo.</strong> Click any star node to preview telemetry, or enter the Console with interactive module annotations.'
        : '<strong>欢迎体验 Atlas V4.9.6 在线演示。</strong>可先点周围星图节点预览全盘行情与催化，或直接进入主控制台开启「全模块功能标注」。') + '</div>' +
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
      if (st.id === 'kline') { left = r.left + Math.min(240, Math.max(120, r.width * 0.28)); }
      if (st.isSettingsBtn) { top = Math.max(4, r.top - 8); left = Math.max(12, r.left - 4); }
      left = Math.min(window.innerWidth - pin.offsetWidth - 12, Math.max(10, left));
      top = Math.min(window.innerHeight - 36, Math.max(4, top));
      pin.style.left = left + 'px';
      pin.style.top = top + 'px';
    });

    var cur = STEPS[state.stepIdx];
    var curEl = cur ? document.querySelector(cur.sel) : null;
    if (spotRing && cardEl && state.cardOpen && curEl && (inMain || cur.isSettingsBtn)) {
      var cr = curEl.getBoundingClientRect();
      spotRing.style.display = 'block';
      spotRing.style.left = Math.max(4, cr.left - 3) + 'px';
      spotRing.style.top = Math.max(4, cr.top - 3) + 'px';
      spotRing.style.width = Math.min(window.innerWidth - 8, cr.width + 6) + 'px';
      spotRing.style.height = Math.min(window.innerHeight - 8, cr.height + 6) + 'px';

      cardEl.style.display = 'block';
      var cw = cardEl.offsetWidth || 360;
      var ch = cardEl.offsetHeight || 190;
      var cx = cr.left + 16, cy = cr.bottom + 14;
      if (cur.cardPref === 'right' && cr.right + cw + 24 < window.innerWidth) {
        cx = cr.right + 16; cy = Math.max(72, cr.top + 12);
      } else if (cur.cardPref === 'left' && cr.left - cw - 24 > 0) {
        cx = cr.left - cw - 16; cy = Math.max(72, cr.top + 20);
      } else if (cur.cardPref === 'top' && cr.top - ch - 20 > 64) {
        cx = Math.min(window.innerWidth - cw - 16, Math.max(16, cr.left + 12));
        cy = cr.top - ch - 14;
      } else {
        cx = Math.min(window.innerWidth - cw - 16, Math.max(16, cr.left + (cr.width - cw) / 2));
        cy = cr.bottom + 14;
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
          '<button type="button" class="atour-btn" id="atour-prev"' + (state.stepIdx === 0 ? ' disabled style="opacity:.45;cursor:default"' : '') + '>' + (isEn ? 'Prev' : '上一项') + '</button>' +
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
    setTimeout(syncTourLifecycle, 450);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
