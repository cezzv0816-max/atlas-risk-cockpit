/* Atlas Risk Cockpit v1.5 (V5.1) — Strict-CSP Zero-Jitter 12-Step Interactive Spotlight Walkthrough.
   Covers Portal (Steps 1-3: Star Nodes, Core Orb, Command Dock) -> Main Desk (Steps 4-10 incl. Audit Ledger)
   -> Settings & Pre-Trade Gate (Steps 11-12).
   All styles live in terminal.css (zero <style> injection, zero inline HTML style attributes). */
(function () {
  if (location.search.indexOf('shot=1') >= 0) return;
  var isDemoPath = location.pathname.indexOf('/demo') >= 0;
  var hasTourParam = location.search.indexOf('tour=1') >= 0;
  if (!isDemoPath && !hasTourParam) return;

  var isEn = false;
  try { isEn = localStorage.getItem('atlas_landing_lang') === 'en'; } catch (e) {}

  var STEPS = [
    /* ===== PORTAL (引导页): Steps 1 - 3 ===== */
    {
      id: 'portal-nodes',
      num: '1',
      view: 'portal',
      sub: 'portal',
      sel: '#jn-0',
      unionSel: '#jl-0',
      shortZh: '五大水母星穹节点', shortEn: '5 Star Telemetry Nodes',
      titleZh: '① 引导页 · 五大水母星穹节点', titleEn: '1. Portal · 5 Star Telemetry Nodes',
      descZh: '周围 5 枚发光水母分别是「合约星图 / 新闻与催化 / 运行态与 4 核 / 财报与日程 / 账户净值」；直接点任意水母即可在引导页扇形展开实时预览，不用切页就能扫一眼全盘状态。',
      descEn: 'The 5 glowing nodes around the orb represent Contracts, News/Catalysts, 4-Core Runtime, Earnings/Macro, and Account Status. Click any node to unfold an interactive radar preview right on the Portal.',
      pinPos: 'tl', cardPref: 'right'
    },
    {
      id: 'portal-orb',
      num: '2',
      view: 'portal',
      sub: 'portal',
      sel: '#orb-core',
      unionSel: '#orb-caption',
      shortZh: 'ATLAS 核心球', shortEn: 'ATLAS Core Orb',
      titleZh: '② 中央 ATLAS 核心球（星图总控）', titleEn: '2. Central ATLAS Core Orb',
      descZh: '画面中央的 ATLAS 能量核心实时呼应系统运行态；当你点开任意水母星图子分支后，点击核心球或按 Esc 键即可一键收拢返回空间总览。',
      descEn: 'The central ATLAS energy core reflects live system health. After opening any star node branch, click the core orb or press Esc to collapse cleanly back to the Portal overview.',
      pinPos: 'tl', cardPref: 'right'
    },
    {
      id: 'portal-dock',
      num: '3',
      view: 'portal',
      sub: 'portal',
      sel: '#portal-dock',
      shortZh: '底部实时脉搏 & 跳板', shortEn: 'Live Pulse Dock',
      titleZh: '③ 底部实时脉搏栏 & 快捷入口', titleEn: '3. Live Pulse & Quick-Jump Dock',
      descZh: '实时汇总全盘多空态势与最临近 4h 触发线的热门合约：点任意合约胶囊直跳主 K 线，支持键盘 1-5 切星图 / Enter 进控制台；点下方按钮继续查看主控制台标注。',
      descEn: 'Summarizes live market pulse and contracts nearest 4h triggers. Click any pill to jump straight to its chart, use keys 1–5 / Enter, or continue below into the main Console walkthrough.',
      pinPos: 'tl', cardPref: 'top'
    },

    /* ===== MAIN DESK (主控制台): Steps 4 - 10 ===== */
    {
      id: 'kpi',
      num: '4',
      view: 'app',
      sub: 'main',
      sel: '#kpi-row',
      shortZh: '全局风控态势', shortEn: 'Risk Telemetry',
      titleZh: '④ 顶部全局风控态势栏', titleEn: '4. Global Risk Telemetry Bar',
      descZh: '一眼掌握引擎自愈状态、演示/实盘持仓与止损覆盖率（3/3）、全盘 31 合约顺势/逆滤分流、新闻催化 VETO 拦截计数，以及美股财报 ±24h 倒计时。',
      descEn: 'Monitor engine self-heal status, open positions & exchange stop coverage (3/3), 31-contract trend split, active news VETO count, and ±24h earnings countdown.',
      pinPos: 'tl', cardPref: 'bottom'
    },
    {
      id: 'radar',
      num: '5',
      view: 'app',
      sub: 'main',
      sel: 'aside.sidebar',
      shortZh: '31 合约实时雷达', shortEn: '31-Asset Radar',
      titleZh: '⑤ 左侧 31 合约多资产雷达', titleEn: '5. 31-Contract Multi-Asset Radar',
      descZh: '统一监控加密、美股 AI 芯片与云算力、黄金与原油 31 标的（在线 Demo 实时同步币安永续公开行情）；按操作价值或波动异动排序，实时标出最临近 4h 触发线的合约。',
      descEn: 'Track 31 Crypto, US AI Semis/Cloud, Gold & Oil contracts with live Binance Futures public pricing. Sort by actionable value or volatility anomaly.',
      pinPos: 'tr', cardPref: 'right'
    },
    {
      id: 'pulse',
      num: '6',
      view: 'app',
      sub: 'main',
      sel: '#deriv-pulse-bar',
      shortZh: '衍生品脉冲 & 31全景', shortEn: 'Derivatives Pulse',
      titleZh: '⑥ 全盘 31 合约衍生品脉冲条 & 全景矩阵', titleEn: '6. 31-Contract Derivatives Pulse & Matrix',
      descZh: '实时筛选全盘资金费率、4h OI 异动与大户多空拥挤警报；点击「31全景 ▾」展开可排序对比矩阵，点击任意标的直跳主 K 线。',
      descEn: 'Filter funding rate spikes, 4h OI surges & top-trader crowding across 31 pairs. Open the sortable 31-pair drawer or click any chip to jump to its chart.',
      pinPos: 'tr', cardPref: 'bottom'
    },
    {
      id: 'kline',
      num: '7',
      view: 'app',
      sub: 'main',
      sel: '.desk-kline-card',
      shortZh: 'TradingView 实时主图', shortEn: 'Live TV Chart',
      titleZh: '⑦ TradingView 4.2.3 实时主 K 线', titleEn: '7. TradingView 4.2.3 Live Main Chart',
      descZh: '内联专业 K 线引擎（零外部 CDN，Demo 直连币安公开 320 根实盘 K 线），叠加 4h EMA200、触发线、入场价与止损线；按 M 键秒切机构极简纯黑终端。',
      descEn: 'Bundled TradingView engine (zero CDN, live 320-bar Binance public K-lines in Demo) with 4h EMA200, trigger rail, entry & stop lines. Press M for Obsidian Dark.',
      pinPos: 'tr', cardPref: 'left'
    },
    {
      id: 'bottom',
      num: '8',
      view: 'app',
      sub: 'main',
      sel: '.desk-bottom-row',
      shortZh: '治理栏 & 2×4风险簇', shortEn: 'Governance & 2×4 Matrix',
      titleZh: '⑧ 组合风控治理栏 & 2×4 风险簇矩阵', titleEn: '8. Portfolio Governance & 2×4 Risk Clusters',
      descZh: '顶部治理栏实时展示「哨兵 PASS」、QQQ 大盘体制、滚动 Beta 敞口帽与三灯防退化监控；下方 2×4 矩阵清晰监控 8 大跨资产同簇槽位限仓与静默原因。',
      descEn: 'Governance strip tracks Canary PASS, QQQ regime, rolling Beta caps & 3-light stability watch; below, the 2×4 matrix tracks slot caps across 8 risk clusters.',
      pinPos: 'tl', cardPref: 'top'
    },
    {
      id: 'right',
      num: '9',
      view: 'app',
      sub: 'main',
      sel: 'aside.right-panel',
      shortZh: 'SVG 多空仪 & 准入链', shortEn: 'SVG Gauge & Gates',
      titleZh: '⑨ CSP 安全纯 SVG 大户多空仪 & 5 项准入链', titleEn: '9. CSP-Safe SVG Ratio Gauge & 5-Gate Chain',
      descZh: '右栏集成零内联样式纯 SVG 大户多空比例仪、4 项衍生品硬指标、5 枚准入灯，以及同步官方排期的美股财报与宏观议息日程（FOMC / CPI / 非农）。',
      descEn: 'Right panel pairs a strict-CSP pure SVG top-trader long/short gauge with 4 derivatives metrics, 5-lamp admission strip & official macro/earnings calendar.',
      pinPos: 'tl', cardPref: 'left'
    },
    {
      id: 'verify',
      num: '10',
      view: 'app',
      sub: 'main',
      sel: '#nav-btn-verify',
      shortZh: '90天公开验证账本', shortEn: '90-Day Audit Ledger',
      titleZh: '⑩ 公开前向验证账本（真实预注册 · 非 Demo 数据）', titleEn: '10. Public Forward Verification Ledger (Real Audit)',
      descZh: '随时可点顶部「🛡️ 验证账本」查看 90 天冻结期真实预注册记录：不披露初始资金、不晒收益截图，锁定 8 层风控规则源码 SHA-256，双周如实公开纯收益率与哨兵健康率。',
      descEn: 'Click Audit Ledger anytime to inspect the real 90-day pre-registered freeze ledger: zero initial capital disclosed, canonical ruleset SHA-256 & bi-weekly pure-% tracking.',
      pinPos: 'bl', cardPref: 'bottom', isNavBtn: true
    },

    /* ===== SETTINGS & GATE (设置与门禁): Steps 11 - 12 ===== */
    {
      id: 'ops-guard',
      num: '11',
      view: 'app',
      sub: 'settings',
      sel: '#card-ops-guard',
      shortZh: 'v1.5 禁新开 & 哨兵', shortEn: 'v1.5 Pause & Canary',
      titleZh: '⑪ v1.5 节假日一键禁新开 & 盘前只读哨兵', titleEn: '11. v1.5 Holiday Entry Pause & Pre-Flight Canary',
      descZh: '这是「⚙ 设置与门禁」页的运维护栏：左卡「第 8 层 entry_pause」可在节假日或薄盘时一键暂停全新开仓（不影响现有持仓止损）；右卡「盘前哨兵」只读自检三轨就绪度，零下单、不污染日志。',
      descEn: 'Inside Gate & Vault: Layer-8 entry_pause blocks brand-new entries during holidays/thin liquidity without touching open stops; Pre-Flight Canary probes all 3 tracks read-only.',
      pinPos: 'tl', cardPref: 'bottom'
    },
    {
      id: 'ptc-tester',
      num: '12',
      view: 'app',
      sub: 'settings',
      sel: '#card-ptc-tester',
      shortZh: '8 层下单前门禁实测', shortEn: 'Pre-Trade Gate Tester',
      titleZh: '⑫ 下单前 8 层风控演练台', titleEn: '12. 8-Layer Pre-Trade Gate Sandbox',
      descZh: '模拟你的量化机器人准备下单：已自动试跑 NBIS 宽止损单——红框用白话解释拦截原因，黑框是返回给程序的 JSON。点上方按钮可切「影子试跑 / AAPL 避雷 / BTC 放行」并验 SHA-256 链。',
      descEn: 'Simulate your bot before sending an order: read the plain-English red verdict box above the raw JSON, switch Shadow / VETO / Allow presets, or verify the SHA-256 audit chain.',
      pinPos: 'tl', cardPref: 'top'
    }
  ];

  var FIRST_CONSOLE_IDX = 3;
  var FIRST_SETTINGS_IDX = 10;

  var state = {
    dismissed: false,
    autoTourLaunched: false,
    annotationsOn: false,
    stepIdx: 0,
    cardOpen: true,
    hasPlacedSpot: false,
    transitioning: false
  };

  var portalBar = null, dockCallout = null, dockBtnRef = null;
  var pinsLayer = null, spotRing = null, cardEl = null, reopenBtn = null;
  var pinEls = [];
  var pendingTimers = [];
  var pendingRaf = 0;

  function clearScheduled() {
    while (pendingTimers.length) clearTimeout(pendingTimers.pop());
    if (pendingRaf) { cancelAnimationFrame(pendingRaf); pendingRaf = 0; }
  }

  function later(fn, ms) {
    var id = setTimeout(function () {
      var i = pendingTimers.indexOf(id);
      if (i >= 0) pendingTimers.splice(i, 1);
      fn();
    }, ms);
    pendingTimers.push(id);
    return id;
  }

  function getActiveView() {
    var appView = document.getElementById('view-app');
    if (appView && appView.classList.contains('active')) return 'app';
    var portalView = document.getElementById('view-portal');
    if (portalView && portalView.classList.contains('active')) return 'portal';
    return 'none';
  }

  function getActiveSub() {
    if (getActiveView() === 'portal') return 'portal';
    var sSet = document.getElementById('sub-settings');
    if (sSet && sSet.classList.contains('active')) return 'settings';
    var sVfy = document.getElementById('sub-verify');
    if (sVfy && sVfy.classList.contains('active')) return 'verify';
    return 'main';
  }

  function setPortalFreeze(on) {
    document.body.classList.toggle('atour-portal-spot', !!on);
  }

  function removePortalPrompt() {
    if (portalBar) { portalBar.remove(); portalBar = null; }
    if (dockCallout) { dockCallout.remove(); dockCallout = null; }
    if (dockBtnRef) { dockBtnRef.classList.remove('atour-dock-ring'); dockBtnRef = null; }
  }

  function removeOverlayUI() {
    clearScheduled();
    setPortalFreeze(false);
    state.hasPlacedSpot = false;
    if (pinsLayer) { pinsLayer.remove(); pinsLayer = null; }
    if (spotRing) { spotRing.remove(); spotRing = null; }
    if (cardEl) { cardEl.remove(); cardEl = null; }
    pinEls = [];
  }

  function hideOverlaySilently() {
    state.hasPlacedSpot = false;
    if (pinsLayer) pinsLayer.classList.remove('spotlight-on');
    pinEls.forEach(function (p) { p.style.display = 'none'; });
    if (spotRing) {
      spotRing.classList.add('atour-no-anim');
      spotRing.classList.remove('is-ready');
      spotRing.style.display = 'none';
    }
    if (cardEl) {
      cardEl.classList.remove('is-ready');
      cardEl.style.display = 'none';
    }
  }

  function ensureReopenBtn() {
    if (reopenBtn) return;
    reopenBtn = document.createElement('button');
    reopenBtn.type = 'button';
    reopenBtn.className = 'atour-reopen';
    reopenBtn.textContent = isEn ? '📍 Module Annotations' : '📍 开启功能标注';
    reopenBtn.addEventListener('click', function () {
      state.dismissed = false;
      var view = getActiveView();
      if (view === 'portal') {
        startAnnotations(0, true);
      } else if (view === 'app') {
        var sub = getActiveSub();
        var idx = sub === 'settings' ? FIRST_SETTINGS_IDX : FIRST_CONSOLE_IDX;
        startAnnotations(idx, true);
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
    if (state.dismissed || state.annotationsOn) return;
    if (getActiveView() !== 'portal') return;
    var ack = document.getElementById('ack-mask');
    if (ack && !ack.hidden) return;
    removePortalPrompt();

    portalBar = document.createElement('div');
    portalBar.className = 'atour-portal-bar';
    portalBar.innerHTML =
      '<span class="atour-step-tag">' + (isEn ? 'WALKTHROUGH · 12 STEPS' : '全景导览 · 12 步') + '</span>' +
      '<div class="atour-portal-txt">' + (isEn
        ? '<strong>Welcome to Atlas v1.5 (V5.1) Demo.</strong> Start with the Portal star-map annotations right here, or jump straight into the Console.'
        : '<strong>欢迎体验 Atlas v1.5 (V5.1) 在线演示。</strong>先从当前「空间引导页」开启 12 步全景标注（含主控制台、验证账本与 8 层风控演练台），或直进控制台。') + '</div>' +
      '<button type="button" class="atour-btn primary" id="atour-start-portal">' + (isEn ? 'Start Portal Annotations →' : '开启引导页标注 →') + '</button>' +
      '<button type="button" class="atour-btn" id="atour-go-console">' + (isEn ? 'Console Only' : '直进控制台') + '</button>' +
      '<button type="button" class="atour-btn" id="atour-skip">' + (isEn ? 'Skip' : '跳过') + '</button>';
    document.body.appendChild(portalBar);

    var dockBtn = document.querySelector('.pdock-go');
    if (dockBtn) {
      dockBtnRef = dockBtn;
      dockBtn.classList.add('atour-dock-ring');
      dockCallout = document.createElement('div');
      dockCallout.className = 'atour-dock-callout';
      dockCallout.textContent = isEn ? 'Enter Risk Console directly' : '也可直接点此进入主控制台';
      document.body.appendChild(dockCallout);
      positionDockCallout();
    }

    document.getElementById('atour-start-portal').addEventListener('click', function () {
      removePortalPrompt();
      startAnnotations(0, true);
    });
    document.getElementById('atour-go-console').addEventListener('click', function () {
      removePortalPrompt();
      state.autoTourLaunched = true;
      enterConsoleWaitThen(function () { startAnnotations(FIRST_CONSOLE_IDX, true); });
    });
    document.getElementById('atour-skip').addEventListener('click', function () {
      state.dismissed = true;
      removePortalPrompt();
      ensureReopenBtn();
    });
  }

  function getStepRect(st) {
    var el = document.querySelector(st.sel);
    if (!el) return null;
    var r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) return null;
    var left = r.left, top = r.top, right = r.right, bottom = r.bottom;
    if (st.unionSel) {
      var u = document.querySelector(st.unionSel);
      if (u) {
        var ur = u.getBoundingClientRect();
        if (ur.width > 4 && ur.height > 4) {
          left = Math.min(left, ur.left);
          top = Math.min(top, ur.top);
          right = Math.max(right, ur.right);
          bottom = Math.max(bottom, ur.bottom);
        }
      }
    }
    return {
      left: left, top: top, right: right, bottom: bottom,
      width: right - left, height: bottom - top
    };
  }

  function layoutAnnotations(instant) {
    if (!state.annotationsOn || state.transitioning) return;
    var activeView = getActiveView();
    if (activeView === 'none') {
      removeOverlayUI();
      return;
    }
    var activeSub = getActiveSub();

    STEPS.forEach(function (st, idx) {
      var pin = pinEls[idx];
      if (!pin) return;
      if (st.view !== activeView || st.sub !== activeSub) {
        pin.style.display = 'none';
        return;
      }
      var r = getStepRect(st);
      if (!r || r.bottom < 0 || r.top > window.innerHeight) {
        pin.style.display = 'none';
        return;
      }
      pin.style.display = 'inline-flex';
      pin.classList.toggle('active', state.cardOpen && idx === state.stepIdx);
      var pw = pin.offsetWidth || 120;
      var left = r.left + 14, top = r.top - 12;
      if (st.pinPos === 'tr') left = Math.max(12, r.right - pw - 14);
      if (st.id === 'pulse') top = Math.max(4, r.top - 22);
      if (st.id === 'kline') left = r.left + Math.min(240, Math.max(120, r.width * 0.28));
      if (st.isNavBtn) { top = 4; left = Math.max(12, r.left - 4); }
      if (st.id === 'portal-dock') { top = Math.max(10, r.top - 32); left = Math.max(12, r.left + 12); }
      left = Math.min(window.innerWidth - pw - 12, Math.max(10, left));
      top = Math.min(window.innerHeight - 36, Math.max(6, top));
      pin.style.left = Math.round(left) + 'px';
      pin.style.top = Math.round(top) + 'px';
    });

    var cur = STEPS[state.stepIdx];
    var cr = (cur && cur.view === activeView && cur.sub === activeSub) ? getStepRect(cur) : null;
    var spotlightActive = !!(spotRing && cardEl && state.cardOpen && cr);
    if (pinsLayer) pinsLayer.classList.toggle('spotlight-on', spotlightActive);

    if (spotlightActive) {
      var pad = cur.view === 'portal' ? 10 : 5;
      var minTop = (cur.isNavBtn || cur.view === 'portal') ? 6 : 56;
      var sl = Math.max(4, Math.round(cr.left - pad));
      var stTop = Math.max(minTop, Math.round(cr.top - pad));
      var rawBottom = Math.min(window.innerHeight - 6, Math.round(cr.bottom + pad));
      var sw = Math.min(window.innerWidth - sl - 4, Math.round(cr.width + pad * 2));
      var sh = Math.max(26, rawBottom - stTop);

      var noAnim = !!instant || !state.hasPlacedSpot;
      if (noAnim) spotRing.classList.add('atour-no-anim');
      spotRing.style.display = 'block';
      spotRing.style.left = sl + 'px';
      spotRing.style.top = stTop + 'px';
      spotRing.style.width = sw + 'px';
      spotRing.style.height = sh + 'px';
      if (noAnim) {
        void spotRing.offsetWidth;
        spotRing.classList.add('is-ready');
        requestAnimationFrame(function () {
          if (spotRing) spotRing.classList.remove('atour-no-anim');
        });
      } else {
        spotRing.classList.add('is-ready');
      }
      state.hasPlacedSpot = true;

      /* Position floating explanation card cleanly without overlapping target */
      cardEl.style.display = 'block';
      var cw = cardEl.offsetWidth || 410;
      var ch = cardEl.offsetHeight || 175;
      var cx = cr.left + 16, cy = rawBottom + 16;
      if (cur.cardPref === 'right' && cr.right + cw + 24 < window.innerWidth) {
        cx = cr.right + 22; cy = Math.max(66, Math.min(window.innerHeight - ch - 20, cr.top + (cr.height - ch) / 2));
      } else if (cur.cardPref === 'left' && cr.left - cw - 24 > 0) {
        cx = cr.left - cw - 18; cy = Math.max(66, Math.min(window.innerHeight - ch - 20, cr.top + 20));
      } else if (cur.cardPref === 'top') {
        if (stTop - ch - 14 >= 58) {
          cx = Math.min(window.innerWidth - cw - 16, Math.max(16, cr.left + (cr.width - cw) / 2));
          cy = stTop - ch - 14;
        } else if (rawBottom + ch + 16 <= window.innerHeight) {
          cx = Math.min(window.innerWidth - cw - 16, Math.max(16, cr.left + (cr.width - cw) / 2));
          cy = rawBottom + 14;
        } else {
          cx = window.innerWidth - cw - 18;
          cy = 62;
        }
      } else {
        cx = Math.min(window.innerWidth - cw - 16, Math.max(16, cr.left + (cr.width - cw) / 2));
        cy = rawBottom + 16;
        if (cy + ch > window.innerHeight - 14) {
          if (stTop - ch - 14 >= 58) cy = stTop - ch - 14;
          else cy = Math.max(62, window.innerHeight - ch - 16);
        }
      }
      cardEl.style.left = Math.round(Math.max(12, Math.min(window.innerWidth - cw - 12, cx))) + 'px';
      cardEl.style.top = Math.round(Math.max(58, Math.min(window.innerHeight - ch - 12, cy))) + 'px';
      cardEl.classList.add('is-ready');
    } else {
      if (spotRing) {
        spotRing.classList.remove('is-ready');
        spotRing.style.display = 'none';
      }
      if (cardEl) {
        cardEl.classList.remove('is-ready');
        cardEl.style.display = 'none';
      }
    }
  }

  function renderTourCard() {
    if (!cardEl) return;
    var st = STEPS[state.stepIdx];
    var isLast = state.stepIdx === STEPS.length - 1;
    var nextLabel = isLast
      ? (isEn ? 'Start Testing ✓' : '开始自由试测 ✓')
      : (st.id === 'portal-dock'
          ? (isEn ? 'Enter Console Walkthrough →' : '进入控制台继续标注 →')
          : (st.id === 'verify'
              ? (isEn ? 'Enter Gate & Vault →' : '进入设置与门禁 →')
              : (isEn ? 'Next Module →' : '下一模块 →')));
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
      if (isLast) closeAnnotations();
      else selectStep(state.stepIdx + 1);
    });
    document.getElementById('atour-pins-only').addEventListener('click', function () {
      state.cardOpen = false;
      setPortalFreeze(false);
      layoutAnnotations(false);
    });
    document.getElementById('atour-close').addEventListener('click', closeAnnotations);
  }

  function enterConsoleWaitThen(cb) {
    state.transitioning = true;
    hideOverlaySilently();
    setPortalFreeze(false);
    if (window.ATLAS_V4 && window.ATLAS_V4.enterConsole) {
      window.ATLAS_V4.enterConsole('main');
    } else {
      var b = document.querySelector('.pdock-go');
      if (b) b.click();
    }
    /* Wait strictly past enterConsole's 30ms + 620ms scale(1.08)->scale(1) transition so rect is 100% final */
    later(function () {
      state.transitioning = false;
      cb();
    }, 760);
  }

  function backToPortalWaitThen(cb) {
    state.transitioning = true;
    hideOverlaySilently();
    if (window.ATLAS_V4 && window.ATLAS_V4.backToPortal) {
      window.ATLAS_V4.backToPortal();
    } else {
      var b = document.querySelector('.nav-tab.portal-btn');
      if (b) b.click();
    }
    /* Wait strictly past backToPortal's 430ms view switch */
    later(function () {
      state.transitioning = false;
      cb();
    }, 520);
  }

  function settleAndPlace(st, instant) {
    renderTourCard();
    if (st.view === 'portal') {
      setPortalFreeze(true);
      /* Wait 1 portalTick (~55ms) so parallax resets to (0,0) cleanly before measuring */
      later(function () {
        pendingRaf = requestAnimationFrame(function () {
          pendingRaf = 0;
          layoutAnnotations(instant);
        });
      }, 65);
      return;
    }

    setPortalFreeze(false);
    if (st.id === 'ptc-tester') {
      var hbox = document.getElementById('ptc-human-box');
      if (hbox && hbox.hidden) {
        var presetBtn = document.querySelector('[data-ptc-preset="nbis-enforce"]');
        if (presetBtn) presetBtn.click();
      }
      later(function () {
        var el = document.querySelector(st.sel);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'end' });
        pendingRaf = requestAnimationFrame(function () {
          pendingRaf = 0;
          layoutAnnotations(instant);
        });
      }, 90);
      return;
    }

    var el = document.querySelector(st.sel);
    var av = document.getElementById('view-app');
    if (el && (st.id === 'bottom' || st.id === 'ops-guard')) {
      el.scrollIntoView({ behavior: 'auto', block: 'center' });
    } else if ((st.id === 'kpi' || st.id === 'verify') && av && av.scrollTop > 0) {
      av.scrollTop = 0;
    }

    pendingRaf = requestAnimationFrame(function () {
      pendingRaf = 0;
      layoutAnnotations(instant);
    });
  }

  function selectStep(idx, forceInstant) {
    clearScheduled();
    state.stepIdx = Math.max(0, Math.min(STEPS.length - 1, idx));
    state.cardOpen = true;
    var st = STEPS[state.stepIdx];
    var curView = getActiveView();

    if (st.view === 'app' && curView !== 'app') {
      enterConsoleWaitThen(function () {
        if (!state.annotationsOn) return;
        if (st.sub === 'settings') {
          var sb = document.getElementById('nav-btn-settings');
          if (sb) sb.click();
        }
        settleAndPlace(st, true);
      });
      return;
    }
    if (st.view === 'portal' && curView !== 'portal') {
      backToPortalWaitThen(function () {
        if (!state.annotationsOn) return;
        settleAndPlace(st, true);
      });
      return;
    }

    var curSub = getActiveSub();
    var subChanged = false;
    if (st.view === 'app') {
      if (st.sub === 'settings' && curSub !== 'settings') {
        var setBtn = document.getElementById('nav-btn-settings');
        if (setBtn) setBtn.click();
        subChanged = true;
      } else if (st.sub === 'main' && curSub !== 'main') {
        var deskBtn = document.getElementById('nav-btn-desk');
        if (deskBtn) deskBtn.click();
        subChanged = true;
      }
    }

    if (subChanged) {
      hideOverlaySilently();
      later(function () {
        if (!state.annotationsOn) return;
        settleAndPlace(st, true);
      }, 45);
    } else {
      settleAndPlace(st, !!forceInstant || !state.hasPlacedSpot);
    }
  }

  function closeAnnotations() {
    state.annotationsOn = false;
    state.dismissed = true;
    state.transitioning = false;
    removeOverlayUI();
    ensureReopenBtn();
  }

  function startAnnotations(stepIdx, openCard) {
    removePortalPrompt();
    removeOverlayUI();
    if (reopenBtn) { reopenBtn.remove(); reopenBtn = null; }
    state.autoTourLaunched = true;
    state.annotationsOn = true;
    state.stepIdx = stepIdx || 0;
    state.cardOpen = openCard !== false;
    state.hasPlacedSpot = false;

    spotRing = document.createElement('div');
    spotRing.className = 'atour-spot-ring atour-no-anim';
    document.body.appendChild(spotRing);

    pinsLayer = document.createElement('div');
    pinsLayer.className = 'atour-pins-layer';
    pinEls = STEPS.map(function (st, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'atour-pin';
      b.innerHTML = '<i>' + st.num + '</i><span>' + (isEn ? st.shortEn : st.shortZh) + '</span>';
      b.addEventListener('click', function () { selectStep(idx, false); });
      pinsLayer.appendChild(b);
      return b;
    });
    document.body.appendChild(pinsLayer);

    cardEl = document.createElement('div');
    cardEl.className = 'atour-card';
    document.body.appendChild(cardEl);

    selectStep(state.stepIdx, true);
  }

  /* Observe view & subpage switches + modal dismissal */
  function syncTourLifecycle() {
    if (state.transitioning) return;
    var view = getActiveView();
    if (view === 'app') {
      removePortalPrompt();
      if (!state.autoTourLaunched && !state.dismissed) {
        /* Wait strictly past enterConsole's scale(1.08)->scale(1) transition */
        var sub = getActiveSub();
        var idx = sub === 'settings' ? FIRST_SETTINGS_IDX : FIRST_CONSOLE_IDX;
        state.autoTourLaunched = true;
        later(function () {
          if (!state.dismissed && getActiveView() === 'app' && !state.annotationsOn) {
            startAnnotations(idx, true);
          }
        }, 760);
      } else if (state.annotationsOn) {
        layoutAnnotations(true);
      } else {
        ensureReopenBtn();
      }
    } else if (view === 'portal') {
      if (state.annotationsOn) {
        layoutAnnotations(true);
      } else if (!state.dismissed) {
        showPortalPrompt();
      } else {
        ensureReopenBtn();
      }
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
    if (appView) appView.addEventListener('scroll', function () {
      if (state.annotationsOn && !state.transitioning) layoutAnnotations(true);
    }, { passive: true });
    window.addEventListener('resize', function () {
      positionDockCallout();
      if (state.annotationsOn && !state.transitioning) layoutAnnotations(true);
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
        layoutAnnotations(true);
      } else if (portalBar) {
        showPortalPrompt();
      }
    });
    setTimeout(syncTourLifecycle, 450);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
