<h1 align="center">Atlas Risk Guard &amp; Cockpit</h1>

<p align="center">
  <strong>给任意量化机器人与 AI 交易代理装上「严格 Fail-Closed 确定性机械刹车片」（Python 3.10+ · 零第三方运行时依赖）</strong><br />
  <em>不绑定币安、跨市场通用的本地 8 层下单前风控防火墙：兼容 <strong>Hyperliquid · IBKR 盈透 · MT5 外汇/Prop Firm · Alpaca · VnPy 国内期货 · Freqtrade · CCXT · 清华 Kronos / LLM 策略</strong>，内置零假数据的独立生产认证网关（<code>atlas-gate-server</code>），并配套 V5.2 交互演示台与双语 Android 客户端。</em>
</p>

<p align="center">
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/README.md">English</a>
  &nbsp;·&nbsp;
  <strong>简体中文</strong>
</p>

<p align="center">
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/ci.yml"><img src="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/codeql.yml"><img src="https://github.com/cezzv0816-max/atlas-risk-cockpit/actions/workflows/codeql.yml/badge.svg" alt="CodeQL SAST" /></a>
  <a href="https://securityscorecards.dev/viewer/?uri=github.com/cezzv0816-max/atlas-risk-cockpit"><img src="https://api.securityscorecards.dev/projects/github.com/cezzv0816-max/atlas-risk-cockpit/badge" alt="OpenSSF Scorecard" /></a>
  <a href="https://pypi.org/project/atlas-risk-guard/"><img src="https://img.shields.io/pypi/v/atlas-risk-guard?style=flat-square&amp;color=6ce0c2&amp;label=PyPI%20SDK" alt="PyPI SDK Version" /></a>
  <a href="https://github.com/cezzv0816-max/atlas-risk-guard"><img src="https://img.shields.io/badge/独立核心%20SDK-atlas--risk--guard%20v2.5.0-2ea043?style=flat-square" alt="Core SDK Repo" /></a>
  <a href="https://deepwiki.com/cezzv0816-max/atlas-risk-cockpit"><img src="https://img.shields.io/badge/DeepWiki-Ask%20AI-4c9aff?style=flat-square" alt="Ask DeepWiki" /></a>
  <br />
  <a href="https://atlasrisk.top/demo/"><img src="https://img.shields.io/badge/在线体验-V5.2%20Demo-ebd197?style=flat-square" alt="Interactive Demo" /></a>
  <a href="https://atlasrisk.top/verify/"><img src="https://img.shields.io/badge/验证账本-v1.6.1%20冻结基线-7ec2b1?style=flat-square" alt="Forward Audit Ledger" /></a>
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-9ad0dc?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Python-3.10%2B%20零依赖-a78bfa?style=flat-square" alt="Python 3.10+ Zero Deps" />
</p>

<p align="center">
  <a href="https://github.com/cezzv0816-max/atlas-risk-guard"><strong>独立瘦身 SDK &amp; MCP 代理仓（<code>v2.5.0</code>）</strong></a>
  &nbsp;·&nbsp;
  <a href="https://atlasrisk.top/demo/"><strong>免登录在线 Demo（V5.2）</strong></a>
  &nbsp;·&nbsp;
  <a href="https://atlasrisk.top/verify/"><strong>90 天公开验证账本（<code>v1.6.1</code>）</strong></a>
  &nbsp;·&nbsp;
  <a href="https://pypi.org/project/atlas-risk-guard/"><strong>PyPI (<code>pip install atlas-risk-guard</code>)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://atlasrisk.top/"><strong>项目官网</strong></a>
</p>

