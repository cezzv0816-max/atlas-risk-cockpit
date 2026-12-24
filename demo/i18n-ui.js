/* Atlas Risk Cockpit v1.4 (V5.0) — Strict-CSP Lightweight Console ZH / EN Runtime.
   Syncs automatically with landing language (atlas_landing_lang), stores exact original
   Chinese strings in a WeakMap for lossless round-trip toggling, and uses zero inline styles. */
(function () {
  'use strict';

  var EXACT = {
    '✦ 引导页': '✦ Portal',
    '⚡ 控制页': '⚡ Desk',
    '📊 情报复盘 ↓': '📊 Intel ↓',
    '极简暗黑': 'Obsidian',
    '空间壁纸': 'Wallpaper',
    '⚙ 设置与门禁': '⚙ Gate & Vault',
    '🛡️ 验证账本': '🛡️ Audit',
    '公开前向风控验证账本（90 天冻结期）': 'Public Forward Verification Ledger (90-Day Freeze)',
    '独立验证页 ↗': 'Standalone Page ↗',
    '90 天 / 50 笔冻结期进度': '90-Day / 50-Trade Freeze Horizon',
    '盘前只读哨兵健康率': 'Pre-Flight Canary Health',
    '交易所硬止损覆盖率': 'Exchange Stop Coverage',
    '裸仓放行新单 = 0': 'Unprotected entries = 0',
    'SHA-256 审计链完整度': 'SHA-256 Audit Chain',
    '单调序号哈希链': 'Monotonic hash chain',
    '实盘 vs 回放一致率': 'Live vs Replay Match',
    '第 0 笔起计': 'Tracking from Trade #0',
    '待首笔': 'Pending #1',
    '冻结期累计收益率（纯 %）': 'Freeze Cum Return (%)',
    '归一化比例 · 零资金披露': 'Pure % · Zero balances',
    '冻结期峰值最大回撤': 'Freeze Max Drawdown',
    '不可篡改预注册哈希清单（3 秒本地复验）': 'Pre-Registered Cryptographic Hashes (Verify in 3s)',
    '冻结规则集总哈希（v1.5 Canonical SHA-256）': 'Frozen Ruleset Hash (v1.5 Canonical SHA-256)',
    '60 笔消融基准输出哈希（CI 锁死校验）': '60-Trade Ablation Result Hash (CI-Asserted)',
    '复制哈希': 'Copy Hash',
    'MIT 公开源码文件': 'Public MIT Source File',
    'LF 规范化 SHA-256': 'LF-Normalized SHA-256',
    '前向双周验证报告 & 60 笔消融基线': 'Bi-Weekly Forward Reports & 60-Trade Ablation',
    '拦截高危单': 'High-Risk Blocked',
    '单笔最差收益率': 'Worst Single Return',
    '峰值最大回撤': 'Peak Max Drawdown',
    '前向逐笔脱敏执行记录（纯 R 倍数 / 纯收益率 %）': 'Desensitized Forward Execution Ledger (Pure R / %)',
    '日期 (UTC)': 'Date (UTC)',
    '资产轨道': 'Asset Track',
    '结构止损宽': 'Stop Width',
    '实现 R 倍数': 'Realized R',
    '单笔收益率 (%)': 'Return (%)',
    '回放一致': 'Replay Match',
    '审计链前缀': 'Audit Prefix',
    '读取中': 'Loading',
    '读取中…': 'Loading…',
    '自愈正常': 'Healthy',
    '演示模式': 'Demo Mode',
    '引擎与自愈状态': 'Engine & Self-Heal',
    '账户净值与实盘持仓': 'Equity & Open Positions',
    '全盘合约态势分流': '31-Contract Regime',
    '新闻催化门禁': 'News Catalyst Gate',
    '财报窗口保护': 'Earnings Window Guard',
    '4h EMA200 顺势门禁': '4h EMA200 Trend Filter',
    '15m 越带触发': '15m Breakout Trigger',
    '股票保护 / 商品豁免': 'Equity Guard / Cmdty Exempt',
    '合约实时列表': 'Live Contracts',
    '操作价值': 'Actionable',
    '异常波动': 'Anomalies',
    '量': 'Vol',
    '通道': 'Band',
    '下滑情报 ↓': 'Intel ↓',
    '组合风控治理 · 2×4 风险簇矩阵': 'Portfolio Governance · 2×4 Risk Clusters',
    '大盘风向与跨资产体制对照': 'Benchmark Regime & Cross-Asset Reference',
    '合约参数与准入链': 'Contract Risk & Gates',
    '实盘在仓': 'Open Positions',
    '模拟演示仓': 'Demo Positions',
    '演示样例 · 点击切主图': 'Demo Sim · Click to Chart',
    '模拟持仓': 'DEMO POS',
    '演示止损': 'Demo Stop',
    '点击切主图': 'Click to Chart',
    '顺势放行 · 符合 4h EMA200': 'Trend Pass · Aligned with 4h EMA200',
    '逆势过滤 · 偏离 4h EMA200': 'Trend Filtered · Against 4h EMA200',
    '实时价格': 'Last Price',
    '4h 触发轨': '4h Trigger',
    '距触发 %': 'To Trigger',
    '衍生品观测 · 硬门禁': 'Derivatives · Hard Gate',
    '衍生品观测 · 盘内雷达': 'Derivatives · Radar',
    '资金比': 'Pos Ratio',
    '人数比': 'Acct Ratio',
    '8h费率': '8h Fund',
    '增仓': 'Build',
    '减仓': 'Flush',
    '风险簇 / 模式': 'Cluster / Mode',
    '滚动 Beta 敞口': 'Rolling Beta Cap',
    '大盘体制门禁': 'Benchmark Regime',
    '出场保护机制': 'Exit Protection',
    '5 槽封顶 · 先到先得': '5-Slot Cap · FCFS',
    '动态目标止盈': 'Dynamic Target Trail',
    '成交后净结构跟踪止损': 'Post-Fill Structure Trail',
    '结构止损 · 定时复核': 'Structure Stop · Timed Review',
    '箱体': 'Band',
    '反抽': 'Pullback',
    'US时段': 'US Sess',
    '催化': 'Catalyst',
    '通过': 'PASS',
    '拦截': 'DENY',
    '待命': 'WAIT',
    '当前合约情报': 'Contract Telemetry',
    '新闻状态': 'News State',
    '持仓 / 挂单': 'Pos / Orders',
    '财报窗口': 'Earnings',
    '突破止损上限 · 24h': 'Stop Cap · 24h',
    '即将到来的日程': 'Upcoming Calendar',
    '财报 · 日程': 'Earnings · Macro',
    '衍生品脉冲': 'Deriv Pulse',
    '异动': 'All',
    '门禁': 'Gate',
    '费率': 'Funding',
    '大户/OI': 'Whale/OI',
    '异常度': 'Score',
    '加密货币簇': 'Crypto Cluster',
    '能源期货簇': 'Energy Futures',
    '黄金贵金属': 'Precious Metals',
    'AI 半导体': 'AI Semis',
    'AI 云算力': 'AI Cloud',
    '大科技权重': 'Megacap Tech',
    '高波主攻': 'High-Beta',
    'AI 前沿生态': 'AI Frontier',
    '实盘持仓': 'HOLDING',
    '大盘基准': 'BENCHMARK',
    '盯多': 'Long',
    '盯空': 'Short',
    '逆滤': 'Blocked',
    '冷却': 'Cool',
    '恐慌': 'Standby',
    '持仓': 'Open',
    '📊 情报归因 · 资金复盘 · 系统运行态': '📊 AI Attribution · % Equity Curve · Runtime Telemetry',
    '单页下滑直览 · 点击任意标的自动回到顶部主 K 线': 'Inline review · Click any symbol to jump back to main chart',
    'AI 归因 & 快讯': 'AI & News',
    '资金曲线 & 盈亏': '% Curve & PnL',
    '心跳 & 漏斗': 'Runtime',
    '↑ 回到控制页': '↑ Back to Desk',
    'AI 异动涨跌归因': 'AI Anomaly Attribution',
    '全部': 'All',
    '利空': 'Bear',
    '利多': 'Bull',
    '新闻与催化门禁': 'News & Catalyst Gate',
    '全盘': 'All',
    '仅看当前合约': 'Current Pair',
    '决策轨迹（北京时间）': 'Decision Trail (UTC+8)',
    '系统告警与自愈轨迹': 'Alerts & Self-Heal Log',
    '决策': 'Trail',
    '告警': 'Alerts',
    '市场态势 & 策略硬指标': 'Market Regime & Hard Metrics',
    '监测中': 'Active',
    '累计收益率': 'Cum Return',
    '全历史平仓': 'All Closed',
    '最大回撤': 'Max Drawdown',
    '峰值回撤': 'Peak-to-Trough',
    '胜率': 'Win Rate',
    '盈亏比 / PF': 'Payoff / PF',
    '手续费成本': 'Fee Drag',
    '占初始本金': 'Of Initial Equity',
    '预期管理': 'Expectation',
    '捕获 / 试错': 'Captured / Trial',
    '资金曲线（%）& 单笔点数同步图': 'Pure-% Equity Curve & Per-Trade Bars',
    '0.00% 起步 · 纯比例': '0.00% Base · Pure %',
    '悬停图表查看单笔点数、累计曲线与预期标签': 'Hover chart for per-trade %, cumulative equity & tag',
    '历史盈亏复盘流水': 'Closed Trade Review',
    '单边捕获': 'Trend Captured',
    '试错成本': 'Trial Cost',
    '程序运行态总览（心跳与准入漏斗）': 'Runtime Telemetry (Heartbeat & Funnel)',
    '近 24 轮扫描耗时': 'Last 24 Scan Loops',
    '交易主进程': 'Primary Engine',
    '研究子进程': 'Research Worker',
    '服务器内存': 'Host Memory',
    '全盘态势分布 & 近触发距突破排行': 'Regime Distribution & Nearest Triggers',
    '点击行直切 K 线': 'Click Row to Chart',
    '正版授权与机器码绑定（离线证书 / 云端发卡 / Creem）': 'License & Hardware Binding (Offline / Cloud / Creem)',
    '本机硬件指纹': 'Machine Fingerprint',
    '授权状态 / 离线宽限': 'License Status / Grace',
    '未激活（免费 DEMO 模式）': 'Inactive (Free DEMO Mode)',
    '激活绑定': 'Activate',
    '解绑迁移': 'Deactivate',
    '风控参数 & Pre-Trade 门禁规则（立即生效）': 'Risk Parameters & Pre-Trade Rules (Live)',
    '已同步': 'Synced',
    '单笔最大亏损 (%)': 'Max Loss / Trade (%)',
    '总杠杆上限 (x)': 'Max Leverage (x)',
    '最大同时持仓数': 'Max Open Positions',
    '单板块持仓上限': 'Max Cluster Slots',
    '美股止损上限 (%)': 'Equity Stop Cap (%)',
    '加密止损上限 (%)': 'Crypto Stop Cap (%)',
    'FOMC 会前黑窗 (h)': 'FOMC Blackout (h)',
    '演示余额隐私遮罩': 'Demo Balance Mask',
    '漏挂止损 Fail-Closed 拒绝开新仓': 'Fail-Closed if existing position lacks stop',
    '开启新闻催化避雷门禁': 'Enable 24h-fresh news catalyst VETO',
    '开启 FOMC 会议风控黑窗': 'Enable FOMC macro blackout window',
    '开启财报窗口 ±24h 避险': 'Enable US ±24h earnings guard',
    '保存风控参数': 'Save Risk Rules',
    'v1.5 运维护栏：节假日一键禁新开（entry_pause）& 盘前只读自检哨兵（Pre-Flight Canary）': 'v1.5 Ops Guardrails: Holiday Entry Pause & Pre-Flight Canary',
    '正常运行 · 哨兵 PASS': 'Active · Canary PASS',
    '暂停开仓 · 哨兵 PASS': 'Entries Paused · Canary PASS',
    '开盘哨兵异常': 'Canary FAIL',
    '哨兵 PASS': 'Canary PASS',
    '哨兵异常': 'Canary FAIL',
    '暂停开仓': 'PAUSED',
    '一键「节假日 / 薄盘禁新开」开关（第 8 层 Fail-Closed）': 'Holiday / Thin-Market Entry Pause (Layer 8 Fail-Closed)',
    'INACTIVE · 正常开仓': 'INACTIVE · Open',
    'ACTIVE · 暂停新开仓': 'ACTIVE · Paused',
    '12h 后自动恢复': 'Auto-resume 12h',
    '24h 后自动恢复': 'Auto-resume 24h',
    '72h 后自动恢复': 'Auto-resume 72h',
    '手动恢复': 'Manual resume',
    '暂停新开仓': 'Pause Entries',
    '恢复开仓': 'Resume',
    '开盘前只读自检哨兵（Pre-Flight Canary）': 'Read-Only Pre-Flight Canary Probe',
    'PASS · 3/3 轨道就绪': 'PASS · 3/3 Tracks Ready',
    '立即盘前自检 →': 'Run Canary Now →',
    '本地下单前风控门禁实测（v1.5 · 8 层 · POST /api/v1/pre-trade-check · Shadow / Enforce）': 'Interactive Pre-Trade Risk Gate Tester (v1.5 · 8 Layers · Shadow / Enforce)',
    '这是干什么用的？模拟你的量化机器人准备下单 → Atlas 在 1ms 内先做 8 层风控校验，再返回放行（ALLOW）或拦单（DENY）。点下方任意「一键场景」，即可看到通俗中文结论与给程序读取的原始 JSON 回执。': 'What is this for? Simulate your trading bot about to send an order → Atlas checks 8 risk layers in <1ms and returns ALLOW or DENY. Click any preset below to read both the plain-English verdict and the raw JSON receipt for your bot.',
    '给机器人 / 程序读取的原始 JSON 回执（API 响应体）': 'Raw JSON receipt returned to your trading bot (API response payload)',
    'AtlasGuardMixin · @atlas_guard · SHA-256 哈希链审计': 'AtlasGuardMixin · @atlas_guard · SHA-256 Hash-Chained Audit',
    '一键场景：': 'Presets:',
    'DENY · NBIS 宽止损 (8.22%)': 'DENY · NBIS Wide Stop (8.22%)',
    'SHADOW · NBIS 影子试跑': 'SHADOW · NBIS Dry Run',
    'DENY · AAPL 新闻 VETO': 'DENY · AAPL News VETO',
    'ALLOW · BTC 合规放行': 'ALLOW · BTC Compliant',
    '校验 SHA-256 审计链': 'Verify SHA-256 Chain',
    '门禁模式': 'Gate Mode',
    'enforce · 严格拦单': 'enforce · Block Violations',
    'shadow · 影子记录': 'shadow · Audit Only',
    '合约代码': 'Symbol',
    '方向': 'Side',
    'SHORT 空': 'SHORT',
    'LONG 多': 'LONG',
    '计划入场价': 'Entry Price',
    '计划止损价': 'Stop Price',
    '名义价值 (USDT)': 'Notional (USDT)',
    '租户 account_id': 'Tenant account_id',
    '策略 strategy_id': 'Strategy strategy_id',
    '运行 Pre-Trade 检查 →': 'Run Pre-Trade Check →',
    '独立加密 API 密钥保险箱（本地硬件密钥加密 · 只写不回显）': 'Hardware-Encrypted Local API Vault (Write-Only, Zero Cloud)',
    '强烈建议币安 API 仅开「只读权限」': 'Read-Only API Permissions Only',
    '币安期货 API（只读接入）': 'Binance Futures API (Read-Only)',
    'AI 催化分析模型（DeepSeek / OpenAI）': 'AI Catalyst Engine (DeepSeek / OpenAI)',
    '新闻与宏观数据源接口': 'News & Macro Calendar Feed',
    '推送通知（Telegram / Discord / 邮箱）': 'Alert Push (Telegram / Discord / Email)',
    '未配置': 'Unconfigured',
    '加密保存': 'Save Encrypted',
    '测试连通并查余额': 'Test & Check Balance',
    '测试鉴权': 'Test Auth',
    '核验就绪': 'Verify Ready',
    '进入控制页 →': 'Enter Console →',
    '新闻 & 催化': 'News & Catalysts',
    '运行态 & 4核': 'Runtime & 4-Core',
    '财报 & 日程': 'Earnings & Macro',
    '均衡': 'Normal',
    '负费拥挤·拦空': 'Neg Fund · Short Blocked',
    '费率偏热 · OI增仓': 'Hot Fund · OI Up',
    '大户多头聚集': 'Whale Long Crowd',
    'OI 放量异动': 'OI Surge Alert',
    '空头增仓 · 高波': 'Short Build · High Vol',
    '大户多头吸筹': 'Whale Accumulation',
    '避险资金流入': 'Safe-Haven Flow',
    '多空分歧放大': 'L/S Divergence',
    '多': 'L',
    '空': 'S',
    '· 空': '· S',
    '· 逆滤': '· Blk',
    '· 恐慌': '· Stby',
    '持仓中': 'OPEN',
    '股票': 'Eq',
    '加密': 'Crypto',
    '贵金属': 'Metal',
    '原油': 'Oil',
    '股票•': 'Eq•'
  };

  var PLACEHOLDERS = {
    '过滤合约…  按 / 聚焦': 'Filter pairs… press /',
    '输入 AT1-离线证书 / ATO-云端自动绑定码 / Creem Key': 'Enter AT1-Offline / ATO-Cloud / Creem Key',
    'Binance API Key（已存则留空保留）': 'Binance API Key (read-only)',
    'Binance API Secret（只写不回显）': 'Binance API Secret (write-only)',
    'Base URL（默认 https://api.deepseek.com）': 'Base URL (default https://api.deepseek.com)',
    'AI API Key（只写不回显）': 'AI API Key (write-only)',
    '数据源 Endpoint / RSS 代理 URL': 'Feed Endpoint / RSS Proxy URL',
    'News API Key（可选）': 'News API Key (optional)',
    'Telegram Bot Token 或 Discord Webhook URL': 'Telegram Bot Token or Discord Webhook URL',
    'TG Chat ID 或 SMTP 服务器地址': 'TG Chat ID or SMTP Host'
  };

  function translateDynamic(s) {
    var t = s;
    if (EXACT[t]) return EXACT[t];
    t = t
      .replace(/^(\d+)\s*起已自愈$/, '$1 Self-Healed')
      .replace(/^MainPID\s+(.+?)\s*·\s*(\d+)\s*持仓\s*·\s*(\d+)\s*未决$/, 'MainPID $1 · $2 Open · $3 Pending')
      .replace(/^(\d+)\s*持仓\s*\/\s*(\d+)$/, '$1 Open / $2')
      .replace(/^4h EMA200 顺势门禁\s*·\s*(\d+)\s*合约$/, '4h EMA200 Trend · $1 Pairs')
      .replace(/^目录\s*(.+)$/, 'Cal $1')
      .replace(/^最近窗口\s*(.+)$/, 'Next $1')
      .replace(/^(.+?)\s*·\s*T-(\d+)d\s*倒计时$/, '$1 · T-$2d Countdown')
      .replace(/^入\s*([0-9.,]+)$/, 'In $1')
      .replace(/^现\s*([0-9.,]+)$/, 'Now $1')
      .replace(/^止\s*([0-9.,]+)$/, 'Stop $1')
      .replace(/^未决提交\s*(\d+)$/, 'Pending $1')
      .replace(/^止损覆盖\s*(.+)$/, 'Stops $1')
      .replace(/^多\s*(\d+)\s*\/\s*5\s*·\s*空\s*(\d+)\s*\/\s*5$/, 'L $1/5 · S $2/5')
      .replace(/^(\d+)\s*持仓\s*·\s*(\d+)\s*待触发$/, '$1 Open · $2 Armed')
      .replace(/^多\s*(\d+)\s*·\s*空\s*(\d+)\s*·\s*逆滤\s*(\d+)\s*·\s*恐慌\s*(\d+)$/, 'L $1 · S $2 · Blk $3 · Stby $4')
      .replace(/^观察\s*(\d+)\s*·\s*通过\s*(\d+)$/, 'Watch $1 · Pass $2')
      .replace(/^已核实\s*(\d+)\s*条\s*·\s*待复核\s*(\d+)$/, '$1 Confirmed · $2 Pending')
      .replace(/^全部\s*(\d+)$/, 'All $1')
      .replace(/^持仓\s*(\d+)$/, 'Open $1')
      .replace(/^盯多\s*(\d+)$/, 'Long $1')
      .replace(/^盯空\s*(\d+)$/, 'Short $1')
      .replace(/^逆滤\s*(\d+)$/, 'Blk $1')
      .replace(/^冷却\s*(\d+)$/, 'Cool $1')
      .replace(/^恐慌\s*(\d+)$/, 'Stby $1')
      .replace(/^距\s*([0-9.]+%)$/, '$1')
      .replace(/^(\d+)\s*拦\s*·\s*(\d+)\s*警$/, '$1 Blk · $2 Warn')
      .replace(/^(\d+)\s*警戒$/, '$1 Warn')
      .replace(/^(\d+)\s*全景\s*([▾▴])$/, '$1 Matrix $2')
      .replace(/^多\s*(\d+)%\s*·\s*空\s*(\d+)%$/, 'L $1% · S $2%')
      .replace(/^年([+-]?\d+%)$/, 'APR $1')
      .replace(/^QQQ\s*牛市\s*([+-]?[0-9.]+%)$/, 'QQQ BULL $1')
      .replace(/^QQQ\s*熊市\s*([+-]?[0-9.]+%)$/, 'QQQ BEAR $1')
      .replace(/^股票\s*(\d+\/\d+)\s*·\s*Beta≤(\d+u)$/, 'Eq $1·Beta≤$2')
      .replace(/^股票\s*(\d+\/\d+)·Beta≤(\d+u)$/, 'Eq $1·Beta≤$2')
      .replace(/^防退化\s*(\d+\/\d+)$/, 'Watch $1')
      .replace(/^(\d+\/\d+)仓$/, '$1')
      .replace(/^满槽\s*·\s*持仓\s*(.+)$/, 'Full · $1')
      .replace(/^股票槽\s*(\d+\/\d+)\s*已满\s*·\s*待腾槽$/, 'Eq Cap $1 · Waiting')
      .replace(/^逆势静默\s*·\s*最近\s*(.+)$/, 'EMA200 Filter · $1')
      .replace(/^近触\s*([A-Z]+)\s*([0-9.]+%)\s*·\s*(.+)$/, 'Near $1 $2 · $3')
      .replace(/(\d+)多/g, '$1L')
      .replace(/(\d+)空/g, '$1S')
      .replace(/(\d+)冷/g, '$1C')
      .replace(/(\d+)逆/g, '$1B')
      .replace(/([A-Z0-9]+)多(?=$|[\s·,/])/g, '$1 L')
      .replace(/([A-Z0-9]+)空(?=$|[\s·,/])/g, '$1 S')
      .replace(/^结构止损\s*·\s*([0-9.]+%)$/, 'Struct Stop · $1')
      .replace(/^(\d+)\s*捕获\s*\/\s*(\d+)\s*试错$/, '$1 Cap / $2 Trial')
      .replace(/^已平仓\s*(\d+)\s*笔$/, '$1 Closed')
      .replace(/^共复盘\s*(\d+)\s*笔已平仓$/, '$1 Closed Reviewed')
      .replace(/^费率覆盖\s*(.+)$/, 'Fees $1')
      .replace(/^(\d+)\s*笔在仓监控$/, '$1 Open Monitored')
      .replace(/^合约星图\s*·\s*(.+)$/, 'Pairs · $1')
      .replace(/^SHA-256 哈希链完整$/, 'SHA-256 Chain Verified')
      .replace(/^纳指 100 · 基准契约$/, 'QQQ · Benchmark')
      .replace(/^标普 500 · 基准契约$/, 'SPY · Benchmark')
      .replace(/^BTC 基准 · 基准契约$/, 'BTC · Benchmark')
      .replace(/^体制门禁 BULL 牛市 · SMA100 偏离\s*(.+)$/, 'Regime BULL · vs SMA100 $1')
      .replace(/^体制门禁 BEAR 熊市 · SMA100 偏离\s*(.+)$/, 'Regime BEAR · vs SMA100 $1')
      .replace(/^全景观测台\s*·\s*(.+)$/, 'Risk Console · $1')
      .replace(/^现价\s*([0-9.,]+)\s*·\s*EMA200\s*([0-9.,]+)\s*·\s*偏离\s*(.+)$/, 'Last $1 · EMA200 $2 · Dist $3')
      .replace(/^入场\s*([0-9.,]+)\s*·\s*标记\s*([0-9.,]+)\s*·\s*交易所止损\s*(.+)$/, 'Entry $1 · Mark $2 · Exch Stop $3')
      .replace(/^实盘持仓\s*·\s*(.+)$/, 'Open Position · $1')
      .replace(/^无持仓\s*·\s*(\d+)\s*挂单$/, 'Flat · $1 Orders')
      .replace(/^持仓\s*(\d+)\s*·\s*(\d+)\s*挂单$/, 'Open $1 · $2 Orders')
      .replace(/^(.+?)\s*·\s*4h 顺势突破$/, '$1 · 4h Trend')
      .replace(/^(.+?)\s*·\s*空头观察$/, '$1 · Short Watch')
      .replace(/^(.+?)\s*·\s*在仓护航$/, '$1 · Protected')
      .replace(/^加密货币簇/, 'Crypto')
      .replace(/^能源期货簇/, 'Energy')
      .replace(/^黄金贵金属/, 'Metals')
      .replace(/^AI 半导体/, 'AI Semis')
      .replace(/^AI 云算力/, 'AI Cloud')
      .replace(/^大科技权重/, 'Megacap')
      .replace(/^高波主攻/, 'High-Beta')
      .replace(/^AI 前沿生态/, 'AI Frontier');
    return t;
  }

  var origText = new WeakMap();
  var origPlaceholder = new WeakMap();
  var curLang = 'zh';
  var observer = null;
  var scheduled = false;

  try {
    if (localStorage.getItem('atlas_landing_lang') === 'en') curLang = 'en';
  } catch (e) {}

  function applyTree(root) {
    if (!root) return;
    if (observer) observer.disconnect();
    try {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = walker.nextNode())) {
        var parent = node.parentElement;
        if (!parent || parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE' || parent.tagName === 'PRE' || parent.id === 'btn-ui-lang' || (parent.closest && parent.closest('#ptc-human-box'))) continue;
        var raw = node.nodeValue;
        if (!raw || !raw.trim()) continue;
        var trimmed = raw.trim();
        if (curLang === 'en') {
          var zhSrc = origText.get(node);
          if (!zhSrc || (/[\u4e00-\u9fff]/.test(trimmed) && trimmed !== zhSrc)) {
            origText.set(node, trimmed);
            zhSrc = trimmed;
          }
          var en = translateDynamic(zhSrc);
          if (en && en !== trimmed) {
            node.nodeValue = raw.replace(trimmed, en);
          }
        } else {
          var savedZh = origText.get(node);
          if (savedZh && trimmed !== savedZh) {
            node.nodeValue = raw.replace(trimmed, savedZh);
          }
        }
      }
      var inputs = root.querySelectorAll('input[placeholder]');
      for (var i = 0; i < inputs.length; i++) {
        var inp = inputs[i];
        if (curLang === 'en') {
          var ph = origPlaceholder.get(inp) || inp.getAttribute('placeholder') || '';
          if (!origPlaceholder.has(inp)) origPlaceholder.set(inp, ph);
          if (PLACEHOLDERS[ph]) inp.setAttribute('placeholder', PLACEHOLDERS[ph]);
        } else {
          var origPh = origPlaceholder.get(inp);
          if (origPh) inp.setAttribute('placeholder', origPh);
        }
      }
    } finally {
      startObserver();
    }
  }

  function applyAll() {
    var btn = document.getElementById('btn-ui-lang');
    if (btn) {
      btn.textContent = curLang === 'en' ? '中' : 'EN';
      btn.classList.toggle('active', curLang === 'en');
    }
    document.documentElement.lang = curLang === 'en' ? 'en' : 'zh-CN';
    ['view-portal', 'view-app', 'mc-mask'].forEach(function (id) {
      applyTree(document.getElementById(id));
    });
  }

  function scheduleApply() {
    if (curLang !== 'en' || scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      applyAll();
    });
  }

  function startObserver() {
    if (!observer) {
      observer = new MutationObserver(scheduleApply);
    }
    ['view-portal', 'view-app'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el, { childList: true, subtree: true, characterData: true });
    });
  }

  function setLang(lang) {
    curLang = lang === 'en' ? 'en' : 'zh';
    try { localStorage.setItem('atlas_landing_lang', curLang); } catch (e) {}
    applyAll();
    try {
      window.dispatchEvent(new CustomEvent('atlas:lang-change', { detail: { lang: curLang } }));
    } catch (e) {}
  }

  function init() {
    var btn = document.getElementById('btn-ui-lang');
    if (btn) {
      btn.addEventListener('click', function () {
        setLang(curLang === 'en' ? 'zh' : 'en');
      });
    }
    startObserver();
    applyAll();
    setTimeout(applyAll, 700);
    setTimeout(applyAll, 1800);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
