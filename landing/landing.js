/* Atlas Risk Guard v2.4 & Cockpit V5.2 — Strict-CSP External Landing Runtime
   Zero inline scripts, zero inline style attributes, zero style.setProperty. */
(function () {
  'use strict';

  var bodyEl = document.body;
  var MEDIA_PREFIX = (bodyEl && bodyEl.getAttribute('data-media-prefix')) || '/media/';
  var ASSET_VER = '?v=5.2.0';
  var NOWPAYMENTS_LINKS = {
    pro: 'https://nowpayments.io/payment/?iid=6007289760',
    macro: 'https://nowpayments.io/payment/?iid=5185397226',
    custom: 'https://nowpayments.io/payment/?iid=4776297082',
    whitelabel: ''
  };
  var AFDIAN_HOME = 'https://afdian.com/a/atlasC';
  var AFDIAN_LINKS = {
    pro: 'https://afdian.com/item/d656adc8011711f2952a52540083324c',
    macro: 'https://afdian.com/item/f3db5f10011711f298c2525400c8052f',
    custom: 'https://afdian.com/item/055372aa011811f2b34952540083324c',
    whitelabel: ''
  };
  var TG_BASE = 'https://t.me/AtlasRISK';
  function tgLink(msg) {
    return TG_BASE + '?text=' + encodeURIComponent(msg);
  }

  var TIERS = {
    pro: { zh: 'Pro Ops 商业部署版', en: 'Pro Ops Edition', price: '$199 USD / ¥1,399', usdt: '$199 USDC/USDT' },
    macro: { zh: 'Macro 无人值守完整版', en: 'Macro Unattended Edition', price: '$349 USD / ¥2,499', usdt: '$349 USDC/USDT' },
    custom: { zh: '1 对 1 本地部署与工程集成支持', en: '1-on-1 Custom Setup & Integration', price: '$299 USD / ¥2,100', usdt: '$299 USDC/USDT' },
    whitelabel: { zh: 'White-Label 白标版', en: 'White-Label Edition', price: '$999 USD / ¥7,200', usdt: '$999 USDC/USDT' }
  };

  var SHOT_ORDER = ['console', 'wallpaper', 'intel', 'gate', 'portal'];
  var SHOTS = {
    console: {
      file: 'preview-console.png',
      fileEn: 'preview-console-en.png',
      lblZh: '机构极简暗黑控制页', lblEn: 'Obsidian Institutional Desk',
      zh: '31 合约衍生品脉冲条、TradingView 4.2.3 K 线、CSP 纯 SVG 大户多空仪、组合治理栏与 2×4 风险簇矩阵，按 M 键秒切壁纸。',
      en: '31-contract Derivatives Pulse Bar, bundled TradingView 4.2.3 chart, CSP-safe SVG top-trader gauge, Portfolio Governance & 2×4 Risk Clusters.'
    },
    wallpaper: {
      file: 'preview-console-wallpaper.png',
      fileEn: 'preview-console-wallpaper-en.png',
      lblZh: '空间壁纸模式', lblEn: 'Spatial Wallpaper Mode',
      zh: '高对比度低饱和深海磨砂玻璃，引导页与控制台均支持零代码更换预置或上传本地图片 / MP4 动态视频。',
      en: 'High-contrast translucent slate glass over ambient motion wallpaper — swap presets or upload local images / MP4 loops for both Portal & Console.'
    },
    intel: {
      file: 'preview-intel.png',
      fileEn: 'preview-intel-en.png',
      lblZh: '情报归因 & 纯比例复盘', lblEn: 'AI Attribution & % Curve',
      zh: '单页下滑直达 AI 异动归因、催化 VETO、决策拦截轨迹、纯比例资金曲线与主机心跳耗时。',
      en: 'Scroll inline for AI anomaly attribution, active VETO feed, decision trail, pure-% equity curve & loop latency.'
    },
    gate: {
      file: 'preview-gate.png',
      fileEn: 'preview-gate-en.png',
      lblZh: '门禁压测 & 哨兵', lblEn: 'Gate & Canary',
      zh: '内置节假日一键禁新开（entry_pause）、盘前只读自检哨兵、enforce/shadow 压测器（含白话拦单解读）与 SHA-256 审计链校验。',
      en: 'Built-in holiday entry_pause toggle, read-only Pre-Flight Canary probe, enforce/shadow tester with plain-English verdicts & SHA-256 chain verifier.'
    },
    portal: {
      file: 'preview-portal.png',
      fileEn: 'preview-portal-en.png',
      lblZh: '全息空间引导页', lblEn: 'Spatial Portal',
      zh: '5 维星图节点实时总览 31 合约态势与催化状态，支持右上角一键更换引导页壁纸，配合底部脉搏 Dock 直达控制页。',
      en: '5 interactive telemetry nodes with live pulse dock, one-click Portal wallpaper switcher, and 1–5 keyboard shortcuts into the console.'
    }
  };

  var CASE_ORDER = ['nbis', 'shadow', 'aapl', 'btc'];
  var GATE_CASES = {
    nbis: {
      tone: 'deny',
      pillZh: 'DENY · BUSINESS_REJECT (enforce)', pillEn: 'DENY · BUSINESS_REJECT (enforce)',
      rows: [
        { st: 'pass', zh: '止损方向校验', en: 'Stop Direction Sanity', zhD: 'SHORT 止损 91.86 > 入场 84.88', enD: 'SHORT stop 91.86 > entry 84.88', m: 'OK' },
        { st: 'fail', zh: '分资产止损宽上限', en: 'Per-Asset Stop Ceiling', zhD: 'NBIS 美股上限 6.0% · enforce 硬拒单', enD: 'NBIS equity ceiling 6.0% exceeded', m: '8.22% > 6.0%' },
        { st: 'pass', zh: '单笔最大亏损 %', en: 'Max Single-Trade Loss', zhD: '估算止损亏损占总权益比例', enD: 'Projected stop loss vs equity', m: '0.99% <= 1.0%' },
        { st: 'pass', zh: '裸奔旧仓 Fail-Closed', en: 'Unprotected Live Stop Audit', zhD: '在仓 3 笔均有交易所硬止损覆盖', enD: 'All 3 open positions have exchange stops', m: '3/3 VERIFIED' },
        { st: 'pass', zh: '槽位 / 风险簇 / 杠杆帽', en: 'Slot / Cluster / Leverage Caps', zhD: 'AI 云算力 0/1 槽 · 估算总杠杆 0.42×', enD: 'AI Cloud 0/1 slot · proj. lev 0.42x', m: '0.42x <= 3.0x' },
        { st: 'pass', zh: 'FOMC / 美股 ±24h 财报', en: 'FOMC & ±24h Earnings Blackout', zhD: 'FOMC 4h 窗口外 · 无财报冲突', enD: 'Outside FOMC 4h & ±24h earnings', m: 'CLEAR' },
        { st: 'pass', zh: '24h 新鲜度新闻 VETO', en: '24h-Fresh News Catalyst VETO', zhD: '无针对 NBIS 的反向重磅利多', enD: 'No active counter-catalyst for NBIS', m: 'PASS' },
        { st: 'pass', zh: '节假日 / 薄盘禁新开', en: 'Holiday Entry Pause Switch', zhD: 'entry_pause 未启用 · 哨兵 PASS', enD: 'entry_pause inactive · Canary PASS', m: 'OPEN' }
      ],
      jsonHtml:
        '{\n' +
        '  <span class="tk-key">"rule_version"</span>: <span class="tk-str">"atlas-pretrade-v2.2"</span>, <span class="tk-key">"mode"</span>: <span class="tk-str">"enforce"</span>,\n' +
        '  <span class="tk-key">"account_id"</span>: <span class="tk-str">"desk-main"</span>, <span class="tk-key">"strategy_id"</span>: <span class="tk-str">"ai-breakout"</span>,\n' +
        '  <span class="tk-key">"allow"</span>: <span class="tk-bad">false</span>, <span class="tk-key">"decision"</span>: <span class="tk-bad">"DENY"</span>, <span class="tk-key">"outcome_type"</span>: <span class="tk-bad">"BUSINESS_REJECT"</span>,\n' +
        '  <span class="tk-key">"violations"</span>: [{<span class="tk-key">"policy"</span>: <span class="tk-str">"MAX_STOP_DISTANCE"</span>, <span class="tk-key">"code"</span>: <span class="tk-bad">"FINAL_STOP_DISTANCE_INVALID"</span>}],\n' +
        '  <span class="tk-key">"audit"</span>: {<span class="tk-key">"seq"</span>: <span class="tk-num">42</span>, <span class="tk-key">"entry_sha256"</span>: <span class="tk-str">"7bb2ccf651e1..."</span>}\n' +
        '}'
    },
    shadow: {
      tone: 'shadow',
      pillZh: 'SHADOW_ALLOW · 零风险影子记录', pillEn: 'SHADOW_ALLOW · NON-BLOCKING AUDIT',
      rows: [
        { st: 'pass', zh: '止损方向校验', en: 'Stop Direction Sanity', zhD: 'SHORT 止损 91.86 > 入场 84.88', enD: 'SHORT stop 91.86 > entry 84.88', m: 'OK' },
        { st: 'shadow-fail', zh: '分资产止损宽上限', en: 'Per-Asset Stop Ceiling', zhD: 'shadow 模式记录违规但不中断原策略', enD: 'Logged in shadow_blocked_by without halting trade', m: 'WOULD_BLOCK' },
        { st: 'pass', zh: '单笔最大亏损 %', en: 'Max Single-Trade Loss', zhD: '单笔估算风险位于预算内', enD: 'Projected single-trade risk within cap', m: '0.99% <= 1.0%' },
        { st: 'pass', zh: '裸奔旧仓 Fail-Closed', en: 'Unprotected Live Stop Audit', zhD: '全盘在仓止损覆盖核验正常', enD: 'All open stops verified', m: '3/3 VERIFIED' },
        { st: 'pass', zh: '槽位 / 风险簇 / 杠杆帽', en: 'Slot / Cluster / Leverage Caps', zhD: '跨资产簇与杠杆在限额内', enD: 'Cluster slots & gross leverage OK', m: '0.42x <= 3.0x' },
        { st: 'pass', zh: 'FOMC / 美股 ±24h 财报', en: 'FOMC & ±24h Earnings Blackout', zhD: '无近期宏观与财报黑窗冲突', enD: 'No FOMC / earnings conflict', m: 'CLEAR' },
        { st: 'pass', zh: '24h 新鲜度新闻 VETO', en: '24h-Fresh News Catalyst VETO', zhD: '无反向催化告警 · 写入 /metrics 统计', enD: 'Recorded to Prometheus /metrics', m: 'METRIC +1' },
        { st: 'pass', zh: '节假日 / 薄盘禁新开', en: 'Holiday Entry Pause Switch', zhD: 'entry_pause 未启用 · 可一键暂停新开仓', enD: 'entry_pause inactive · ready on demand', m: 'OPEN' }
      ],
      jsonHtml:
        '{\n' +
        '  <span class="tk-key">"rule_version"</span>: <span class="tk-str">"atlas-pretrade-v2.2"</span>, <span class="tk-key">"mode"</span>: <span class="tk-ice">"shadow"</span>,\n' +
        '  <span class="tk-key">"allow"</span>: <span class="tk-ok">true</span>, <span class="tk-key">"would_block"</span>: <span class="tk-ice">true</span>, <span class="tk-key">"decision"</span>: <span class="tk-ice">"SHADOW_ALLOW"</span>,\n' +
        '  <span class="tk-key">"blocked_by"</span>: [], <span class="tk-key">"shadow_blocked_by"</span>: [<span class="tk-ice">"FINAL_STOP_DISTANCE_INVALID"</span>],\n' +
        '  <span class="tk-key">"outcome_type"</span>: <span class="tk-str">"BUSINESS_REJECT"</span>, <span class="tk-key">"audit"</span>: {<span class="tk-key">"seq"</span>: <span class="tk-num">43</span>, <span class="tk-key">"entry_sha256"</span>: <span class="tk-str">"9d09b9b381a0..."</span>}\n' +
        '}'
    },
    aapl: {
      tone: 'deny',
      pillZh: 'DENY · 催化门禁否决', pillEn: 'DENY · CATALYST VETO',
      rows: [
        { st: 'pass', zh: '止损方向校验', en: 'Stop Direction Sanity', zhD: 'SHORT 止损 244.0 > 入场 238.5', enD: 'SHORT stop 244.0 > entry 238.5', m: 'OK' },
        { st: 'pass', zh: '分资产止损宽上限', en: 'Per-Asset Stop Ceiling', zhD: 'AAPL 美股上限 6.0%', enD: 'AAPL equity ceiling 6.0%', m: '2.31% <= 6.0%' },
        { st: 'pass', zh: '单笔最大亏损 %', en: 'Max Single-Trade Loss', zhD: '估算单笔风险在红线内', enD: 'Projected single-trade risk', m: '0.46% <= 1.0%' },
        { st: 'pass', zh: '裸奔旧仓 Fail-Closed', en: 'Unprotected Live Stop Audit', zhD: '在仓 3 笔止损覆盖完整', enD: 'All 3 open stops verified', m: '3/3 VERIFIED' },
        { st: 'pass', zh: '槽位 / 风险簇 / 杠杆帽', en: 'Slot / Cluster / Leverage Caps', zhD: '大科技簇 0/1 槽 · 杠杆合规', enD: 'Megacap 0/1 slot · lev OK', m: '0.50x <= 3.0x' },
        { st: 'pass', zh: 'FOMC / 美股 ±24h 财报', en: 'FOMC & ±24h Earnings Blackout', zhD: '距离财报窗口 T+14d', enD: 'Next earnings T+14d', m: 'CLEAR' },
        { st: 'fail', zh: '24h 新鲜度新闻 VETO', en: '24h-Fresh News Catalyst VETO', zhD: '18 分钟前捕获 $85 亿供应链重磅利多', enD: '$8.5B supply pact detected 18m ago', m: 'VETO · BULLISH' },
        { st: 'pass', zh: '节假日 / 薄盘禁新开', en: 'Holiday Entry Pause Switch', zhD: 'entry_pause 未启用 · 哨兵 PASS', enD: 'entry_pause inactive · Canary PASS', m: 'OPEN' }
      ],
      jsonHtml:
        '{\n' +
        '  <span class="tk-key">"rule_version"</span>: <span class="tk-str">"atlas-pretrade-v2.2"</span>, <span class="tk-key">"mode"</span>: <span class="tk-str">"enforce"</span>,\n' +
        '  <span class="tk-key">"symbol"</span>: <span class="tk-str">"AAPL"</span>, <span class="tk-key">"side"</span>: <span class="tk-str">"SHORT"</span>, <span class="tk-key">"allow"</span>: <span class="tk-bad">false</span>, <span class="tk-key">"decision"</span>: <span class="tk-bad">"DENY"</span>,\n' +
        '  <span class="tk-key">"violations"</span>: [{<span class="tk-key">"policy"</span>: <span class="tk-str">"NEWS_CATALYST_VETO"</span>, <span class="tk-key">"code"</span>: <span class="tk-bad">"CATALYST_VETO_ACTIVE"</span>}],\n' +
        '  <span class="tk-key">"audit"</span>: {<span class="tk-key">"seq"</span>: <span class="tk-num">44</span>, <span class="tk-key">"entry_sha256"</span>: <span class="tk-str">"c14e8fa2093d..."</span>}\n' +
        '}'
    },
    btc: {
      tone: 'allow',
      pillZh: 'ALLOW · 8 层全部通过', pillEn: 'ALLOW · ALL 8 PASSED',
      rows: [
        { st: 'pass', zh: '止损方向校验', en: 'Stop Direction Sanity', zhD: 'LONG 止损 91800 < 入场 94200', enD: 'LONG stop 91800 < entry 94200', m: 'OK' },
        { st: 'pass', zh: '分资产止损宽上限', en: 'Per-Asset Stop Ceiling', zhD: 'BTC 加密上限 8.0%', enD: 'BTC crypto ceiling 8.0%', m: '2.55% <= 8.0%' },
        { st: 'pass', zh: '单笔最大亏损 %', en: 'Max Single-Trade Loss', zhD: '名义 300U · 单笔风险受控', enD: 'Notional 300U · risk controlled', m: '0.76% <= 1.0%' },
        { st: 'pass', zh: '裸奔旧仓 Fail-Closed', en: 'Unprotected Live Stop Audit', zhD: '全部现有持仓止损已核验', enD: 'All open stops verified', m: '3/3 VERIFIED' },
        { st: 'pass', zh: '槽位 / 风险簇 / 杠杆帽', en: 'Slot / Cluster / Leverage Caps', zhD: '加密簇 0/2 槽 · 总杠杆 0.60×', enD: 'Crypto 0/2 slots · lev 0.60x', m: '0.60x <= 3.0x' },
        { st: 'pass', zh: 'FOMC / 美股 ±24h 财报', en: 'FOMC & ±24h Earnings Blackout', zhD: '非 FOMC 黑窗 · 加密无财报冲突', enD: 'No FOMC / earnings conflict', m: 'CLEAR' },
        { st: 'pass', zh: '24h 新鲜度新闻 VETO', en: '24h-Fresh News Catalyst VETO', zhD: '近 24h 无反向重大利空催化', enD: 'No counter-news in last 24h', m: 'PASS' },
        { st: 'pass', zh: '节假日 / 薄盘禁新开', en: 'Holiday Entry Pause Switch', zhD: 'entry_pause 未启用 · 三轨哨兵 PASS', enD: 'entry_pause inactive · 3-track PASS', m: 'OPEN' }
      ],
      jsonHtml:
        '{\n' +
        '  <span class="tk-key">"rule_version"</span>: <span class="tk-str">"atlas-pretrade-v2.2"</span>, <span class="tk-key">"mode"</span>: <span class="tk-str">"enforce"</span>,\n' +
        '  <span class="tk-key">"symbol"</span>: <span class="tk-str">"BTC"</span>, <span class="tk-key">"side"</span>: <span class="tk-str">"LONG"</span>, <span class="tk-key">"allow"</span>: <span class="tk-ok">true</span>, <span class="tk-key">"decision"</span>: <span class="tk-ok">"ALLOW"</span>,\n' +
        '  <span class="tk-key">"outcome_type"</span>: <span class="tk-ok">"PASS"</span>, <span class="tk-key">"violations"</span>: [], <span class="tk-key">"latency_ms"</span>: <span class="tk-num">0.48</span>,\n' +
        '  <span class="tk-key">"audit"</span>: {<span class="tk-key">"seq"</span>: <span class="tk-num">45</span>, <span class="tk-key">"entry_sha256"</span>: <span class="tk-str">"a82f4e11d70c..."</span>}\n' +
        '}'
    }
  };

  var SDK_SNIPPETS = {
    mixin: {
      zh:
        '<code><span class="tk-kw">from</span> atlas_risk_guard <span class="tk-kw">import</span> AtlasGuardMixin\n' +
        '<span class="tk-kw">from</span> freqtrade.strategy <span class="tk-kw">import</span> IStrategy\n\n' +
        '<span class="tk-kw">class</span> <span class="tk-fn">MyAIStrategy</span>(AtlasGuardMixin, IStrategy):\n' +
        '    atlas_guard_url = <span class="tk-str">"http://127.0.0.1:8899"</span>\n' +
        '    atlas_guard_account_id = <span class="tk-str">"main-usdm"</span>\n' +
        '    atlas_guard_mode = <span class="tk-str">"shadow"</span>     <span class="tk-cm"># 先影子试跑，确认 /metrics 后切 enforce</span>\n' +
        '    atlas_guard_timeout = <span class="tk-num">1.0</span>       <span class="tk-cm"># 超时/断连默认 Fail-Closed 拒单</span>\n\n' +
        '    <span class="tk-kw">def</span> <span class="tk-fn">confirm_trade_entry</span>(self, pair, order_type, amount, rate, **kw):\n' +
        '        <span class="tk-kw">return</span> <span class="tk-ok">True</span>  <span class="tk-cm"># __init_subclass__ 自动前置校验，永不因漏写 super() 绕过</span></code>',
      en:
        '<code><span class="tk-kw">from</span> atlas_risk_guard <span class="tk-kw">import</span> AtlasGuardMixin\n' +
        '<span class="tk-kw">from</span> freqtrade.strategy <span class="tk-kw">import</span> IStrategy\n\n' +
        '<span class="tk-kw">class</span> <span class="tk-fn">MyAIStrategy</span>(AtlasGuardMixin, IStrategy):\n' +
        '    atlas_guard_url = <span class="tk-str">"http://127.0.0.1:8899"</span>\n' +
        '    atlas_guard_account_id = <span class="tk-str">"main-usdm"</span>\n' +
        '    atlas_guard_mode = <span class="tk-str">"shadow"</span>     <span class="tk-cm"># validate in shadow, then flip to enforce</span>\n' +
        '    atlas_guard_timeout = <span class="tk-num">1.0</span>       <span class="tk-cm"># explicit timeout, fail_closed=True default</span>\n\n' +
        '    <span class="tk-kw">def</span> <span class="tk-fn">confirm_trade_entry</span>(self, pair, order_type, amount, rate, **kw):\n' +
        '        <span class="tk-kw">return</span> <span class="tk-ok">True</span>  <span class="tk-cm"># __init_subclass__ auto-wraps; missing super() cannot bypass</span></code>'
    },
    decorator: {
      zh:
        '<code><span class="tk-kw">from</span> atlas_risk_guard <span class="tk-kw">import</span> atlas_guard, RiskGateDenied\n\n' +
        '<span class="tk-cm"># 1 行装饰器接入任意 AI / CCXT / 自定义 Python 下单函数（零第三方依赖）</span>\n' +
        '@<span class="tk-fn">atlas_guard</span>(\n' +
        '    url=<span class="tk-str">"http://127.0.0.1:8899"</span>,\n' +
        '    account_id=<span class="tk-str">"ai-desk-1"</span>,\n' +
        '    strategy_id=<span class="tk-str">"breakout-v1"</span>,\n' +
        '    mode=<span class="tk-str">"enforce"</span>,\n' +
        '    raise_on_deny=<span class="tk-ok">True</span>,\n' +
        ')\n' +
        '<span class="tk-kw">def</span> <span class="tk-fn">place_order</span>(symbol, side, entry_price, stop_price, notional_usdt, equity_usdt=<span class="tk-num">1000.0</span>):\n' +
        '    <span class="tk-cm"># 仅在 8 层门禁全部通过（allow=True）时才执行真实下单</span>\n' +
        '    <span class="tk-kw">return</span> exchange.create_order(symbol, side, entry_price)</code>',
      en:
        '<code><span class="tk-kw">from</span> atlas_risk_guard <span class="tk-kw">import</span> atlas_guard, RiskGateDenied\n\n' +
        '<span class="tk-cm"># One-line guard for any AI-generated, CCXT, or custom Python execution script</span>\n' +
        '@<span class="tk-fn">atlas_guard</span>(\n' +
        '    url=<span class="tk-str">"http://127.0.0.1:8899"</span>,\n' +
        '    account_id=<span class="tk-str">"ai-desk-1"</span>,\n' +
        '    strategy_id=<span class="tk-str">"breakout-v1"</span>,\n' +
        '    mode=<span class="tk-str">"enforce"</span>,\n' +
        '    raise_on_deny=<span class="tk-ok">True</span>,\n' +
        ')\n' +
        '<span class="tk-kw">def</span> <span class="tk-fn">place_order</span>(symbol, side, entry_price, stop_price, notional_usdt, equity_usdt=<span class="tk-num">1000.0</span>):\n' +
        '    <span class="tk-cm"># Only runs if all 8 Fail-Closed checks pass (allow=True)</span>\n' +
        '    <span class="tk-kw">return</span> exchange.create_order(symbol, side, entry_price)</code>'
    },
    http: {
      zh:
        '<code><span class="tk-cm"># 1. 一行安装零依赖 PyPI SDK（OIDC + PEP 740 来源证明）</span>\n' +
        'pip install atlas-risk-guard\n\n' +
        '<span class="tk-cm"># 2. 启动零假数据生产认证网关 + 盘前自检 + 节假日 CLI 禁新开</span>\n' +
        'ATLAS_API_TOKEN=<span class="tk-str">"local-secret"</span> atlas-gate-server --standalone-rules-only\n' +
        'atlas-preflight-canary --standalone-rules-only --data-dir data\n' +
        'atlas-entry-pause on --hours 24 --reason <span class="tk-str">"Holiday thin market"</span>\n\n' +
        '<span class="tk-cm"># 3. 校验创世头起完整 SHA-256 / HMAC 审计链 &amp; 导出独立诊断报告</span>\n' +
        'atlas-verify-audit data/pre_trade_audit.jsonl\n' +
        'atlas-audit-report data/pre_trade_audit.jsonl --format html --out report.html</code>',
      en:
        '<code><span class="tk-cm"># 1. Install zero-dependency SDK from PyPI (OIDC + PEP 740 provenance verified)</span>\n' +
        'pip install atlas-risk-guard\n\n' +
        '<span class="tk-cm"># 2. Start clean authenticated production gate + Pre-Flight Canary + CLI holiday pause</span>\n' +
        'ATLAS_API_TOKEN=<span class="tk-str">"local-secret"</span> atlas-gate-server --standalone-rules-only\n' +
        'atlas-preflight-canary --standalone-rules-only --data-dir data\n' +
        'atlas-entry-pause on --hours 24 --reason <span class="tk-str">"Holiday thin market"</span>\n\n' +
        '<span class="tk-cm"># 3. Verify genesis-to-tip SHA-256 / HMAC audit chain &amp; export standalone report</span>\n' +
        'atlas-verify-audit data/pre_trade_audit.jsonl\n' +
        'atlas-audit-report data/pre_trade_audit.jsonl --format html --out report.html</code>'
    }
  };

  var LLMS_URL = (function () {
    try {
      var proto = (window.location && window.location.protocol) || '';
      var host = ((window.location && window.location.hostname) || '').toLowerCase();
      if ((proto === 'https:' || proto === 'http:') && host && host !== 'localhost' && host !== '127.0.0.1' && !/\.github\.io$/.test(host)) {
        return new URL('./llms.txt', window.location.href).href;
      }
    } catch (e) {}
    return 'https://atlasrisk.top/llms.txt';
  })();

  var DICT = {
    zh: {
      title: 'Atlas Risk Cockpit — 本地 8 层量化风控防火墙与多资产作战台',
      brand_sub: '风控驾驶舱',
      nav_prev: '实机终端', nav_arch: 'v2.4 防火墙', nav_verify: '验证账本', nav_inc: '运维日志', nav_price: '版本与买断', nav_faq: 'FAQ', nav_demo: '体验 V5.2 Demo →',
      hero_pill: '跨市场通用 · 不绑币安 · 零依赖风控 SDK + MCP + Agent Skill (SDK v2.4 · MIT)',
      hero_h1: 'AI 能替你写策略，<br />但绝不能让概率模型替你踩刹车。',
      hero_sub: '<strong>券商无关、币种无关、零第三方依赖、不碰下单密钥。</strong>一套本地 <strong>Fail-Closed 下单前风控防火墙</strong>，原生兼容 <strong>Hyperliquid · IBKR · MT5 外汇/Prop Firm · Alpaca · VnPy 期货 · Freqtrade · CCXT · Kronos / LLM 策略</strong>（双向预占、账户熔断、<code>shadow/enforce</code>、<code>entry_pause</code> 与 SHA-256/HMAC 审计）+ <strong>V5.2 作战台</strong>。',
      cta_demo: '进入 V5.2 在线 Demo →', cta_price: '对比开源与商业版', cta_gh: 'SDK & MCP v2.4 (MIT) ↗',
      p1_k: '8 层 Fail-Closed', p1_v: '含节假日/薄盘一键禁新开 entry_pause；配置损坏、超时或漏挂止损默认拒单',
      p2_k: 'Pre-Flight Canary', p2_v: '开盘前纯只读三轨自检哨兵 + Shadow 零风险影子试跑与独立诊断报告',
      p3_k: 'SHA-256 / HMAC', p3_v: '跨进程锁 fsync 追加 SHA-256 / 可选 HMAC 审计链，内置 Prometheus 指标',
      p4_k: '31 合约 · 零托管', p4_v: '100% 本地运行，31 合约衍生品脉冲 + 纯 SVG 多空仪 + 2×4 风险簇矩阵',
      ai_badge: 'AI AGENT 1-PROMPT SETUP',
      ai_tools: '复制发给 Claude Code / Cursor / Codex / Antigravity · 60 秒自动本地部署并核验',
      ai_spec: '查看 llms.txt ↗',
      ai_copy: '一键复制发给 AI',
      ai_copied: '已复制指令，去粘贴给 AI ✓',
      ai_prompt: '请运行 npx skills add cezzv0816-max/atlas-risk-guard 或阅读 ' + LLMS_URL + '，帮我在本地安装 atlas-risk-guard v2.4.0，先运行 atlas-redteam-demo 现场验证 6 项红队攻防拦截，再按 shadow 影子模式为当前交易脚本或 MCP 工具接入确定性盘前风控并运行 atlas-preflight-canary 核验。',
      vb_pill: '公开前向验证账本 · 90 天冻结期',
      vb_desc: '零初始资金披露 · 预注册规则 SHA-256 1b63bf01...7c96 · 36/36 对抗单测 PASS · 每 14 天公开纯收益率（%）与回放一致率',
      vb_cta: '核验规则哈希与双周账本 →',
      tab_console: '机构极简暗黑', tab_wall: '空间壁纸模式', tab_intel: '情报归因 & 纯比例曲线', tab_gate: '门禁压测 & 哨兵', tab_portal: '全息空间引导页',
      auto_on: '轮播中', auto_off: '已暂停', zoom_btn: '全屏放大',
      arch_title: '1 行装饰器或 Mixin，给任何量化策略装上本地防爆气囊',
      arch_sub: '不侵入策略核心、不交出下单密钥。先以 shadow 模式零风险试跑，配盘前只读哨兵与节假日一键暂停开仓，核验 SHA-256 审计链后再切 enforce。',
      wb_l_title: '8 层 Fail-Closed 校验链路（自动轮播 · 悬停暂停）',
      wb_flow: '私有策略 (仅本地环回调用) → 8 层门禁校验',
      code_copy: '复制代码', code_copied: '已复制 ✓',
      rc_nbis: 'DENY · NBIS 宽止损', rc_shadow: 'SHADOW · 影子试跑', rc_aapl: 'DENY · AAPL VETO', rc_btc: 'ALLOW · BTC 放行',
      try_gate_link: '去 Demo 亲自实测 →',
      inc_title: '每一条红线，都沉淀自真实 7×24 运维日志与可复现消融实验',
      inc_disc: '以下记录已隐去账户绝对金额，仅披露风控拦截与自愈工程机制，不构成任何盈利展示或收益承诺。',
      inc1_t: '突发 85 亿美元本土供应协议，自动拦下逆新闻空单',
      inc1_d: 'AAPL 距 4h 触发线仅 0.66%、15m 波动骤增至常态 2.5 倍时，催化模块捕获供应链重磅利多并判定 MAJOR_CATALYST_BULLISH，自动拒绝逆新闻做空。',
      inc1_f: '24h 新鲜度 + 逆催化 VETO',
      inc2_t: '高波动标的止损宽达 8.22%，触发美股 6% 硬上限拒单',
      inc2_d: 'NBIS 触发 84.88 时结构止损位于 91.86（止损宽 8.22% 超出美股 6.0% 上限），门禁按 Fail-Closed 原则直接拒单并写入 fsync 哈希链审计。',
      inc2_f: '分资产止损天花板 (6% / 8%)',
      inc3_t: '根治长期运行下的 SQLite WAL 膨胀与旧闻重推误杀',
      inc3_d: '多周无人值守暴露出 WAL 堆积致磁盘告急、以及新闻源重推 >24h 旧闻引发误杀两类隐蔽故障，已沉淀为开箱即用的 systemd 巡检套件与 24h 新鲜度硬过滤。',
      inc3_f: '心跳自愈 / 磁盘 / WAL 巡检',
      inc4_t: '3 秒本地可复现：止损天花板门禁 OFF vs ON 消融脚本',
      inc4_d: '运行 <code>python examples/ablation_stop_ceiling.py</code>，在完全相同的 60 笔合成高 Beta 数据集上对比门禁关闭与开启时的单笔最大亏损、最大回撤与拦截统计（零第三方依赖）。',
      inc4_f: '零依赖 · 60 笔合成集实测',
      feat_title: '所见即所得：SDK v2.4 与 V5.2 驾驶舱全部实装可验证',
      feat_sub: '拒绝画饼与未实装承诺。以下 9 个模块均对应具体源码、测试与端到端界面，可直接本地运行、手机安装或在线 Demo 体验。',
      f1_t: '零依赖 v2.4 风控内核、MCP 与 Agent Skill（MIT）',
      f1_d: '14 条可插拔规则、双向开平仓预占、双角色 Token、最小权限 atlas-mcp-server、npx skills add 标准 Skill、10 秒免密钥 atlas-redteam-demo 与 5 大只读券商适配器。',
      f2_t: '盘前自检哨兵、SHA-256 哈希链 & /metrics',
      f2_d: '新增 Pre-Flight Canary 盘前只读三轨体检探针、atlas-audit-report 独立诊断报告、verify_audit 链校验与 Grafana/Prometheus 模板。',
      f3_t: 'V5.2 31 合约衍生品脉冲 & CSP 纯 SVG 多空仪',
      f3_d: '实时监控全盘 31 合约资金费率、4h OI 与大户多空异动，展开可排序全景矩阵；右栏纯 SVG 比例仪与 TradingView 4.2.3 K 线全严格 CSP 兼容。',
      f4_t: '组合风控治理栏 & 2×4 跨资产风险簇矩阵',
      f4_d: '同屏监控大盘体制状态、滚动 Beta 敞口帽、跨资产同向风险上限与三灯防退化监控，8 大风险簇限仓与静默原因一目了然。',
      f5_t: '硬件指纹加密只读保险箱 & 纯比例资金复盘',
      f5_d: '商业版只读同步币安期货余额、持仓与交易所挂单止损覆盖率；密钥经本机指纹加密落盘、前端永不回显，绝不索取下单或提现权限。',
      f6_t: 'AI 催化 VETO 引擎、Windows 托盘包 & systemd 套件',
      f6_d: '商业版开箱即享自动 AI 异动归因、FOMC 黑窗与财报 ±24h 实时源、免黑框 Windows .exe 托盘启动器及 Linux 7×24 自愈看门狗。',
      f7_t: '星穹动态引导页 & 引导页/控制台独立壁纸',
      f7_d: '全息水母神经弧阵引导页（1–5 快捷键直达），支持上传本地图片与 MP4/WebM 动态视频壁纸（≤64MB），按 M 键秒切机构纯黑与严格 0 泄漏中英双语。',
      f8_t: '自定义币安永续观察列表（+ 自选实时拉 K 线）',
      f8_d: '在默认 31 合约外点击左侧「+ 自选」或搜索直添任意币安 USDT 永续（如 DOGE / BNB / SUI / 1000PEPE），实时核验并拉取 4 周期 K 线、EMA200 与大户多空比。',
      f9_t: '原生 Android 客户端、桌面玻璃 HUD 小组件 & PWA',
      f9_d: '零依赖原生安卓端（Obsidian Hub、31 合约拥挤度雷达抽屉、Keystore 加密认证、桌面半透明健康环形 HUD 小组件与云端签名 APK），iOS/安卓浏览器同步支持 PWA。',
      price_title: '核心门禁 MIT 开源免费 · 商业运维套件一次买断',
      price_sub: '先用免费 MIT 开源版 SDK v2.4（`pip install atlas-risk-guard` · `atlas-redteam-demo` · MCP & Skill）与四平台 V5.2 控制台及在线 Demo 零成本验证，需要开箱即用的只读实盘采集、AI 催化引擎与 7×24 运维套件再按需买断。',
      one_time: ' 买断',
      t0_tag: 'MIT 开源 · SDK + MCP + Skill 全开放', t0_name: 'Open-Source SDK v2.4', t0_unit: ' / 永久免费', t0_ren: 'Python 3.10+ 零依赖 · GitHub / PyPI / 4 平台安装包全公开',
      t0_1: '完整本地 Fail-Closed 门禁内核（14 条规则 / 双向预占 / 账户熔断 / enforce & shadow / entry_pause / params_by）',
      t0_2: '最小权限 atlas-mcp-server + Agent Skill (SKILL.md) + 10 秒 atlas-redteam-demo + 5 大只读券商适配器',
      t0_3: 'V5.2 四平台安装包（Win/Linux/macOS/197KB Android APK）与确定性消融脚本',
      t0_n1: '不含币安只读实盘采集、硬件加密保险箱与商业 Pro 托盘套件',
      t0_n2: '不含自动 AI 催化 VETO 情报源与 Linux systemd 7×24 自愈套件',
      t0_btn: '获取 MIT SDK v2.4 (GitHub)',
      t1_tag: '个人实盘 & Prop Firm 监控', t1_name: 'Pro Ops 专业版', t1_ren: '约 ¥1,400 · 含首年更新 · 次年可选 $69/年',
      t1_1: '包含 SDK v2.4 全套门禁内核、最小权限 MCP、Agent Skill 与 5 大只读适配器（MT5 / Hyperliquid / IBKR / Bybit / Binance）',
      t1_2: '开箱即用实盘只读采集（净值 / 持仓 / 挂单硬止损核验 / 实时纯比例曲线）与 FTMO / Topstep / Apex 防爆号预设',
      t1_3: '本机硬件指纹加密 API 保险箱 + 可视化风控参数热更新面板',
      t1_4: 'Windows .exe 托盘一键包 + Docker + 双语 PDF 手册 + RSA-2048 双设备授权',
      t1_n1: '不含自动 AI 催化 VETO / 15m 异动归因引擎与 systemd 7×24 自愈套件',
      t1_btn: '获取 Pro 授权 ($199)',
      t2_tag: '主力推荐 · 7×24 无人值守防爆', t2_name: 'Macro 无人值守完整版', t2_ren: '约 ¥2,500 · 含首年更新 · 次年可选 $99/年',
      t2_1: '包含 Pro Ops 专业版全部功能（含 Windows 托盘包与只读实盘采集）',
      t2_2: '自动 AI 新闻催化 VETO + 15m 涨跌异动归因引擎 + FOMC/财报 ±24h 实时源',
      t2_3: 'Linux systemd 7×24 自愈守护套件（心跳 / 磁盘 / SQLite WAL 检查点）',
      t2_4: '私有自托管 Telegram / Discord 实时告警 Bot + 48h 邮件技术支持',
      t2_n1: '不含白标去品牌定制与 1 对 1 远程 VPS 部署协助',
      t2_btn: '获取 Macro 完整版 ($349)',
      t3_tag: '工作室 / 社区 / 机构团队', t3_name: 'White-Label 白标版', t3_ren: '约 ¥7,200 · 含首年更新 · 次年可选 $199/年',
      t3_1: '包含 Macro 无人值守完整版全部功能',
      t3_2: '专属品牌名、Logo、壁纸主题与免责页脚全驱动白标定制',
      t3_3: '完整私有化部署手册、多租户配置模板与团队交付支持',
      t3_4: '1 对 1 远程 VPS 部署协助与私有策略门禁接入指导',
      t3_btn: '获取白标定制版 ($999)',
      delivery_note: '支持海外多币种加密一键结账（NOWPayments · USDC/USDT/BTC/ETH/SOL，非托管直达 Arbitrum USDC 钱包）、0 手续费 EVM 链上直付，以及国内爱发电（微信 / 支付宝）官方收银台，交付最新 V5.2 完整商业安装包 + RSA-2048 双设备激活码 + 双语 PDF 手册。',
      presales_tg_txt: '需要 1 对 1 定制券商对账 / Prop Firm（FTMO · Topstep · Apex）防爆号防线 / TradingAgents & MCP 私有部署？（一口价 $299 / ¥2,100 起）',
      presales_pay_btn: '立即在线下单 ($299 / ¥2,100) →',
      presales_tg_btn: '售前直聊 (@AtlasRISK) ↗',
      cmp_col0: 'SDK v2.4 · Cockpit V5.2 真实代码交付模块', cmp_col1: '开源版 ($0)', cmp_col2: 'Pro ($199)', cmp_col3: 'Macro ($349)', cmp_col4: 'White-Label ($999)',
      r1: '本地 8 层 Fail-Closed 门禁 API（enforce/shadow + 节假日 entry_pause + params_by）',
      r2: 'Pre-Flight Canary 盘前哨兵 + AtlasGuardMixin + @atlas_guard + 零依赖 SDK',
      r3: 'Prometheus /metrics、Grafana 模板、SHA-256 哈希链审计与 atlas-audit-report CLI',
      r4: 'V5.2 TradingView 终端（31 合约脉冲 / 哨兵治理栏 / SVG 多空仪 / 2×4 风险簇）',
      r5: '零密钥币安公开行情脚本、Freqtrade 桥接与 3 秒止损上限消融脚本',
      r6: '币安期货只读实盘采集（余额 / 持仓 / 交易所硬止损覆盖率核验）',
      r7: '本机硬件指纹加密 API 保险箱 & 可视化风控参数热更新面板',
      r8: 'Windows .exe 托盘一键包 + 双语 PDF 运维手册 + 48h 邮件支持',
      r9: '自动 AI 新闻催化 VETO、15m 异动归因引擎与 FOMC / 财报 ±24h 实时源',
      r10: 'Linux systemd 7×24 自愈守护套件（心跳 / 磁盘 / SQLite WAL）+ 私有 Bot',
      r10_o: '基础提醒脚本',
      r11: '白标去品牌（品牌名 / Logo / 页脚）& 1 对 1 远程 VPS 部署接入指导',
      faq_title: '常见技术与安全问题',
      faq_sub: '关于风控边界定位、shadow 零风险试运行、开源 vs 商业版差异与授权交付的直白回答。',
      fq1: 'Atlas 会替我自动下单或售卖交易策略吗？',
      fa1: '不会。Atlas 是严格的本地交易前风控门禁与多资产只读观测终端，不售卖交易策略、不承诺任何收益，也绝不索取交易所的下单或提现权限。策略与执行权永远留在你自己的独立进程中。',
      fq2: '期货、外汇、美股（IBKR / MT5 / Hyperliquid / VnPy）或 AI 策略都能接吗？',
      fa2: '完全可以，不需要币安账户。内核 PreTradeRiskGate 仅做纯本地无量纲风险计算（USD / EUR / CNY / USDC / USDT 通用），仓库 examples/ 已内置 Kronos 大模型、Hyperliquid 链上永续、MT5 外汇/Prop Firm（FTMO/Topstep）、IBKR 美股期货与 VnPy 国内期货零依赖桥接示例；建议先以 shadow 影子模式试跑 7 天再一键切 enforce。',
      fq3: '核心 8 层门禁都已经 MIT 开源了，Pro / Macro 商业版解决什么痛点？',
      fa3: '开源版让你零门槛审查并跑通核心风控门禁与 V5.2 前端；Pro ($199) 提供开箱即用的币安只读实盘采集、硬件指纹加密保险箱、实时资金曲线与 Windows .exe 托盘包；Macro ($349) 进一步交付全自动 AI 新闻催化 VETO、15m 异动归因、FOMC/财报源与 Linux systemd 7×24 自愈看门狗及盘前哨兵定时套件，省去数周数据与运维搭建成本。',
      fq4: 'SHA-256 / HMAC 审计日志和 Prometheus /metrics 有什么用？',
      fa4: '每次门禁决策都会通过跨进程锁 O_APPEND + fsync 写入带单调序号、config_sha256 与前序哈希的 JSONL 凭证；默认校验创世头防删行，配置 ATLAS_AUDIT_HMAC_KEY 可防本机伪造重算（配合异机投递/外部锚定防删尾）；/metrics 原生暴露请求量、拒单原因与延迟直方图，可直接接入 Grafana。',
      fq5: '需要把交易所 API 密钥上传到任何云端服务器吗？',
      fa5: '完全不需要。Atlas 100% 运行在你的 Windows 电脑、Mac 或私有 Linux VPS 上，零云端托管。商业版仅需只读 API 权限，本机硬件指纹加密落盘且前端永不回显。',
      fq6: '购买商业版后如何交付？支持哪些支付方式？',
      fa6: '海外支持 NOWPayments 多币种自动结账（USDC / USDT / BTC / ETH / SOL，结算至 Arbitrum USDC）与 0 费率 EVM 链上直付；国内支持爱发电官方收银台（微信 / 支付宝直付）。核验到账后 24 小时内发送最新 V5.2 完整商业包、双语 PDF 部署手册与 RSA-2048 双设备授权码。',
      ck_title: '获取正版自托管授权（SDK v2.4 · V5.2）',
      ck_tab_usdt: '加密支付（NOWPayments / USDC·USDT）',
      ck_tab_creem: '微信 / 支付宝（爱发电官方收银台）',
      ck_nowp_lbl: '推荐方式 · NOWPayments 多币种自动结账（非托管 · 支持留邮箱回执）',
      ck_nowp_go: '一键进入 NOWPayments 结账（USDC / USDT / BTC / ETH / SOL）→',
      ck_nowp_note: '支持上百种主流加密资产自动换算，非托管结算至官方 Arbitrum USDC 钱包；结账时填写收件邮箱即可核验发包。',
      ck_s1: '备选方式（0% 手续费）· EVM 链上直付（USDC / USDT）',
      ck_net: '支持网络：Arbitrum One（推荐 USDC/USDT）/ Base / BNB Smart Chain (BEP20) / Ethereum (ERC20)',
      ck_s2: '核验发包 · 发送订单号或交易哈希 (TxID) 获取安装包与激活码',
      ck_copy: '复制',
      ck_note: '付款后将「版本 + 订单号 / 交易哈希 (TxID) + 可选本机指纹」发至上方邮箱或官方 Telegram @AtlasRISK，核验到账后 24h 内交付最新 V5.2 完整商业包（国内夸克网盘 + 全球 Google Drive）+ RSA-2048 双设备激活码 + 双语 PDF 手册。',
      ck_tg_usdt: 'Telegram 极速发凭证核验 (@AtlasRISK) ↗',
      ck_mailto: '一键打开邮件发送凭证 →',
      ck_copied_addr: '钱包地址已复制，请核对 Arbitrum / Base / BEP20 / ERC20 网络',
      ck_copied_email: '邮箱已复制：cezzv0816@gmail.com',
      ck_creem_ready: '国内用户推荐通过爱发电官方收银台支付（支持微信支付 / 支付宝，人民币一次性买断）。付款后将「爱发电订单号 + 收件邮箱」发送至 cezzv0816@gmail.com 或 Telegram @AtlasRISK，24 小时内交付最新 V5.2 商业包与授权说明。',
      ck_creem_wait: 'White-Label 白标版包含 1 对 1 品牌定制与远程部署排期，建议先通过 Telegram @AtlasRISK 或邮件沟通交付范围，支持人民币对公/扫码与链上 USDC/USDT 结算。',
      ck_creem_go: '前往爱发电支付（支持微信 / 支付宝）→',
      ck_afdian_home: '访问爱发电官方电铺主页 (afdian.com/a/atlasC) ↗',
      ck_creem_switch: '切换至加密支付（NOWPayments / USDC·USDT）',
      ck_creem_tg: 'Telegram 沟通交付细节 (@AtlasRISK) ↗',
      ck_creem_mail: '邮件联系 / 申请交付单据',
      disclaimer: '<strong>免责声明：</strong>本软件仅用于本地交易前风控参数校验、行情可视化与只读运维观测，不构成任何投资、财务或交易建议，亦不保证任何策略盈利。所有实盘操作均由用户自有账户与自有代码独立执行，风险自担。',
      official_notice: '<strong>官方唯一声明：</strong>本项目官方唯一地址为 <a href="https://atlasrisk.top/" rel="noopener"><code>atlasrisk.top</code></a>、<a href="https://github.com/cezzv0816-max/atlas-risk-guard" target="_blank" rel="noopener"><code>github.com/cezzv0816-max/atlas-risk-guard</code></a>（独立 SDK / MCP / Skill v2.4）、<a href="https://github.com/cezzv0816-max/atlas-risk-cockpit" target="_blank" rel="noopener"><code>github.com/cezzv0816-max/atlas-risk-cockpit</code></a>（V5.2 面板、四平台安装包与验证账本）、<a href="https://pypi.org/project/atlas-risk-guard/" target="_blank" rel="noopener"><code>pypi.org/project/atlas-risk-guard</code></a>、<a href="https://afdian.com/a/atlasC" target="_blank" rel="noopener"><code>afdian.com/a/atlasC</code></a>（国内爱发电官方电铺）与唯一官方 Telegram <code>t.me/AtlasRISK</code>（绝不主动私聊，绝不索要 API Secret 或助记词），与任何第三方喊单或代操网站无关。'
    },
    en: {
      title: 'Atlas Risk Guard & Cockpit — Local Fail-Closed Pre-Trade Risk Firewall',
      brand_sub: 'RISK COCKPIT',
      nav_prev: 'Console', nav_arch: 'v2.4 Firewall', nav_verify: 'Audit Ledger', nav_inc: 'Post-Mortems', nav_price: 'Pricing', nav_faq: 'FAQ', nav_demo: 'Live V5.2 Demo →',
      hero_pill: 'Broker-Agnostic · No Binance Required · Zero-Dep Risk SDK + MCP + Agent Skill (SDK v2.4 · MIT)',
      hero_h1: 'AI Writes Your Strategy.<br />Never Let a Probabilistic Model Guard Your Stops.',
      hero_sub: '<strong>Broker-agnostic, currency-agnostic (USD/EUR/CNY/USDC), zero dependencies, zero custody of trade keys.</strong> Local <strong>Fail-Closed Pre-Trade Risk Firewall</strong> for <strong>Hyperliquid · IBKR · MetaTrader 5 (Forex/Prop) · Alpaca · VnPy · Freqtrade · CCXT · Kronos / LLM bots</strong> + <strong>V5.2 Multi-Asset Cockpit</strong>.',
      cta_demo: 'Launch V5.2 Demo →', cta_price: 'Compare Editions', cta_gh: 'SDK & MCP v2.4 ↗',
      p1_k: '8-Layer Fail-Closed', p1_v: 'Includes holiday/thin-market entry_pause switch; broken config or timeout defaults to deny',
      p2_k: 'Pre-Flight Canary', p2_v: 'Read-only pre-session 3-track self-check + non-blocking shadow mode & audit reports',
      p3_k: 'SHA-256 / HMAC', p3_v: 'Cross-process locked fsynced SHA-256 / optional HMAC audit chain + Prometheus /metrics',
      p4_k: '31 Pairs · Zero Custody', p4_v: '100% local runtime: Derivatives Pulse Bar, CSP-safe SVG gauge & 2×4 Risk Clusters',
      ai_badge: 'AI AGENT 1-PROMPT SETUP',
      ai_tools: 'Paste into Claude Code / Cursor / Codex / Antigravity · local shadow deploy in 60s',
      ai_spec: 'Inspect llms.txt ↗',
      ai_copy: 'Copy Prompt for AI',
      ai_copied: 'Copied! Paste to your AI ✓',
      ai_prompt: 'Install the Atlas Agent Skill via `npx skills add cezzv0816-max/atlas-risk-guard` (or read ' + LLMS_URL + '), install `atlas-risk-guard` v2.4.0, run `atlas-redteam-demo` to verify all 6 live red-team blocks, then wrap my bot or MCP order tool in non-blocking shadow mode and verify with `atlas-preflight-canary`.',
      vb_pill: 'PUBLIC FORWARD AUDIT · 90-DAY FREEZE',
      vb_desc: 'Zero balances shown · Pre-registered ruleset SHA-256 1b63bf01...7c96 · 36/36 adversarial tests PASS · Bi-weekly pure-% & replay parity',
      vb_cta: 'Inspect Audit Ledger →',
      tab_console: 'Obsidian Dark Desk', tab_wall: 'Spatial Wallpaper', tab_intel: 'Attribution & % Curve', tab_gate: 'Gate & Canary', tab_portal: 'Spatial Portal',
      auto_on: 'Playing', auto_off: 'Paused', zoom_btn: 'Full Screen',
      arch_title: 'One Mixin or Decorator. Add a Local Fail-Closed Airbag to Any Strategy.',
      arch_sub: 'Keep your strategy 100% private and keep execution keys local. Validate non-blocking in shadow mode with Pre-Flight Canary & holiday entry_pause, then flip to enforce.',
      wb_l_title: '8-Layer Fail-Closed Evaluation Chain (Auto-Play · Hover to Pause)',
      wb_flow: 'Your Private Strategy (Loopback Only) → 8-Layer Risk Firewall',
      code_copy: 'Copy Code', code_copied: 'Copied ✓',
      rc_nbis: 'DENY · NBIS Stop', rc_shadow: 'SHADOW · Dry Run', rc_aapl: 'DENY · AAPL VETO', rc_btc: 'ALLOW · BTC Pass',
      try_gate_link: 'Test Live in Demo →',
      inc_title: 'Every Guardrail Extracted From Real 24/7 Ops Logs & Reproducible Ablation',
      inc_disc: 'Dollar balances are omitted. Engineering disclosures below illustrate risk-interception mechanics only and make no profitability claim.',
      inc1_t: 'Breaking $8.5B Supply Pact Blocked a Counter-News Short',
      inc1_d: 'When AAPL spiked 2.5× normal 15m volatility 0.66% from a 4h short trigger, the catalyst gate detected MAJOR_CATALYST_BULLISH and automatically refused the counter-news short.',
      inc1_f: '24h Freshness + Catalyst VETO',
      inc2_t: 'High-Beta 8.22% Structural Stop Blocked by 6% Equity Ceiling',
      inc2_d: 'NBIS triggered at 84.88 with a structural stop at 91.86 (8.22% > 6.0% equity ceiling). The Fail-Closed gate rejected the wide-stop chase entry and logged a hash-chained receipt.',
      inc2_f: 'Per-Asset Stop Ceiling (6% / 8%)',
      inc3_t: 'Hardened Against Overnight SQLite WAL Bloat & Stale-News Replay',
      inc3_d: 'Multi-week unattended runs surfaced disk pressure from WAL growth and >24h replayed news causing false vetoes — now shipped as systemd watchdogs and a strict 24h freshness boundary.',
      inc3_f: 'Heartbeat / Disk / WAL Watchdog',
      inc4_t: 'Reproduce Locally in 3 Seconds: Stop-Ceiling Ablation Study',
      inc4_d: 'Run <code>python examples/ablation_stop_ceiling.py</code> to test Gate OFF vs Gate ON on the same 60-trade synthetic high-beta dataset and compare worst single-trade loss & max drawdown (zero pip deps).',
      inc4_f: 'Zero Deps · 60-Trade Dataset',
      feat_title: 'What You See Is Shipped: Audited in SDK v2.4 & V5.2 Cockpit',
      feat_sub: 'No vaporware. Every capability below maps directly to shipped source files, unit tests, 4-OS builds, and the live Demo.',
      f1_t: 'Zero-Dep v2.4 Risk Kernel, MCP & Agent Skill (MIT)',
      f1_d: '14 pluggable Fail-Closed rules, bidirectional reservations, dual-role auth, least-privilege atlas-mcp-server, Agent Skill (SKILL.md), 10s zero-key atlas-redteam-demo, and 5 read-only adapters.',
      f2_t: 'Pre-Flight Canary, SHA-256 Chain & /metrics',
      f2_d: 'Read-only Pre-Flight Canary 3-track self-check, atlas-audit-report HTML/MD exporter, verify_audit CLI, and Grafana/Prometheus templates.',
      f3_t: 'V5.2 31-Contract Derivatives Pulse & Pure SVG Gauge',
      f3_d: 'Track funding rates, 4h OI spikes & top-trader positioning across 31 contracts with a sortable matrix drawer and strict-CSP pure SVG gauges.',
      f4_t: 'Portfolio Governance Bar & 2×4 Risk Cluster Matrix',
      f4_d: 'Monitor benchmark regime, rolling Beta exposure caps, directional risk limits, 3-light stability watch, and 8 cross-asset correlation clusters.',
      f5_t: 'Hardware-Encrypted Read-Only Vault & Pure-% Review',
      f5_d: 'Commercial read-only Binance Futures collector verifies live balances, open stops & pure-% equity curves with local hardware-key encryption.',
      f6_t: 'AI Catalyst VETO Engine, Windows Tray & systemd Kit',
      f6_d: 'Turnkey commercial AI anomaly attribution, FOMC & ±24h earnings feeds, console-free Windows .exe tray launcher & Linux 24/7 watchdogs.',
      f7_t: 'Spatial Portal & Independent Image/MP4 Wallpapers',
      f7_d: '5-node holographic portal (keys 1–5) with independent Portal & Console wallpaper uploaders (JPG/PNG/MP4 ≤64MB), M-key Obsidian mode & strict 0-leak ZH/EN UI.',
      f8_t: 'Custom Binance Futures Watchlist (+ Watch Live K-Lines)',
      f8_d: 'Add any Binance USDT-M perpetual (DOGE, BNB, XRP, SUI, 1000PEPE) right from the sidebar or empty search to stream live 4-timeframe K-lines, EMA200 & ratios.',
      f9_t: 'Native Android App (v1.5.3), Glass HUD Widget & PWA',
      f9_d: 'Zero-dep native Android client with Obsidian Hub, 31-pair crowding radar bottom sheets, Keystore AES-GCM auth, home-screen glass HUD widget & Cloud CI APK — plus mobile PWA.',
      price_title: 'Core Risk Gate Free Under MIT · One-Time Commercial Kits',
      price_sub: 'Validate your full workflow with the free MIT SDK v2.4 (pip install atlas-risk-guard · atlas-redteam-demo · MCP & Skill) & 4-OS V5.2 UI first. Upgrade once when you want turnkey read-only live collection, AI catalyst feeds, Windows tray packaging, and 24/7 systemd self-healing.',
      one_time: ' one-time',
      t0_tag: 'MIT Open-Source · SDK + MCP + Skill', t0_name: 'Open-Source SDK v2.4', t0_unit: ' / forever', t0_ren: 'Python 3.10+ Zero Deps · GitHub, PyPI & 4-OS Releases',
      t0_1: 'Full local Fail-Closed Risk Kernel (14 rules, bidirectional reservations, circuit breakers, enforce/shadow, entry_pause, params_by)',
      t0_2: 'Least-privilege atlas-mcp-server + Agent Skill (SKILL.md) + 10s atlas-redteam-demo + 5 Read-Only Broker Adapters',
      t0_3: 'V5.2 4-OS MIT Releases (Win/Linux/macOS/197KB Android APK) & Ablation Script',
      t0_n1: 'No live read-only Binance collector, encrypted vault, or commercial Pro Windows tray',
      t0_n2: 'No automated AI Catalyst VETO feed or Linux systemd 24/7 watchdog kit',
      t0_btn: 'Get MIT SDK v2.4 (GitHub)',
      t1_tag: 'Live Desk & Prop Firm Guard', t1_name: 'Pro Ops Edition', t1_ren: '1st-year updates included · optional $69/yr',
      t1_1: 'Everything in SDK v2.4, least-privilege MCP, Agent Skill & 5 read-only adapters (MT5 / Hyperliquid / IBKR / Bybit / Binance)',
      t1_2: 'Turnkey live read-only collector (balance, positions, verified stops & % curve) + FTMO / Topstep / Apex anti-blowup presets',
      t1_3: 'Hardware-encrypted local API vault + live risk-rule control panel',
      t1_4: 'Windows .exe tray launcher + Docker + bilingual PDF guide + RSA-2048 2-device key',
      t1_n1: 'No automated AI Catalyst VETO / 15m attribution engine or systemd 24/7 kit',
      t1_btn: 'Get Pro License ($199)',
      t2_tag: 'Recommended · 24/7 Unattended Ops', t2_name: 'Macro Unattended', t2_ren: '1st-year updates included · optional $99/yr',
      t2_1: 'Everything in Pro Ops Edition (Windows tray + read-only live collector)',
      t2_2: 'Automated AI News Catalyst VETO + 15m anomaly attribution + FOMC/Earnings ±24h feeds',
      t2_3: 'Linux systemd 24/7 self-healing kit (heartbeat / disk / SQLite WAL checkpoint)',
      t2_4: 'Private self-hosted Telegram / Discord alert bot + 48h email support SLA',
      t2_n1: 'No white-label rebranding or 1-on-1 remote VPS onboarding',
      t2_btn: 'Get Macro Edition ($349)',
      t3_tag: 'Desks / Communities / Teams', t3_name: 'White-Label Edition', t3_ren: '1st-year updates included · optional $199/yr',
      t3_1: 'Everything in Macro Unattended Edition',
      t3_2: 'Custom brand name, logo, theme wallpaper & disclaimer footer via branding.json',
      t3_3: 'Private deployment runbook & multi-tenant configuration templates',
      t3_4: '1-on-1 remote VPS onboarding & private strategy gate integration support',
      t3_btn: 'Get White-Label ($999)',
      delivery_note: 'Supports 24/7 non-custodial multi-crypto checkout via NOWPayments (USDC / USDT / BTC / ETH / SOL settling to Arbitrum USDC), 0%-fee direct EVM wallet transfer, and Afdian RMB checkout (WeChat Pay / Alipay). Delivers latest V5.2 commercial bundle + RSA-2048 2-device key + bilingual PDF guide.',
      presales_tg_txt: 'Need a custom broker reconciler (MT5 / Hyperliquid / IBKR), Prop Firm anti-blowup desk, or TradingAgents/MCP setup? Fixed-price onboarding ($299 / ¥2,100+):',
      presales_pay_btn: 'Book & Pay Online ($299 / ¥2,100) →',
      presales_tg_btn: 'Pre-Sales Chat (@AtlasRISK) ↗',
      cmp_col0: 'Shipped SDK v2.4 · Cockpit V5.2 Deliverable Module', cmp_col1: 'MIT ($0)', cmp_col2: 'Pro ($199)', cmp_col3: 'Macro ($349)', cmp_col4: 'White-Label ($999)',
      r1: 'Local 8-Layer Fail-Closed Gate API (enforce/shadow + holiday entry_pause + params_by)',
      r2: 'Pre-Flight Canary Probe + Freqtrade AtlasGuardMixin + @atlas_guard Zero-Dep SDK',
      r3: 'Prometheus /metrics, Grafana JSON, SHA-256 Audit Chain & atlas-audit-report CLI',
      r4: 'V5.2 TradingView UI (31-Pair Pulse / Canary Governance Bar / SVG Gauge / 2×4 Clusters)',
      r5: 'Zero-Key Binance Public Feed, Freqtrade Bridge & 3s Stop-Ceiling Ablation',
      r6: 'Live Read-Only Binance Futures Collector (Balance, Positions & Verified Stops)',
      r7: 'Hardware-Encrypted Local API Vault & Live Risk Parameter Control Panel',
      r8: 'Windows .exe Tray Launcher + Bilingual PDF Ops Manual + 48h Email Support',
      r9: 'Automated AI News Catalyst VETO, 15m Attribution & FOMC/Earnings ±24h Feeds',
      r10: 'Linux systemd 24/7 Self-Healing Kit (Heartbeat / Disk / WAL) + Private Bot',
      r10_o: 'Basic alert script',
      r11: 'White-Label Rebranding (Name / Logo / Footer) & 1-on-1 Remote VPS Setup',
      faq_title: 'Technical & Security FAQ',
      faq_sub: 'Direct answers on risk boundaries, zero-risk shadow rollout, MIT vs. commercial deliverables, and licensing.',
      fq1: 'Does Atlas execute orders automatically or sell trading strategies?',
      fa1: 'No. Atlas is strictly a local pre-trade risk gate and read-only multi-asset monitoring cockpit. It does not sell strategies, makes zero profit claims, and never requests order-placement or withdrawal API keys.',
      fq2: 'Does Atlas work with Forex (MT5 / Prop Firms), IBKR, Hyperliquid, VnPy, or AI bots like Kronos?',
      fa2: 'Yes — zero Binance account required. PreTradeRiskGate evaluates pure unitless ratio math locally (USD, EUR, CNY, USDC, USDT all work identically). Ready-to-run zero-dep bridge examples ship in examples/ for shiyu-coder/Kronos, Hyperliquid (EU/global self-custody perps), MetaTrader 5 (FTMO/Topstep prop-firm caps), IBKR/Alpaca CME futures & equities, and VnPy CTP futures.',
      fq3: 'If the 8-layer Risk Gate is open-source MIT, what do Pro & Macro add?',
      fa3: 'MIT gives you full auditable risk-gate core and the V5.2 frontend. Pro ($199) adds the turnkey read-only Binance live collector, hardware-encrypted vault, live % equity analytics, and Windows .exe tray bundle; Macro ($349) adds automated AI catalyst VETO feeds, 15m anomaly attribution, FOMC/earnings feeds, and Linux systemd 24/7 self-healing watchdogs + Pre-Flight Canary timers.',
      fq4: 'Why fsynced SHA-256 / HMAC audit logs and Prometheus /metrics?',
      fa4: 'Every evaluation appends a sequenced, config_sha256-tagged receipt to pre_trade_audit.jsonl via cross-process file lock + O_APPEND + fsync; verify_audit enforces genesis-to-tip integrity (catches edits & head truncation) and supports out-of-band ATLAS_AUDIT_HMAC_KEY signing (pair with off-host shipping/anchoring to detect tail truncation). Native /metrics plugs into Prometheus & Grafana with zero external dependencies.',
      fq5: 'Do I ever upload exchange API keys to any cloud server?',
      fa5: 'Never. Atlas runs 100% locally on your Windows PC, Mac, or private Linux VPS with zero cloud custody. Commercial live sync requires read-only API permissions only, encrypted at rest using your local machine fingerprint.',
      fq6: 'How are commercial editions delivered and what payment methods work?',
      fa6: 'Global buyers can pay 24/7 via NOWPayments (USDC / USDT / BTC / ETH / SOL, non-custodial settling to Arbitrum USDC) or 0%-fee direct EVM USDC/USDT transfer; mainland China buyers can use our official Afdian storefront (WeChat Pay / Alipay). We deliver the latest V5.2 commercial bundle, bilingual PDF guide, and RSA-2048 2-device key within 24h.',
      ck_title: 'Get Your Self-Hosted License (SDK v2.4 · V5.2)',
      ck_tab_usdt: 'Crypto (NOWPayments / USDC·USDT)',
      ck_tab_creem: 'WeChat / Alipay (Afdian RMB)',
      ck_nowp_lbl: 'Recommended · NOWPayments Hosted Crypto Checkout (Non-Custodial)',
      ck_nowp_go: 'Pay via NOWPayments (USDC / USDT / BTC / ETH / SOL) →',
      ck_nowp_note: 'Pay with 100+ cryptocurrencies; settles directly to our Arbitrum USDC wallet. Enter your delivery email at checkout.',
      ck_s1: 'Alternative (0% Fee) · Direct EVM Wallet Transfer (USDC / USDT)',
      ck_net: 'Networks: Arbitrum One (USDC/USDT recommended) / Base / BNB Smart Chain (BEP20) / Ethereum (ERC20)',
      ck_s2: 'Delivery · Send Payment ID or TxID for Bundle & License Key',
      ck_copy: 'Copy',
      ck_note: 'Send your edition + payment ID / TxID (+ optional Machine ID) via Telegram @AtlasRISK or the email above. Once verified, we deliver the latest V5.2 bundle (Google Drive + Quark) + RSA-2048 2-device key + bilingual PDF guide within 24h.',
      ck_tg_usdt: 'Send Proof on Telegram (@AtlasRISK) ↗',
      ck_mailto: 'Open Pre-Filled Email →',
      ck_copied_addr: 'EVM wallet copied — verify Arbitrum / Base / BEP20 / ERC20 network',
      ck_copied_email: 'Email copied: cezzv0816@gmail.com',
      ck_creem_ready: 'Pay in RMB with WeChat Pay or Alipay via our official Afdian storefront (one-time purchase). After paying, send your Afdian Order ID + delivery email to cezzv0816@gmail.com or Telegram @AtlasRISK to receive your V5.2 bundle & license within 24h.',
      ck_creem_wait: 'White-Label ($999 / ¥7,200) includes 1-on-1 branding & remote VPS onboarding. Message @AtlasRISK on Telegram or email us to scope delivery — direct USDC/USDT or RMB checkout supported.',
      ck_creem_go: 'Continue to Afdian Checkout (WeChat / Alipay) →',
      ck_afdian_home: 'Open Official Afdian Storefront (afdian.com/a/atlasC) ↗',
      ck_creem_switch: 'Switch to Crypto Checkout (NOWPayments / USDC·USDT)',
      ck_creem_tg: 'Chat on Telegram (@AtlasRISK) ↗',
      ck_creem_mail: 'Email for Onboarding / Invoice',
      disclaimer: '<strong>Disclaimer:</strong> This software is strictly for local pre-trade risk validation, market visualization, and read-only operational monitoring. It does not constitute financial or investment advice and makes no profitability guarantees. All trades are executed independently by the user at their own risk.',
      official_notice: '<strong>Official Channels Notice:</strong> The only official channels are <a href="https://atlasrisk.top/" rel="noopener"><code>atlasrisk.top</code></a>, <a href="https://github.com/cezzv0816-max/atlas-risk-guard" target="_blank" rel="noopener"><code>github.com/cezzv0816-max/atlas-risk-guard</code></a> (Standalone SDK / MCP / Skill v2.4), <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit" target="_blank" rel="noopener"><code>github.com/cezzv0816-max/atlas-risk-cockpit</code></a> (V5.2 Console, 4-OS Releases & Audit Ledger), <a href="https://pypi.org/project/atlas-risk-guard/" target="_blank" rel="noopener"><code>pypi.org/project/atlas-risk-guard</code></a>, <a href="https://afdian.com/a/atlasC" target="_blank" rel="noopener"><code>afdian.com/a/atlasC</code></a> (Official Afdian RMB Storefront), and official Telegram <code>t.me/AtlasRISK</code> (never DMs first; never asks for API secrets or seed phrases). Not affiliated with any third-party advisory or copy-trading website.'
    }
  };

  var curLang = 'zh';
  var curShot = 'console';
  var curCase = 'nbis';
  var curSdk = 'mixin';
  var curTierKey = 'macro';

  function shotSrc(key) {
    var s = SHOTS[key] || SHOTS.console;
    var fname = (curLang === 'en' && s.fileEn) ? s.fileEn : s.file;
    return MEDIA_PREFIX + fname + ASSET_VER;
  }

  /* --- 5-Screen V5.2 Showcase Stage --- */
  var stagePlaying = true, stageHovered = false, stageTimer = null, stageLayerFlip = false;
  var STAGE_MS = 5500;
  var stageShell = document.getElementById('stage-shell');
  var imgA = document.getElementById('stage-img-a');
  var imgB = document.getElementById('stage-img-b');

  function updateStagePlayBtn() {
    var d = DICT[curLang] || DICT.zh;
    var btn = document.getElementById('btn-stage-play');
    if (btn) btn.innerHTML = (stagePlaying ? '⏸ ' : '▶ ') + '<span>' + (stagePlaying ? d.auto_on : d.auto_off) + '</span>';
    if (stageShell) stageShell.classList.toggle('paused', !stagePlaying || stageHovered);
  }

  function renderStage(animate) {
    var s = SHOTS[curShot] || SHOTS.console;
    var idx = SHOT_ORDER.indexOf(curShot);
    var url = shotSrc(curShot);
    if (animate && imgA && imgB) {
      var nextImg = stageLayerFlip ? imgA : imgB;
      var prevImg = stageLayerFlip ? imgB : imgA;
      nextImg.src = url;
      nextImg.classList.add('visible');
      prevImg.classList.remove('visible');
      stageLayerFlip = !stageLayerFlip;
    } else if (imgA && imgB) {
      imgA.src = url;
      imgA.classList.add('visible');
      imgB.classList.remove('visible');
      stageLayerFlip = false;
    }
    var lbl = curLang === 'en' ? s.lblEn : s.lblZh;
    var capEl = document.getElementById('stage-caption');
    if (capEl) capEl.innerHTML = '<b>' + lbl + '</b>' + (curLang === 'en' ? s.en : s.zh);
    var cntEl = document.getElementById('stage-counter');
    if (cntEl) cntEl.textContent = '0' + (idx + 1) + ' / 0' + SHOT_ORDER.length + ' · SDK v2.4 · V5.2';
    document.querySelectorAll('[data-shot]').forEach(function (b) {
      var isAct = b.getAttribute('data-shot') === curShot;
      b.classList.remove('active', 'playing');
      if (isAct) {
        void b.offsetWidth;
        b.classList.add('active');
        if (stagePlaying) b.classList.add('playing');
      }
    });
    updateStagePlayBtn();
  }

  function resetStageTimer() {
    if (stageTimer) clearInterval(stageTimer);
    stageTimer = setInterval(function () {
      if (!stagePlaying || stageHovered || document.hidden) return;
      var i = (SHOT_ORDER.indexOf(curShot) + 1) % SHOT_ORDER.length;
      curShot = SHOT_ORDER[i];
      renderStage(true);
    }, STAGE_MS);
  }

  if (stageShell) {
    stageShell.addEventListener('mouseenter', function () { stageHovered = true; updateStagePlayBtn(); });
    stageShell.addEventListener('mouseleave', function () { stageHovered = false; updateStagePlayBtn(); });
  }
  var stagePlayBtn = document.getElementById('btn-stage-play');
  if (stagePlayBtn) {
    stagePlayBtn.addEventListener('click', function () {
      stagePlaying = !stagePlaying;
      renderStage(false);
      resetStageTimer();
    });
  }
  document.querySelectorAll('[data-shot]').forEach(function (b) {
    b.addEventListener('click', function () {
      curShot = b.getAttribute('data-shot');
      renderStage(true);
      resetStageTimer();
    });
  });

  /* --- Interactive Pre-Trade Gate Split Workbench --- */
  var gatePlaying = true, gateHovered = false, gateTimer = null;
  var GATE_MS = 5200;
  var gateBox = document.getElementById('gate-workbench');

  function updateGatePlayBtn() {
    var d = DICT[curLang] || DICT.zh;
    var btn = document.getElementById('btn-gate-play');
    if (btn) btn.innerHTML = (gatePlaying ? '⏸ ' : '▶ ') + '<span>' + (gatePlaying ? d.auto_on : d.auto_off) + '</span>';
    if (gateBox) gateBox.classList.toggle('paused', !gatePlaying || gateHovered);
  }

  function renderSdkSnippet() {
    var box = document.getElementById('pre-trade-snippet');
    var pack = SDK_SNIPPETS[curSdk] || SDK_SNIPPETS.mixin;
    if (box) box.innerHTML = curLang === 'en' ? pack.en : pack.zh;
    document.querySelectorAll('[data-sdk-tab]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-sdk-tab') === curSdk);
    });
  }

  function renderGateCase() {
    var c = GATE_CASES[curCase] || GATE_CASES.nbis;
    var pill = document.getElementById('wb-verdict-pill');
    if (pill) {
      pill.textContent = curLang === 'en' ? c.pillEn : c.pillZh;
      pill.className = 'wb-verdict-pill ' + c.tone;
    }
    var listEl = document.getElementById('rule-list');
    if (listEl) {
      listEl.innerHTML = c.rows.map(function (r) {
        var mark = r.st === 'pass' ? '✓' : (r.st === 'shadow-fail' ? '◎' : '✕');
        return '<li class="rule-row ' + r.st + '">' +
          '<span class="rule-mark">' + mark + '</span>' +
          '<div><span class="rule-name">' + (curLang === 'en' ? r.en : r.zh) + '</span>' +
          '<span class="rule-desc">' + (curLang === 'en' ? r.enD : r.zhD) + '</span></div>' +
          '<span class="rule-metric">' + r.m + '</span>' +
        '</li>';
      }).join('');
    }
    var respEl = document.getElementById('pre-trade-resp');
    if (respEl) respEl.innerHTML = c.jsonHtml;
    document.querySelectorAll('[data-case]').forEach(function (b) {
      var isAct = b.getAttribute('data-case') === curCase;
      b.classList.remove('active', 'playing');
      if (isAct) {
        void b.offsetWidth;
        b.classList.add('active');
        if (gatePlaying) b.classList.add('playing');
      }
    });
    updateGatePlayBtn();
  }

  function resetGateTimer() {
    if (gateTimer) clearInterval(gateTimer);
    gateTimer = setInterval(function () {
      if (!gatePlaying || gateHovered || document.hidden) return;
      var i = (CASE_ORDER.indexOf(curCase) + 1) % CASE_ORDER.length;
      curCase = CASE_ORDER[i];
      renderGateCase();
    }, GATE_MS);
  }

  if (gateBox) {
    gateBox.addEventListener('mouseenter', function () { gateHovered = true; updateGatePlayBtn(); });
    gateBox.addEventListener('mouseleave', function () { gateHovered = false; updateGatePlayBtn(); });
  }
  var gatePlayBtn = document.getElementById('btn-gate-play');
  if (gatePlayBtn) {
    gatePlayBtn.addEventListener('click', function () {
      gatePlaying = !gatePlaying;
      renderGateCase();
      resetGateTimer();
    });
  }
  document.querySelectorAll('[data-case]').forEach(function (b) {
    b.addEventListener('click', function () {
      curCase = b.getAttribute('data-case');
      renderGateCase();
      resetGateTimer();
    });
  });
  document.querySelectorAll('[data-sdk-tab]').forEach(function (b) {
    b.addEventListener('click', function () {
      curSdk = b.getAttribute('data-sdk-tab');
      renderSdkSnippet();
    });
  });

  /* --- Dual-Channel Checkout Modal --- */
  var ckMask = document.getElementById('ck-mask');
  var ckToast = document.getElementById('ck-toast');

  function selectCkTab(tab) {
    document.querySelectorAll('[data-ck-tab]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-ck-tab') === tab);
    });
    var pU = document.getElementById('ck-pane-usdt');
    var pC = document.getElementById('ck-pane-creem');
    if (pU) pU.classList.toggle('active', tab === 'usdt');
    if (pC) pC.classList.toggle('active', tab === 'creem');
  }

  function renderPaymentPanes() {
    var d = DICT[curLang] || DICT.zh;
    var nowpUrl = (NOWPAYMENTS_LINKS[curTierKey] || '').trim();
    var nowpBox = document.getElementById('ck-nowp-block');
    var nowpBtn = document.getElementById('ck-nowp-btn');
    if (nowpBox && nowpBtn) {
      if (nowpUrl) {
        nowpBox.hidden = false;
        nowpBtn.href = nowpUrl;
      } else {
        nowpBox.hidden = true;
      }
    }

    var afdianUrl = (AFDIAN_LINKS[curTierKey] || '').trim();
    var descEl = document.getElementById('ck-creem-desc');
    var actEl = document.getElementById('ck-creem-actions');
    var t = TIERS[curTierKey] || TIERS.macro;
    var subj = encodeURIComponent('[Atlas V5.2 Order / Onboarding] ' + t.en + ' (' + t.price + ')');
    var mailHref = 'mailto:cezzv0816@gmail.com?subject=' + subj;
    var tgInquiry = tgLink(
      curLang === 'en'
        ? 'Hi @AtlasRISK, I am interested in Atlas Risk Cockpit V5.2 (' + t.en + ' - ' + t.price + '). Question about checkout/setup:'
        : '你好，我想咨询 Atlas Risk Cockpit V5.2（' + t.zh + ' - ' + t.price + '）的付款/部署细节：'
    );
    if (!descEl || !actEl) return;
    if (afdianUrl) {
      descEl.textContent = d.ck_creem_ready;
      actEl.innerHTML =
        '<a class="btn-primary full" href="' + afdianUrl + '" target="_blank" rel="noopener">' + d.ck_creem_go + '</a>' +
        '<a class="btn-ghost full" href="' + AFDIAN_HOME + '" target="_blank" rel="noopener">' + d.ck_afdian_home + '</a>' +
        '<a class="btn-ghost full" href="' + tgInquiry + '" target="_blank" rel="noopener">' + d.ck_creem_tg + '</a>';
    } else {
      descEl.textContent = d.ck_creem_wait;
      actEl.innerHTML =
        '<button type="button" class="btn-primary full" id="ck-switch-usdt">' + d.ck_creem_switch + '</button>' +
        '<a class="btn-ghost full" href="' + AFDIAN_HOME + '" target="_blank" rel="noopener">' + d.ck_afdian_home + '</a>' +
        '<a class="btn-ghost full" href="' + tgInquiry + '" target="_blank" rel="noopener">' + d.ck_creem_tg + '</a>' +
        '<a class="btn-ghost full" href="' + mailHref + '">' + d.ck_creem_mail + '</a>';
      var sw = document.getElementById('ck-switch-usdt');
      if (sw) sw.addEventListener('click', function () { selectCkTab('usdt'); });
    }
  }

  function openCheckout(tierKey) {
    curTierKey = TIERS[tierKey] ? tierKey : 'macro';
    var t = TIERS[curTierKey];
    var tn = document.getElementById('ck-tier-name');
    var tp = document.getElementById('ck-tier-price');
    if (tn) tn.textContent = curLang === 'en' ? t.en : t.zh;
    if (tp) tp.textContent = t.price;
    var subj = encodeURIComponent('[Atlas Risk Cockpit V5.2 License] ' + t.en + ' (' + t.usdt + ')');
    var rawMsg = curLang === 'en'
      ? 'Atlas Risk Cockpit V5.2 (' + t.en + ' - ' + t.usdt + ')\nChannel (NOWPayments / Direct Arbitrum / Afdian): \nPayment ID or TxID: \nMachine ID (optional): '
      : 'Atlas Risk Cockpit V5.2 购买核验\n版本：' + t.zh + '（' + t.price + '）\n支付方式（NOWPayments / Arbitrum直付 / 爱发电）：\n订单号或交易哈希 (TxID)：\n本机硬件指纹（可选）：';
    var ml = document.getElementById('ck-mailto');
    if (ml) ml.href = 'mailto:cezzv0816@gmail.com?subject=' + subj + '&body=' + encodeURIComponent(rawMsg + '\n');
    var tgb = document.getElementById('ck-tg-btn');
    if (tgb) tgb.href = tgLink(rawMsg);
    renderPaymentPanes();
    selectCkTab(curLang === 'zh' && AFDIAN_LINKS[curTierKey] ? 'creem' : 'usdt');
    if (ckToast) ckToast.textContent = '';
    if (ckMask) ckMask.classList.add('open');
  }

  document.querySelectorAll('[data-ck-tab]').forEach(function (b) {
    b.addEventListener('click', function () { selectCkTab(b.getAttribute('data-ck-tab')); });
  });
  document.querySelectorAll('[data-checkout-tier]').forEach(function (btn) {
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      openCheckout(btn.getAttribute('data-checkout-tier'));
    });
  });
  var ckClose = document.getElementById('ck-close');
  if (ckClose && ckMask) ckClose.addEventListener('click', function () { ckMask.classList.remove('open'); });
  if (ckMask) ckMask.addEventListener('click', function (ev) { if (ev.target === ckMask) ckMask.classList.remove('open'); });

  var copyAddr = document.getElementById('ck-copy-addr');
  if (copyAddr) copyAddr.addEventListener('click', function () {
    if (navigator.clipboard) navigator.clipboard.writeText('0x0EE6Ce78e3f0e99b455D8050CC3a66D3C96e2ABB');
    if (ckToast) ckToast.textContent = (DICT[curLang] || DICT.zh).ck_copied_addr;
  });
  var copyEmail = document.getElementById('ck-copy-email');
  if (copyEmail) copyEmail.addEventListener('click', function () {
    if (navigator.clipboard) navigator.clipboard.writeText('cezzv0816@gmail.com');
    if (ckToast) ckToast.textContent = (DICT[curLang] || DICT.zh).ck_copied_email;
  });

  /* --- Language Switcher --- */
  function applyLang(lang) {
    curLang = lang === 'en' ? 'en' : 'zh';
    var d = DICT[curLang] || DICT.zh;
    document.documentElement.lang = curLang === 'en' ? 'en' : 'zh-CN';
    document.title = d.title;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k] != null) el.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-html');
      if (d[k] != null) el.innerHTML = d[k];
    });
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === curLang);
    });
    renderStage(false);
    if (lb && lb.classList.contains('open') && lbImg) lbImg.src = shotSrc(curShot);
    renderSdkSnippet();
    renderGateCase();
    renderPaymentPanes();
    var ptg = document.getElementById('presales-tg-link');
    if (ptg) {
      ptg.href = tgLink(
        curLang === 'en'
          ? 'Hi @AtlasRISK, I have a pre-sales question about Atlas Risk Cockpit V5.2:'
          : '你好，我想咨询 Atlas Risk Cockpit V5.2 的售前/部署问题：'
      );
    }
    try { localStorage.setItem('atlas_landing_lang', curLang); } catch (e) {}
  }

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  var copyAiBtn = document.getElementById('btn-copy-ai-prompt');
  if (copyAiBtn) {
    copyAiBtn.addEventListener('click', function () {
      var promptEl = document.getElementById('ai-prompt-text');
      var txt = (promptEl ? promptEl.textContent : '').trim();
      if (txt && navigator.clipboard) navigator.clipboard.writeText(txt);
      copyAiBtn.classList.add('copied');
      copyAiBtn.textContent = (DICT[curLang] || DICT.zh).ai_copied;
      setTimeout(function () {
        copyAiBtn.classList.remove('copied');
        copyAiBtn.textContent = (DICT[curLang] || DICT.zh).ai_copy;
      }, 2200);
    });
  }

  var copyCodeBtn = document.getElementById('btn-copy-code');
  if (copyCodeBtn) {
    copyCodeBtn.addEventListener('click', function () {
      var code = (document.getElementById('pre-trade-snippet').textContent || '').trim();
      if (navigator.clipboard) navigator.clipboard.writeText(code);
      copyCodeBtn.textContent = (DICT[curLang] || DICT.zh).code_copied;
      setTimeout(function () { copyCodeBtn.textContent = (DICT[curLang] || DICT.zh).code_copy; }, 1800);
    });
  }

  /* --- Lightbox --- */
  var lb = document.getElementById('lb-mask'), lbImg = document.getElementById('lb-img');
  function openZoom() {
    if (!lb || !lbImg) return;
    lbImg.src = shotSrc(curShot);
    lb.classList.add('open');
  }
  var svp = document.getElementById('stage-viewport');
  var zBtn = document.getElementById('btn-stage-zoom');
  if (svp) svp.addEventListener('click', openZoom);
  if (zBtn) zBtn.addEventListener('click', openZoom);
  if (lb) lb.addEventListener('click', function () { lb.classList.remove('open'); });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      if (ckMask) ckMask.classList.remove('open');
      if (lb) lb.classList.remove('open');
    }
  });

  var saved = null;
  try { saved = localStorage.getItem('atlas_landing_lang'); } catch (e) {}
  var init = saved || ((navigator.language || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en');
  applyLang(init);
  resetStageTimer();
  resetGateTimer();
})();