> **仅寻找纯 Python 零依赖风控 SDK、透明 MCP 防火墙代理与 Claude Code 插件（`v2.5.0`）？**
> 核心引擎已独立迁至零媒体杂物的专业 SDK 仓库：**[`cezzv0816-max/atlas-risk-guard`](https://github.com/cezzv0816-max/atlas-risk-guard)**（14 条可插拔规则、双向开平仓快照闭环预占、账户级熔断、双角色 Token 隔离、防伪造币种/汇率/参考价、无侵入包住任意下游券商 MCP 的透明代理 **`atlas-mcp-proxy`**、原生 **Claude Code `PreToolUse` 硬拦截插件（`claude plugin marketplace add cezzv0816-max/atlas-risk-guard`）**、标准 **Agent Skill `npx skills add cezzv0816-max/atlas-risk-guard`**、免密钥 10 秒终端红队演示 **`atlas-redteam-demo`**、5 大只读券商适配器与 66+ 项零依赖单测，已发布至 PyPI `v2.5.0`）。
> **本仓库（`atlas-risk-cockpit`）** 定位为配套的 **V5.2 可视化作战台、在线演示站、四平台 MIT 安装包（Windows / Linux / macOS / 197 KB 原生 Android APK）以及 90 天公开前向验证账本的 `v1.6.1` 冻结基线**（规则集哈希 `1b63bf01...7c96` 保持冻结不可篡改）。

> **项目定位（`v1.6.1`）**：一套**券商无关、币种无关、严格 Fail-Closed（故障/缺失输入/过期快照均默认拒单）**的本地下单前风控防火墙（**不是**黑盒交易策略，也**不是** AI 信号生成器）。历经两轮逐行对抗性源码审计加固（**36/36** 零依赖安全回归测试，纯 Python 3.10+ 标准库 `dependencies = []`，绝不触碰下单密钥）：兼容 **Hyperliquid、IBKR 盈透 / Alpaca、MT5 外汇与 FTMO / Topstep 自营考核、国内 VnPy CTP 期货、Freqtrade / CCXT 与清华 Kronos / LLM 机器人**，**无需币安账户**。亚毫秒级规则判定（含 `O_APPEND + fsync` 落盘与环回 HTTP 端到端约 `1.5–4ms`），跨进程锁追加审计链 + 可选 `HMAC-SHA256` 签名校验。

### 跨市场、跨券商 &amp; AI 模型兼容矩阵（不限币安 / 支持 USD · EUR · CNY · USDC · USDT）

`PreTradeRiskGate` 内核不连任何交易所 API，采用纯无量纲比例数学（按真实 `min_notional` 与 `step_size` 向上凑整后复算 `effective_notional × stop_pct / equity`），只要名义本金与账户净值使用同一计价币种，全市场通用：

| 市场 / 场景 | 适用平台与框架 | 可直接运行的零依赖桥接示例 |
|---|---|---|
| **AI 金融大模型 &amp; 交易 Agent** | [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos)、LLM / ML 策略 *（绝不用概率模型给概率模型当刹车）* | [`examples/kronos_guard_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/kronos_guard_bridge.py) |
| **欧洲/全球自托管链上永续** | **Hyperliquid** (`hyperliquid-python-sdk`, USDC)、Kraken、Coinbase、OKX、Bybit | [`examples/hyperliquid_guard_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/hyperliquid_guard_bridge.py) |
| **外汇 / 黄金 CFD / Prop Firm 考核** | **MetaTrader 5 (MT5)**、OANDA、cTrader — 专防 **FTMO / Topstep / Apex** 单笔超亏爆号 | [`examples/mt5_forex_prop_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/mt5_forex_prop_guard.py) |
| **欧美合规美股 &amp; CME 期货** | **Interactive Brokers (IBKR 爱尔兰 MiCA 牌照, `ib_async`)**、**Alpaca**、Tradovate (`MNQ/ES/GC`) | [`examples/ibkr_futures_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ibkr_futures_guard.py) |
| **国内商品/股指期货（人民币）** | **VnPy (VeighNa CTP)** CTA 策略 + 节假日防跳空一键禁开新仓（`entry_pause`） | [`examples/vnpy_cta_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/vnpy_cta_guard.py) |
| **Freqtrade / CCXT 加密机器人** | `AtlasGuardMixin`（防忘写 `super()` 绕过）与 1 行 `@atlas_guard` 装饰器 | [`examples/freqtrade_mixin_strategy.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/freqtrade_mixin_strategy.py) |

---

## 1. 30 秒极速上手（严格区分生产网关与 UI Demo）

> **生产 / 演示彻底分离（`v1.6.0`）**：
> - **实盘/回测机器人接入**：请务必运行 **`atlas-gate-server`**（`python -m atlas_risk_guard.server`）——**零合成假数据**、支持 Bearer Token 鉴权（`ATLAS_API_TOKEN`）、强制 `Content-Type: application/json` 防浏览器 CSRF、`/api/v1/entry-pause` 默认只读（改由本地原子 CLI 控制），并支持 `--context-file`（挂接真实券商快照）或 `--standalone-rules-only`。
> - **仅浏览可视化前端 Demo**：运行 `python adapter/demo_server.py`（内置合成演示持仓 `XAU/MRVL/AMZN` 与模拟新闻——**严禁将任何实盘策略指向 `demo_server.py`**）。

通过 PyPI 一行安装（由 GitHub Actions OIDC 自动构建，附 PEP 740 加密来源证明；国内推荐使用清华源）：

```bash
pip install atlas-risk-guard -i https://pypi.tuna.tsinghua.edu.cn/simple
atlas-redteam-demo                               # 免 API Key <1s 实测拦死 6 种 AI/机器人绕过 + 审计链核验
npx skills add cezzv0816-max/atlas-risk-guard    # 一行安装 Claude Code / Cursor / Codex 标准 Skill
```

启动**零假数据生产风控网关**（先挂不拦单的 `shadow` 影子模式观察）：

```bash
# 模式 1：挂接你自己的实盘券商/新闻快照文件（完整启用 8 层风控）
ATLAS_API_TOKEN="请替换为随机密钥" ATLAS_GATE_MODE=shadow \
  atlas-gate-server --context-file ./broker_context.json --data-dir ./data

# 模式 2：纯数学离线规则模式（严格执行第 1–4 与第 8 层；第 5–6 层透明标记为 DISABLED_BY_CONFIG）
ATLAS_API_TOKEN="请替换为随机密钥" ATLAS_GATE_MODE=shadow \
  atlas-gate-server --standalone-rules-only --data-dir ./data
```

跑一遍盘前自检、审计链核验并导出独立 HTML 诊断报告：

```bash
atlas-preflight-canary --standalone-rules-only --data-dir data            # 纯只读盘前三轨自检
atlas-verify-audit data/pre_trade_audit.jsonl                             # 校验从第 1 条起完整哈希链（可加 --hmac-key）
atlas-audit-report data/pre_trade_audit.jsonl --format html --out shadow-report.html
```

Docker Compose（`ATLAS_API_TOKEN="<随机密钥>" docker compose up -d`）强制要求设置 `ATLAS_API_TOKEN`（无默认弱口令），默认拉起干净的生产服务 `atlas-risk-gate`（仅映射到宿主机 `127.0.0.1:8899`）。**注意**：Compose 开箱默认 `ATLAS_STANDALONE_RULES_ONLY=1`（严格执行第 1–4 与 8 层，第 5–6 层显式 `DISABLED_BY_CONFIG`），需挂载你的券商/新闻快照并设置 `ATLAS_CONTEXT_FILE` 以启用完整 8 层；如需跨机访问务必前置 Caddy/Nginx/Tailscale TLS（`atlas-gate-server` 本身为明文 HTTP）。*（可视化演示 UI 见 `docker compose --profile demo up`，独立跑在 `8898` 端口。）*

### 方式 A — Freqtrade 接入（`AtlasGuardMixin`，防忘写 `super()` 绕过）
```python
import os
from atlas_risk_guard import AtlasGuardMixin
from freqtrade.strategy import IStrategy

class MyStrategy(AtlasGuardMixin, IStrategy):
    atlas_guard_url = "http://127.0.0.1:8899"
    atlas_guard_api_token = os.environ.get("ATLAS_API_TOKEN")
    atlas_guard_account_id = "main-usdm"
    atlas_guard_timeout = 1.0         # enforce 模式下超时默认 Fail-Closed 拒单
    stoploss = -0.04

    # 仅在连接 --standalone-rules-only（未挂 --context-file）时需要覆写；
    # 挂接了 --context-file 时无需覆写，服务端默认只信任权威快照持仓。
    def atlas_resolve_open_positions(self):
        return []  # 或从 Trade.get_open_trades() 映射 pair / net_notional / exchange_stop_price

    def confirm_trade_entry(self, pair, order_type, amount, rate, time_in_force,
                            current_time, entry_tag, side, **kwargs) -> bool:
        return True  # __init_subclass__ 会在此之前强制执行门禁校验
```
> 若 `wallets` 净值或 `open_positions` 缺失且服务端未挂接权威 `--context-file` 快照，`v1.6.1` 将直接 **Fail-Closed 拒单**（`RISK_INPUT_MISSING_FAIL_CLOSED` / `POSITION_STATE_MISSING_FAIL_CLOSED`），绝不静默跳过。

### 方式 B — CCXT / 自定义脚本（1 行 `@atlas_guard` 装饰器）
```python
import os
from atlas_risk_guard import atlas_guard

@atlas_guard(
    url="http://127.0.0.1:8899",
    api_token=os.environ.get("ATLAS_API_TOKEN"),
    account_id="desk-1",
    raise_on_deny=True,
)
def place_order(symbol, side, entry_price, stop_price, notional_usdt, equity_usdt,
                open_positions, min_notional=100.0, step_size=0.001):
    ...  # 仅在门禁放行时执行真实下单
```

### 方式 C — 纯内存嵌入式 Python 库（免起独立服务、零端口）
```python
from atlas_risk_guard import GateConfig, PreTradeRiskGate

# 无新闻/日历数据源时使用 GateConfig.standalone_rules_only()；
# 默认 GateConfig() 要求挂接实时 context_provider，否则第 5–6 层 Fail-Closed 拒单。
gate = PreTradeRiskGate(
    data_dir="data",
    config=GateConfig.standalone_rules_only(mode="enforce"),
)
verdict = gate.evaluate({
    "account_id": "desk-1", "strategy_id": "donchian-4h",
    "symbol": "NBIS/USDT:USDT", "side": "SHORT",
    "entry_price": 84.88, "stop_price": 91.86,
    "notional_usdt": 120.0, "equity_usdt": 1000.0,
    "min_notional": 100.0, "step_size": 0.1,
    "open_positions": [],
})
if verdict["allow"]:
    ...  # 合规放行后再发单
```

### 方式 D — 按账户 / 策略 / 单只标的精细化覆写（`params_by`）
支持严格优先级 `base < accounts < strategies < symbols`（详见 [`examples/gate_config_params_by.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/gate_config_params_by.json)），同时支持按标的声明 `symbol_exchange_filters`（`min_notional` / `step_size`）与 `custom_sectors`；任何未知字段或非法阈值均按 `SYSTEM_ERROR / CONFIG_INVALID_FAIL_CLOSED` 闭锁拒单。

---

## 2. 8 层严格 Fail-Closed 下单前风控规则（`v1.6.1` MIT）

每笔校验均通过**跨进程文件锁 + `O_APPEND` + `os.fsync()`** 追加写入带 `config_sha256` 的单调哈希链日志（`data/pre_trade_audit.jsonl`），并严格区分 **`BUSINESS_REJECT`** 与 **`SYSTEM_ERROR`**：

1. **止损缺失、方向与参数合法性**（`STOP_PRICE_MISSING` / `STOP_DIRECTION_INVALID` / `INVALID_EXCHANGE_FILTER`）：拦截无止损单、方向写反或负数/非数值交易所过滤参数。
2. **分资产 & 按单标的止损宽度上限**（`FINAL_STOP_DISTANCE_INVALID`）：默认美股 `<= 6.0%` / 加密 `<= 8.0%`，支持 `params_by` 单标的收紧。
3. **凑整后精确单笔风险预算硬帽**（`TRADE_RISK_EXCEEDS_LIMIT` / `RISK_INPUT_MISSING_FAIL_CLOSED`）：先按交易所 `step_size` 与 `min_notional` 向上凑整计算 `effective_notional`（在配置过滤器与请求参数之间严格取**更严/更大**的凑整结果，调用方绝无法用更小的 `step_size` 削弱配置），再按精确红线 `<= max_loss_per_trade_pct` 复算（**零隐式容差**；缺少 `notional_usdt` 或 `equity_usdt` 默认拒单）。
4. **在仓硬止损覆盖与账户快照独立新鲜度**（`EXISTING_POSITION_UNPROTECTED` / `POSITION_STATE_MISSING_FAIL_CLOSED` / `ACCOUNT_CONTEXT_STALE_FAIL_CLOSED` / `ACCOUNT_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED`）：校验每笔在仓持仓均具备**正数且方向合法**的交易所硬止损（`> 0`、多单 `< mark_price`、空单 `> mark_price`）。挂接 `context_provider` / `--context-file` 时默认忽略请求体自报的 `open_positions` 与 `equity_usdt`，并**独立校验 `status` 账户快照时间戳**（新鲜新闻绝不能掩盖过期账户快照；缺失、超 `600s` 或未来偏移超 `60s` 均 Fail-Closed）。
5. **总槽位 / 可配置板块分组 / 总杠杆封顶**（`POSITION_SLOT_FULL` / `SECTOR_CORRELATION_CAP` / `LEVERAGE_EXCEEDS_LIMIT` / `POSITION_NOTIONAL_MISSING_FAIL_CLOSED`）：同标的加仓默认同样计入槽位与板块上限（`allow_addon_bypass_caps=False`）；支持静态默认分组 + `custom_sectors` 自定义映射 + 未归类 `other` 板块封顶（`max_other_sector_positions`，非实时滚动相关矩阵）；杠杆兼容 `net_notional` / `notional_usdt` / `abs(qty)*mark_price`，缺值直接 Fail-Closed。
6. **宏观 FOMC & 美股 ±24h 财报黑窗**（`FOMC_MACRO_BLACKOUT_ACTIVE` / `EARNINGS_WINDOW_24H_PROTECTION` / `*_CONTEXT_UNAVAILABLE_FAIL_CLOSED` / `*_TIMESTAMP_MISSING_FAIL_CLOSED` / `*_CONTEXT_STALE_FAIL_CLOSED`）：独立校验 `news` 时间戳；未挂接日历源、缺时间戳、未来偏移或过期时**直接拒单**，除非显式关闭（`GateConfig.standalone_rules_only()`）。
7. **24h 新鲜度新闻催化 VETO**（`CATALYST_VETO_ACTIVE` / `NEWS_CONTEXT_UNAVAILABLE_FAIL_CLOSED` / `NEWS_CONTEXT_TIMESTAMP_MISSING_FAIL_CLOSED` / `NEWS_CONTEXT_STALE_FAIL_CLOSED`）：拦截逆重磅新闻开单，硬过滤超 24 小时旧闻，并同时校验 `status.catalyst_veto` 与 `news.events` 各自时间戳。
8. **节假日 / 薄盘一键禁新开（`entry_pause`）**（`ENTRY_PAUSE_ACTIVE` / `ENTRY_PAUSE_FILE_INVALID`）：原子写盘开关（`atlas-entry-pause on --hours 24`），只拦截新开仓、绝不中断既有平仓与止损监控；生产网关默认禁止 HTTP 修改，强制通过本地 CLI / 文件边界控制；状态文件损坏按 `SYSTEM_ERROR` 闭锁。

### 工程安全边界速查表（能力 / 运维前提 / 非承诺）

| Atlas 代码已保证 | 需要部署方自行配合 | Atlas 明确不宣称 |
|---|---|---|
| 8 层默认严格 Fail-Closed（**36/36** 对抗单测验证）：缺输入、缺/过期/未来偏移时间戳、负数或反向在仓止损一律拒单 | 挂载真实券商/新闻快照 `--context-file` 以启用全部 8 层；离线纯数学模式显式启用 `--standalone-rules-only`（仅 1–4 与 8 层） | **不是**黑盒交易策略或收益保证（60 笔消融仅为固定合成信号回归基准） |
| 反绕过默认值（禁请求降级 `shadow`、禁伪造持仓/净值、禁 `step_size` 削弱配置）+ Bearer / CSRF 415 / Origin &amp; Host 403 | 配置强随机 `ATLAS_API_TOKEN`；若跨机访问务必前置 Caddy/Nginx/Tailscale TLS（`atlas-gate-server` 本身明文 HTTP） | **不是**实时滚动相关性矩阵（采用静态默认分组 + 用户可配置 `custom_sectors`） |
| 跨进程锁 `O_APPEND + fsync` 审计链，绑定 `config_sha256`、严格创世头校验（`first_seq == 1`）与可选 `ATLAS_AUDIT_HMAC_KEY` | 配置带外 `ATLAS_AUDIT_HMAC_KEY` **并配合异机日志投递 / 外部锚定 `last_seq` 与 `head_sha256`**（本机 HMAC 仍无法单独发现**删除尾部 N 条记录**或 root 篡改） | **暂无**第三方外部实盘验证记录（90 天公开账本目前处于 Day 1 / `0 / 50` 笔） |

---

## 3. 项目由来、时间线说明与可复现基准

**时间线透明披露**：本开源仓库创建于 **2026 年 12 月**（`v1.0.0 → v1.6.1`），是从私有 7×24 多资产交易引擎中解耦出的策略无关风控层。为了不依赖无法核验的私有历史，项目另设物理隔离的 **90 天公开前向验证账本**（[`/verify/`](https://atlasrisk.top/verify/)），从 **Trade #0** 起预注册核心规则 SHA-256 并按双周披露纯百分比指标（零资金披露）。*（冻结期 Day 1 / 0 笔成交阶段，历经两轮逐行对抗性源码审计并一次性补齐全部 Fail-Open 边界，单元测试由 11 个扩至 36 个，并透明重签冻结规则哈希至 `v1.6.1`，详见 `verify/ledger.json` `#00-R1` 与 `#00-R2` 公告。）*

### 3 秒可复现 CI 确定性合成消融测试（零依赖）
```bash
python examples/ablation_stop_ceiling.py
```
回放固定不可变的 **60 笔高波合成测试集**（[`examples/ablation_snapshot_v1.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ablation_snapshot_v1.json)，CI 锁死输出哈希 `Result SHA-256: 5a2601586f41...` — 仅用于确定性回归验真，**不代表实盘盈利承诺**）：

| 固定 60 笔合成测试集 | 门禁关闭 | 门禁开启（`v1.6` 精确 6% 止损帽 / 1.00% 风险帽） | 过滤效果 |
|---|---:|---:|---|
| 放行 / 拦截笔数 | `60` / `0` | `40` / `20` | 拦截 20 笔宽止损 / 超精确风险红线信号 |
| 单笔最差亏损（%） | `-2.59%` | **`-0.98%`** | 单笔尾部亏损压缩 **`-62.2%`** |
| 合成峰值最大回撤（%） | `-13.39%` | **`-3.82%`** | 峰值回撤压缩 **`-71.5%`** |

### 可复现延迟、吞吐与并发压测（零依赖，真实 `fsync` 落盘口径）
```bash
python examples/benchmark_gate.py
```
采用高精度 `time.perf_counter()` 与真实 `O_APPEND + os.fsync()` 对生产网关 `atlas-gate-server` 实测（已接入 Linux + Windows CI）：

| 压测项（参考环境：Python 3.12 · Windows 11 SSD · `fsync_audit=True`） | P50 | P95 | P99 | 吞吐 |
|---|---:|---:|---:|---:|
| 纯 8 层规则评估（进程内） | **`0.15 ms`** | `0.23 ms` | `0.30 ms` | — |
| 进程内端到端（含 `O_APPEND + fsync` + 跨进程锁 + SHA-256） | **`1.45 ms`** | `1.70 ms` | `1.93 ms` | `~648 ops/s` |
| 本地环回 HTTP `POST /api/v1/pre-trade-check`（生产网关，单线程） | **`2.70 ms`** | `3.63 ms` | `13.4 ms` | `~304 req/s` |
| 本地环回 4 线程并发压测（哈希链 0 断号） | **`7.33 ms`** | `8.34 ms` | `9.87 ms` | `~531 req/s` |

*（实际延迟随宿主 OS 与磁盘 `fsync` 性能浮动；请直接在本机运行 `python examples/benchmark_gate.py --json` 获取实测值。）*

---

## 4. V5.2 在线交互 Demo、观测面板与原生 Android 端

### Web V5.2 交互演示台（`adapter/demo_server.py` 与 [`/demo/`](https://atlasrisk.top/demo/)）
全部界面均可在 [`/demo/`](https://atlasrisk.top/demo/) 免登录体验（直连币安公开永续行情，演示账户数据脱敏合成）：
- **星穹动态引导页 & 自定义壁纸**：5 节点全息引导页、支持本地图片/MP4/WebM 壁纸上传（已加真实文件头魔数校验，≤ 64 MB），按 **`M`** 键一键切换**机构纯黑（Obsidian）模式**。
- **多资产控制页 + `+ 自选` 观察列表**：内置 31 跨资产合约 + 任意币安 USDT 永续实时观察、衍生品拥挤脉冲条、2×4 风险簇矩阵、交互式 8 层门禁压测器与严格 `中 / EN` 切换。

<table>
  <tr>
    <td width="50%"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-portal.png" alt="星穹空间引导页" /><br /><sub><b>星穹空间引导页</b> — 5 节点全息水母弧阵 + 自定义图片 / MP4 视频壁纸</sub></td>
    <td width="50%"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-console.png" alt="黑曜石多资产主控台" /><br /><sub><b>黑曜石多资产主控台</b> — 31 合约 + <code>+ 自选</code> 任意币安永续、衍生品脉冲与 2×4 风险簇</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-gate.png" alt="交互式 8 层风控门禁实测" /><br /><sub><b>交互式 8 层门禁实测</b> — 红框白话拦单解读 + SHA-256 原始 JSON 回执</sub></td>
    <td width="50%"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-intel.png" alt="情报归因与运行遥测" /><br /><sub><b>情报复盘与运行遥测</b> — 15m 异动归因、决策轨迹、纯比例曲线与 4 核耗时</sub></td>
  </tr>
</table>

### 原生 Android 客户端（`v1.5.3`）与移动端 PWA
- **零第三方依赖原生安卓端（[`mobile-android/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/mobile-android)）**：纯 Java 编写（Android 8.0–15），含 Obsidian 主控中心、31 合约拥挤度雷达底部抽屉、桌面半透明玻璃 HUD 小组件与 Android Keystore 硬件加密存储。
- **跨平台移动端 PWA**：iOS Safari / Android Chrome 打开在线 Demo 均可「添加到主屏幕」。

<table>
  <tr>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-widget.jpg" alt="安卓桌面半透明玻璃 HUD 小组件" /><br /><sub><b>桌面半透明玻璃 HUD 小组件</b> — 15/15 健康环形图、24h 自愈曲线、Top 3 能量条与日程</sub></td>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-hub.jpg" alt="安卓 Obsidian 主控中心" /><br /><sub><b>Obsidian 主控中心</b> — 2×2 主机与风控遥测、新闻 VETO、15m 异动归因与快捷工具</sub></td>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-radar.jpg" alt="安卓 31 合约态势与衍生品拥挤雷达" /><br /><sub><b>31 合约衍生品拥挤雷达</b> — 原生底部抽屉、多空极挤进度条与费率/队列筛选</sub></td>
  </tr>
</table>
<p align="center"><sub><i>以上为双语版 Android v1.5.3 在 Galaxy S25 Ultra 连接公开在线 Demo 的真机实拍图（账户净值脱敏为 <code>DEMO</code>，拒绝伪造收益截图）。</i></sub></p>

### 观测与仓库结构
- **Prometheus & Grafana**：原生暴露 `/health` 与 `/metrics`（进程内计数器，重启归零；持久化审计见 `pre_trade_audit.jsonl`），内置 Grafana 看板 [`deploy/grafana-atlas-gate.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/grafana-atlas-gate.json) 与告警规则 [`deploy/prometheus-atlas-gate.yml`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/prometheus-atlas-gate.yml)。
- **核心目录**：[`atlas_risk_guard/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/atlas_risk_guard)（`v1.6.1` 零依赖 SDK、独立生产认证网关 `server.py` 与 5 个 CLI）、[`adapter/demo_server.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/adapter/demo_server.py)（**仅限前端 UI 演示**）、[`web/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/web) & [`demo/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/demo)（V5.2 前端与在线 Demo）、[`mobile-android/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/mobile-android)（原生 Android 客户端）、[`verify/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/verify)（90 天验证账本）、[`tests/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/tests)（**36 项对抗性安全回归测试**，覆盖 Python `3.10–3.13` Linux + Windows）。

---

## 5. AI 编程助手参考规范（`llms.txt`）

仓库内附纯文本接入规范 [`llms.txt`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/llms.txt)。**建议在交给任何 AI 助手前先自行通读原文**——该规范强制使用干净的生产网关 `atlas-gate-server`（绝不用 `demo_server.py`）、限定监听 `127.0.0.1:8899` + Bearer Token 鉴权、强制先跑 `shadow` 影子模式、绝不修改策略逻辑且绝不触碰交易所 API 密钥。

---

## 6. 安全边界、供应链溯源与开源协议

- **可审计供应链**：零第三方运行时依赖（`dependencies = []`）、PyPI OIDC + PEP 740 来源证明、GitHub CodeQL SAST 扫描与 OpenSSF Scorecard 持续监控。完整安全边界与漏洞上报见 [`SECURITY.md`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/SECURITY.md)。
- **开源边界说明（100% 宽松 MIT 协议，非 AGPL）**：本仓库内全部内容（`v1.6.1` 风控 SDK、生产认证网关、跨市场适配器、审计与哨兵 CLI、Prometheus / Grafana 模板、V5.2 作战台前端与原生 Android 客户端）均按宽松 **MIT 协议**开源（[`LICENSE`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/LICENSE)，**非 AGPL、无传染性**）。可选的预打包自托管商业部署包与 1 对 1 工程支持见[项目官网（atlasrisk.top）](https://atlasrisk.top/)与[爱发电官方电铺（afdian.com/a/atlasC）](https://afdian.com/a/atlasC)。
- **免责声明**：本项目仅用于本地下单前风控校验、审计留痕与只读可视化观测，不构成投资建议，不承诺任何策略盈利。
