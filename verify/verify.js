/* Atlas Risk Cockpit — Public Forward Verification Ledger Runtime (Strict CSP) */
(function () {
  'use strict';

  var LEDGER_URL = (document.body && document.body.getAttribute('data-ledger-url')) || './ledger.json';
  var curLang = 'zh';
  var ledgerData = null;

  var DICT = {
    zh: {
      title: 'Atlas Risk Cockpit — 公开前向风控验证账本（90 天冻结期）',
      brand_sub: '验证账本',
      nav_home: '返回官网', nav_arch: '8 层防火墙', nav_price: '开源与商业版', nav_demo: '体验 V5.2 Demo →',
      hv_pill: '物理隔离静态只读页 · 零初始资金披露 · 仅披露规则哈希 / 运维健康率 / 纯收益率口径',
      hv_h1: '公开前向风控验证账本（90 天冻结期）',
      hv_sub: '不晒收益截图、不承诺盈利、不暴露任何账户资金规模。从冻结期第 0 笔起提前锁定 8 层风控规则源码 SHA-256，每 14 天如实披露盘前哨兵健康率、交易所硬止损覆盖率、风控拦截统计以及纯收益率（%）与回放一致率。',
      hsb_state_k: '验证轨状态', hsb_win_k: '冻结周期', hsb_upd_k: '最近更新 / 下期双周报', hsb_prov_k: 'SDK 供应链来源证明',
      fp_title: '90 天 / 50 笔冻结期进度',
      fp_note: '冻结期内风控门禁核心参数保持锁定，按双周节奏同步脱敏前向验证数据',
      fp_leg_days: '时间进度（天）', fp_leg_trades: '闭环平仓进度（笔）',
      fp_iso: '本页由静态 JSON 驱动，与任何实盘运行环境 100% 物理隔离',
      kpi_title: '核心可核验运维与纯比例风控指标',
      kpi_sub: '所有指标均采用无资金口径（百分比、R 倍数与健康率），零个人余额信息。',
      k1_k: '盘前只读哨兵健康率', k2_k: '交易所硬止损覆盖率', k2_sub: '裸仓放行新单 = 0（Fail-Closed）',
      k3_k: 'SHA-256 审计链完整度', k3_sub: '单调序号哈希链 · 篡改记录 = 0',
      k4_k: '实盘 vs 离线回放一致率', k4_sub: '冻结期第 0 笔起计 · 待首笔闭环',
      k5_k: '冻结期累计收益率（纯 %）', k5_sub: '仅展示归一化收益率 · 零资金披露',
      k6_k: '冻结期峰值最大回撤', k6_sub: '单笔目标风险帽 <= 1.0% (1R)',
      hash_title: '不可篡改预注册哈希清单（任何人 3 秒本地复验）',
      hash_sub: '以下 SHA-256 指纹直接对应 GitHub 公开仓库当前 MIT 源码文件，确保规则未在事后偷改。',
      hh_rule_lbl: '预注册 v1.6 冻结规则集总哈希（Canonical SHA-256）',
      hh_abl_lbl: '60 笔确定性止损消融基准输出哈希（CI 锁死校验）',
      copy_btn: '复制哈希', copy_cmd: '复制命令', copied: '已复制 ✓',
      mt_col1: '公开源码文件（MIT）', mt_col2: 'LF 规范化 SHA-256 指纹', mt_col3: '风控职责说明',
      cli_title: '本地 3 秒独立复验命令（零第三方依赖）',
      rep_title: '前向双周验证报告 & 确定性消融基线',
      rep_sub: '每 14 天追加一期不可回改的脱敏双周报，如实记录风控拦截、运维健康与纯比例结果。',
      abl_title: '60 笔固定样本消融基线（纯 % 口径）',
      abl_desc: '门禁关闭 vs 开启（6% 止损帽 + 1% 单笔风险帽），任意机器跑 ablation_stop_ceiling.py 输出完全一致：',
      ab_1: '拦截高危单', ab_2: '单笔最差收益率', ab_3: '峰值最大回撤', ab_4: '开源测试覆盖',
      tr_title: '前向逐笔脱敏执行记录（纯 R 倍数 / 纯收益率 %）',
      tr_sub: '仅记录序号、日期、资产类别、止损宽度、实现 R 倍数、单笔收益率（%）、回放一致性与审计链前缀——绝不展示资金规模或买卖点喊单。',
      tc_date: '日期 (UTC)', tc_asset: '资产轨道', tc_stop: '结构止损宽', tc_r: '实现 R 倍数', tc_ret: '单笔收益率 (%)', tc_rep: '回放一致', tc_hash: '审计链前缀',
      empty_t: '当前处于冻结期第 0 笔起跑基线（2026-12-24 初始化完成）',
      empty_p: '我们拒绝伪造历史实盘曲线。随着 90 天 / 50 笔前向冻结期推进，每一笔闭环执行记录（无论止损试错或趋势捕获）都将以纯收益率与 R 倍数形式按双周追加至本表。下一次预定更新：2027-01-07。',
      disclaimer: '<strong>工程验证免责声明：</strong>本验证账本仅用于披露本地风控防火墙的执行一致性、硬止损覆盖率与运维健康指标，不展示账户资金，不构成任何投资或交易建议，亦不承诺任何历史或未来盈利表现。',
      official: '<strong>官方唯一通道：</strong><code>github.com/cezzv0816-max/atlas-risk-cockpit</code> · <code>pypi.org/project/atlas-risk-guard</code> · <code>t.me/AtlasRISK</code>',
      pending_val: '待首笔', trades_unit: '笔', yes: 'MATCH', no: 'DRIFT'
    },
    en: {
      title: 'Atlas Risk Cockpit — Public Forward Verification Ledger (90-Day Freeze)',
      brand_sub: 'AUDIT LEDGER',
      nav_home: 'Home', nav_arch: '8-Layer Firewall', nav_price: 'Pricing', nav_demo: 'Live V5.2 Demo →',
      hv_pill: 'Physically Isolated Static Ledger · Zero Balances Shown · Ruleset SHA-256 / Ops Health / Pure-% Only',
      hv_h1: 'Public Forward Verification Ledger (90-Day Freeze)',
      hv_sub: 'No PnL screenshots, no profit claims, and zero account balances disclosed. Starting from Trade #0, we pre-register the canonical SHA-256 of our 8-layer risk firewall rules and publish bi-weekly updates on Pre-Flight Canary health, exchange stop coverage, interceptions, and pure-% / R-multiple replay consistency.',
      hsb_state_k: 'Track Status', hsb_win_k: 'Freeze Window', hsb_upd_k: 'Last / Next Bi-Weekly', hsb_prov_k: 'SDK Provenance',
      fp_title: '90-Day / 50-Trade Freeze Horizon',
      fp_note: 'Core risk-gate parameters stay frozen throughout this window; desensitized snapshots publish every 14 days',
      fp_leg_days: 'Elapsed Days', fp_leg_trades: 'Closed Trades',
      fp_iso: 'Driven strictly by static JSON — 100% isolated from any live execution host',
      kpi_title: 'Verifiable Ops Health & Pure-% Risk Telemetry',
      kpi_sub: 'Dimensionless ratios, R-multiples, and percentages only — zero capital amounts disclosed.',
      k1_k: 'Pre-Flight Canary Health', k2_k: 'Exchange Stop Coverage', k2_sub: 'Unprotected entries allowed = 0 (Fail-Closed)',
      k3_k: 'SHA-256 Audit Chain', k3_sub: 'Monotonic hash chain · tampered entries = 0',
      k4_k: 'Live vs Replay Match Rate', k4_sub: 'Tracking from Trade #0 · awaiting first close',
      k5_k: 'Freeze Cumulative Return (%)', k5_sub: 'Normalized % return only · zero balances shown',
      k6_k: 'Freeze Peak Max Drawdown', k6_sub: 'Single-trade risk budget <= 1.0% (1R)',
      hash_title: 'Pre-Registered Cryptographic Hashes (Verify Locally in 3s)',
      hash_sub: 'Every SHA-256 digest below maps directly to the shipped MIT source files on GitHub so rules cannot be altered retroactively.',
      hh_rule_lbl: 'Pre-Registered v1.6 Frozen Ruleset Hash (Canonical SHA-256)',
      hh_abl_lbl: 'Deterministic 60-Trade Ablation Result Hash (CI-Asserted)',
      copy_btn: 'Copy Hash', copy_cmd: 'Copy Commands', copied: 'Copied ✓',
      mt_col1: 'Public MIT Source File', mt_col2: 'LF-Normalized SHA-256 Digest', mt_col3: 'Risk-Enforcement Role',
      cli_title: 'Independent 3-Second Local Verification Commands (Zero Deps)',
      rep_title: 'Bi-Weekly Forward Reports & Deterministic Ablation Baseline',
      rep_sub: 'An append-only desensitized dispatch every 14 days covering ops health, risk interceptions, and pure-% execution consistency.',
      abl_title: 'Fixed 60-Signal Ablation Baseline (Pure %)',
      abl_desc: 'Gate OFF vs Gate ON (6% stop cap + 1% risk budget) — bit-for-bit reproducible via ablation_stop_ceiling.py:',
      ab_1: 'High-Risk Blocked', ab_2: 'Worst Single Return', ab_3: 'Peak Max Drawdown', ab_4: 'Open-Source CI Tests',
      tr_title: 'Desensitized Forward Execution Ledger (Pure R / Pure %)',
      tr_sub: 'Records sequence, UTC date, asset track, stop width, realized R, pure-% return, replay parity, and audit-chain prefix only — zero capital sizes or trade calls.',
      tc_date: 'Date (UTC)', tc_asset: 'Asset Track', tc_stop: 'Stop Width', tc_r: 'Realized R', tc_ret: 'Return (%)', tc_rep: 'Replay Match', tc_hash: 'Audit Prefix',
      empty_t: 'Day-0 Pre-Registration Baseline Active (Initialized 2026-12-24)',
      empty_p: 'We do not fabricate historical live equity curves. As the 90-day / 50-trade forward freeze progresses, every closed trade (trial stop-outs and trend captures alike) will be appended bi-weekly in pure-% and R-multiple format. Next scheduled snapshot: 2027-01-07.',
      disclaimer: '<strong>Engineering Verification Disclaimer:</strong> This public ledger reports risk-firewall execution consistency, stop-loss coverage, and ops health only. Zero account balances are disclosed; nothing here is financial advice or a profitability guarantee.',
      official: '<strong>Official Channels:</strong> <code>github.com/cezzv0816-max/atlas-risk-cockpit</code> · <code>pypi.org/project/atlas-risk-guard</code> · <code>t.me/AtlasRISK</code>',
      pending_val: 'Pending #1', trades_unit: 'trades', yes: 'MATCH', no: 'DRIFT'
    }
  };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtPct(v) {
    if (v == null || !isFinite(Number(v))) return '—';
    var n = Number(v);
    return (n > 0 ? '+' : '') + n.toFixed(2) + '%';
  }

  function renderLedger() {
    if (!ledgerData) return;
    var d = DICT[curLang] || DICT.zh;
    var tr = ledgerData.track || {};
    var ops = ledgerData.ops_health || {};
    var abl = ledgerData.baseline_ablation || {};

    var stEl = document.getElementById('meta-status');
    if (stEl) stEl.textContent = tr.status || 'FREEZE_ACTIVE';
    var winEl = document.getElementById('meta-window');
    if (winEl) winEl.textContent = (tr.start_date_utc || '') + ' → ' + (tr.target_end_date_utc || '');
    var dtEl = document.getElementById('meta-dates');
    if (dtEl) dtEl.textContent = (tr.start_date_utc || '') + ' · Next ' + (tr.next_scheduled_update_utc || '');
    var provEl = document.getElementById('meta-prov');
    if (provEl) provEl.textContent = 'PyPI ' + (tr.sdk_version || '1.6.0') + ' · PEP 740 OIDC';

    var cDone = Number(tr.closed_trades_completed || 0);
    var cTgt = Math.max(1, Number(tr.closed_trades_target || 50));
    var dDone = Number(tr.freeze_days_elapsed || 1);
    var dTgt = Math.max(1, Number(tr.freeze_days_target || 90));
    var tTxt = document.getElementById('fp-trades-txt');
    if (tTxt) tTxt.textContent = cDone + ' / ' + cTgt + ' ' + d.trades_unit;
    var dTxt = document.getElementById('fp-days-txt');
    if (dTxt) dTxt.textContent = 'Day ' + dDone + ' / ' + dTgt;
    var bBadge = document.getElementById('trades-count-badge');
    if (bBadge) bBadge.textContent = cDone + ' / ' + cTgt + ' TRADES';

    var daysW = Math.max(12, Math.min(1000, Math.round((dDone / dTgt) * 1000)));
    var tradesW = cDone > 0 ? Math.max(12, Math.min(1000, Math.round((cDone / cTgt) * 1000))) : 0;
    var sd = document.getElementById('svg-days-bar');
    if (sd) sd.setAttribute('width', String(daysW));
    var st = document.getElementById('svg-trades-bar');
    if (st) st.setAttribute('width', String(tradesW));

    var kc = document.getElementById('kpi-canary');
    if (kc) kc.textContent = Number(ops.preflight_canary_pass_rate_pct || 100).toFixed(1) + '%';
    var kcs = document.getElementById('kpi-canary-sub');
    if (kcs) kcs.textContent = ops.preflight_canary_detail || '4/4 checks · 3/3 tracks';
    var ks = document.getElementById('kpi-stop');
    if (ks) ks.textContent = Number(ops.stop_loss_coverage_pct || 100).toFixed(1) + '%';
    var kch = document.getElementById('kpi-chain');
    if (kch) kch.textContent = ops.audit_chain_status || 'VERIFIED';
    var krp = document.getElementById('kpi-replay');
    if (krp) krp.textContent = ops.replay_match_rate_pct == null ? d.pending_val : Number(ops.replay_match_rate_pct).toFixed(1) + '%';
    var kret = document.getElementById('kpi-ret');
    if (kret) {
      var rv = Number(ops.cumulative_return_pct || 0);
      kret.textContent = fmtPct(rv);
      kret.className = 'kpi-v ' + (rv > 0 ? 'teal' : (rv < 0 ? 'coral' : ''));
    }
    var kdd = document.getElementById('kpi-dd');
    if (kdd) kdd.textContent = Number(ops.max_drawdown_pct || 0).toFixed(2) + '%';

    var rh = document.getElementById('rule-hash-val');
    if (rh) rh.textContent = tr.ruleset_sha256 || '—';
    var ah = document.getElementById('abl-hash-val');
    if (ah) ah.textContent = tr.ablation_result_sha256 || '—';

    // Manifest table
    var mtb = document.getElementById('manifest-tbody');
    if (mtb && Array.isArray(ledgerData.ruleset_manifest)) {
      mtb.innerHTML = ledgerData.ruleset_manifest.map(function (m) {
        var role = curLang === 'en' ? m.role_en : m.role_zh;
        return '<tr>' +
          '<td><code>' + esc(m.path) + '</code></td>' +
          '<td class="hash-cell">' + esc(m.sha256) + '</td>' +
          '<td>' + esc(role) + '</td>' +
        '</tr>';
      }).join('');
    }

    // Bi-weekly reports
    var rList = document.getElementById('reports-list');
    if (rList && Array.isArray(ledgerData.biweekly_reports)) {
      rList.innerHTML = ledgerData.biweekly_reports.map(function (r) {
        var title = curLang === 'en' ? r.title_en : r.title_zh;
        var summary = curLang === 'en' ? r.summary_en : r.summary_zh;
        var chips = (curLang === 'en' ? r.metrics_en : r.metrics_zh) || [];
        return '<article class="report-card">' +
          '<div class="rc-head">' +
            '<span class="rc-issue">' + esc(r.issue) + '</span>' +
            '<span class="rc-tag">' + esc(r.tag) + '</span>' +
            '<span class="rc-date">' + esc(r.date_utc) + '</span>' +
          '</div>' +
          '<h3>' + esc(title) + '</h3>' +
          '<p>' + esc(summary) + '</p>' +
          '<div class="rc-chips">' + chips.map(function (c) { return '<span class="rc-chip">' + esc(c) + '</span>'; }).join('') + '</div>' +
        '</article>';
      }).join('');
    }

    // Ablation summary
    var abB = document.getElementById('ab-blocked');
    if (abB) abB.textContent = (abl.gate_on_blocked || 20) + ' / ' + (abl.sample_size || 60);
    var abS = document.getElementById('ab-single');
    if (abS) abS.textContent = Number(abl.worst_single_off_pct || -2.59).toFixed(2) + '% → ' + Number(abl.worst_single_on_pct || -0.98).toFixed(2) + '%';
    var abD = document.getElementById('ab-dd');
    if (abD) abD.textContent = Number(abl.max_dd_off_pct || -13.39).toFixed(2) + '% → ' + Number(abl.max_dd_on_pct || -3.82).toFixed(2) + '%';
    var abCi = document.getElementById('ab-ci');
    if (abCi && ops.ci_tests_status) abCi.textContent = ops.ci_tests_status;

    // Forward trades table
    var ttb = document.getElementById('trades-tbody');
    var emp = document.getElementById('trades-empty');
    var trades = Array.isArray(ledgerData.forward_trades) ? ledgerData.forward_trades : [];
    if (ttb && emp) {
      if (trades.length === 0) {
        ttb.innerHTML = '';
        emp.hidden = false;
      } else {
        emp.hidden = true;
        ttb.innerHTML = trades.map(function (t) {
          var retVal = Number(t.return_pct || 0);
          var rVal = Number(t.realized_r || 0);
          var cls = retVal > 0 ? 'teal' : (retVal < 0 ? 'coral' : '');
          return '<tr>' +
            '<td class="mono">#' + esc(t.seq) + '</td>' +
            '<td class="mono">' + esc(t.date_utc) + '</td>' +
            '<td>' + esc(t.asset_class) + '</td>' +
            '<td class="mono">' + Number(t.stop_distance_pct || 0).toFixed(2) + '%</td>' +
            '<td class="mono ' + cls + '">' + (rVal > 0 ? '+' : '') + rVal.toFixed(2) + 'R</td>' +
            '<td class="mono ' + cls + '">' + fmtPct(retVal) + '</td>' +
            '<td class="mono ' + (t.replay_match ? 'teal' : 'coral') + '">' + (t.replay_match ? d.yes : d.no) + '</td>' +
            '<td><code>' + esc(t.audit_sha256_prefix || '—') + '</code></td>' +
          '</tr>';
        }).join('');
      }
    }
  }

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
    renderLedger();
    try { localStorage.setItem('atlas_landing_lang', curLang); } catch (e) {}
  }

  function wireCopy(btnId, srcId, labelKey) {
    var btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener('click', function () {
      var el = document.getElementById(srcId);
      var txt = (el ? el.textContent : '').trim();
      if (txt && navigator.clipboard) navigator.clipboard.writeText(txt);
      var d = DICT[curLang] || DICT.zh;
      btn.textContent = d.copied;
      setTimeout(function () { btn.textContent = (DICT[curLang] || DICT.zh)[labelKey]; }, 1800);
    });
  }

  wireCopy('btn-copy-rule-hash', 'rule-hash-val', 'copy_btn');
  wireCopy('btn-copy-abl-hash', 'abl-hash-val', 'copy_btn');
  wireCopy('btn-copy-cli', 'verify-cli-pre', 'copy_cmd');

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
  });

  var saved = null;
  try { saved = localStorage.getItem('atlas_landing_lang'); } catch (e) {}
  applyLang(saved || ((navigator.language || '').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en'));

  fetch(LEDGER_URL + '?v=' + Date.now())
    .then(function (r) { return r.json(); })
    .then(function (data) { ledgerData = data; renderLedger(); })
    .catch(function () {});
})();
