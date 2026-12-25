<h1 align="center">Atlas Risk Guard &amp; Cockpit</h1>

<p align="center">
  <strong>给任意量化机器人与 AI 交易代理装上「确定性机械刹车片」（Python 3.10+ · 零第三方运行时依赖）</strong><br />
  <em>不绑定币安、跨市场通用的本地 8 层 Fail-Closed 下单前风控防火墙：兼容 <strong>Hyperliquid · IBKR 盈透 · MT5 外汇/Prop Firm · Alpaca · VnPy 国内期货 · Freqtrade · CCXT · 清华 Kronos / LLM 策略</strong>，配套 V5.2 作战台与双语 Android 客户端。</em>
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
  <a href="https://pypi.org/project/atlas-risk-guard/"><img src="https://img.shields.io/pypi/v/atlas-risk-guard?style=flat-square&amp;color=6ce0c2&amp;label=PyPI" alt="PyPI Version" /></a>
  <a href="https://deepwiki.com/cezzv0816-max/atlas-risk-cockpit"><img src="https://img.shields.io/badge/DeepWiki-Ask%20AI-4c9aff?style=flat-square" alt="Ask DeepWiki" /></a>
  <br />
  <a href="https://atlasrisk.top/demo/"><img src="https://img.shields.io/badge/在线体验-V5.2%20Demo-ebd197?style=flat-square" alt="Interactive Demo" /></a>
  <a href="https://atlasrisk.top/verify/"><img src="https://img.shields.io/badge/验证账本-Day--0-7ec2b1?style=flat-square" alt="Forward Audit Ledger" /></a>
  <a href="https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-9ad0dc?style=flat-square" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/Python-3.10%2B%20零依赖-a78bfa?style=flat-square" alt="Python 3.10+ Zero Deps" />
</p>

<p align="center">
  <a href="https://atlasrisk.top/demo/"><strong>免登录在线 Demo</strong></a>
  &nbsp;·&nbsp;
  <a href="https://atlasrisk.top/verify/"><strong>90 天公开验证账本</strong></a>
  &nbsp;·&nbsp;
  <a href="https://pypi.org/project/atlas-risk-guard/"><strong>PyPI (<code>pip install atlas-risk-guard</code>)</strong></a>
  &nbsp;·&nbsp;
  <a href="https://deepwiki.com/cezzv0816-max/atlas-risk-cockpit"><strong>AI 架构文档</strong></a>
  &nbsp;·&nbsp;
  <a href="https://atlasrisk.top/"><strong>项目官网</strong></a>
</p>

> **项目定位**：一套**券商无关、币种无关、可纯内存嵌入或本地环回运行**的**确定性下单前风控防火墙**（**不是**黑盒交易策略，也**不是** AI 信号生成器）。无论你的机器人跑在 **链上永续（Hyperliquid，欧盟 MiCA 后免中心化交易所）、欧美合规券商（IBKR 盈透 / Alpaca 美股与 CME 期货）、外汇与自营考核（MT5 / FTMO / Topstep）、国内商品期货（VnPy CTP）**，还是由 **清华 Kronos K 线大模型 / Claude / GPT** 生成信号——**完全不需要币安账户即可直接使用**。纯 Python 3.10+ 标准库（`dependencies = []`）、绝不触碰下单密钥、发单前 `< 1ms` 物理锁死 8 层风控红线并写入 SHA-256 防篡改审计链。

### 跨市场、跨券商 &amp; AI 模型兼容矩阵（不限币安 / 支持 USD · EUR · CNY · USDC · USDT）

`PreTradeRiskGate` 内核不连任何交易所 API，采用纯无量纲比例数学（`notional × stop_pct / equity`），只要名义本金与账户净值使用同一计价币种，全球全市场通用：

| 市场 / 场景 | 适用平台与框架 | 可直接运行的零依赖桥接示例 |
|---|---|---|
| **AI 金融大模型 &amp; 交易 Agent** | [`shiyu-coder/Kronos`](https://github.com/shiyu-coder/Kronos)、LLM / ML 策略 *（绝不用概率模型给概率模型当刹车）* | [`examples/kronos_guard_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/kronos_guard_bridge.py) |
| **欧洲/全球自托管链上永续** | **Hyperliquid** (`hyperliquid-python-sdk`, USDC)、Kraken、Coinbase、OKX、Bybit | [`examples/hyperliquid_guard_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/hyperliquid_guard_bridge.py) |
| **外汇 / 黄金 CFD / Prop Firm 考核** | **MetaTrader 5 (MT5)**、OANDA、cTrader — 专防 **FTMO / Topstep / Apex** 单笔超亏爆号 | [`examples/mt5_forex_prop_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/mt5_forex_prop_guard.py) |
| **欧美合规美股 &amp; CME 期货** | **Interactive Brokers (IBKR 爱尔兰 MiCA 牌照, `ib_async`)**、**Alpaca**、Tradovate (`MNQ/ES/GC`) | [`examples/ibkr_futures_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ibkr_futures_guard.py) |
| **国内商品/股指期货（人民币）** | **VnPy (VeighNa CTP)** CTA 策略 + 节假日防跳空一键禁开新仓（`entry_pause`） | [`examples/vnpy_cta_guard.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/vnpy_cta_guard.py) |
| **Freqtrade / CCXT 加密机器人** | `AtlasGuardMixin`（防忘写 `super()` 绕过）与 1 行 `@atlas_guard` 装饰器 | [`examples/freqtrade_mixin_strategy.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/freqtrade_mixin_strategy.py) |

---

## 1. 30 秒极速上手（先跑不拦单的 `shadow` 影子模式）

通过 PyPI 一行安装（由 GitHub Actions OIDC 自动构建，附 PEP 740 加密来源证明；国内推荐使用清华源）：

```bash
pip install atlas-risk-guard -i https://pypi.tuna.tsinghua.edu.cn/simple
```

或者直接从源码拉起本地环回风控服务（纯 Python 标准库，零 `pip install`）：

```bash
git clone https://github.com/cezzv0816-max/atlas-risk-cockpit.git
cd atlas-risk-cockpit
ATLAS_GATE_MODE=shadow python adapter/demo_server.py
```

跑一遍盘前自检、模拟拦截校验并导出独立 HTML 诊断报告：

```bash
atlas-preflight-canary --data-dir data                                    # 纯只读盘前三轨自检
python examples/pre_trade_check_client.py                                 # 演示 enforce / shadow / allow
atlas-verify-audit data/pre_trade_audit.jsonl                             # 校验 SHA-256 哈希链是否被篡改
atlas-audit-report data/pre_trade_audit.jsonl --format html --out shadow-report.html
```

同时提供 Docker Compose 一键部署（`docker compose up -d`，仅监听 `127.0.0.1:8899`，持久化 `data/pre_trade_audit.jsonl`）。

### 方式 A — Freqtrade 接入（`AtlasGuardMixin`，防忘写 `super()` 绕过）
建议先挂 7 天 **`shadow`** 模式（不拦截任何真实订单，仅记录本该拦截的高危单），看懂报告后再切 **`enforce`**：

```python
from atlas_risk_guard import AtlasGuardMixin
from freqtrade.strategy import IStrategy

class MyStrategy(AtlasGuardMixin, IStrategy):
    atlas_guard_url = "http://127.0.0.1:8899"
    atlas_guard_account_id = "main-usdm"
    atlas_guard_mode = "shadow"       # 影子试跑：只记账不拦单；验证无误后改 "enforce"
    atlas_guard_timeout = 1.0         # enforce 模式下超时默认 Fail-Closed 拒单
    stoploss = -0.04

    def confirm_trade_entry(self, pair, order_type, amount, rate, time_in_force,
                            current_time, entry_tag, side, **kwargs) -> bool:
        return True  # __init_subclass__ 会在此之前强制执行门禁校验
```

### 方式 B — CCXT / 自定义脚本（1 行 `@atlas_guard` 装饰器）
```python
from atlas_risk_guard import atlas_guard

@atlas_guard(url="http://127.0.0.1:8899", account_id="desk-1", mode="shadow")
def place_order(symbol, side, entry_price, stop_price, notional_usdt, equity_usdt=1000.0):
    ...  # 仅在门禁放行（或 shadow 模式）时执行真实下单
```

### 方式 C — 纯内存嵌入式 Python 库（免起独立服务、零端口）
如果不想额外维护一个 `127.0.0.1:8899` 本地 HTTP 进程，可以直接在你的策略主循环里 `import PreTradeRiskGate` 进程内同步调用（零网络开销，同样完整执行 8 层 Fail-Closed 规则与 SHA-256 哈希链审计）：

```python
from atlas_risk_guard import GateConfig, PreTradeRiskGate

gate = PreTradeRiskGate(data_dir="data", config=GateConfig(mode="shadow"))  # 验证无误后改为 "enforce"
verdict = gate.evaluate({
    "account_id": "desk-1", "strategy_id": "donchian-4h",
    "symbol": "NBIS/USDT:USDT", "side": "SHORT",
    "entry_price": 84.88, "stop_price": 91.86, "notional_usdt": 120.0, "equity_usdt": 1000.0,
})
if verdict["allow"]:
    ...  # 合规放行后再发单
```

### 方式 D — 按账户 / 策略 / 单只标的精细化覆写（`params_by`）
支持严格优先级 `base < accounts < strategies < symbols`（详见 [`examples/gate_config_params_by.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/gate_config_params_by.json)），任何未知字段或非法阈值均按 `SYSTEM_ERROR / CONFIG_INVALID_FAIL_CLOSED` 闭锁拒单。

---

## 2. 8 层 Fail-Closed 下单前风控规则（MIT 开源版全功能可用）

每笔校验都会写入带租户标签与单调序号的 **SHA-256 哈希链审计日志**（`data/pre_trade_audit.jsonl`），并严格区分 **`BUSINESS_REJECT`** 与 **`SYSTEM_ERROR`**：

1. **止损缺失与方向校验**（`STOP_PRICE_MISSING` / `STOP_DIRECTION_INVALID`）：拦截无止损单或止损方向写反的低级错误。
2. **分资产 & 按单标的止损宽度上限**（`FINAL_STOP_DISTANCE_INVALID`）：默认美股 `<= 6.0%` / 加密 `<= 8.0%`，支持 `params_by` 对单只高波标的单独收紧。
3. **凑整后单笔风险预算硬帽**（`TRADE_RISK_EXCEEDS_LIMIT`）：在交易所 `MIN_NOTIONAL` / `stepSize` 凑整**之后**二次复算真实亏损占比，防止 `1.0%` 止损红线被静默放大成 `2.7%`。
4. **在仓持仓硬止损覆盖审计**（`EXISTING_POSITION_UNPROTECTED`）：只要当前在仓持仓中有任意一笔缺失交易所硬止损，立刻禁止开任何新仓。*（开源版调用方直接在 `POST /api/v1/pre-trade-check` 请求体传入当前 `open_positions` 或接入 [`examples/freqtrade_bridge.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/freqtrade_bridge.py) 即可 100% 实盘生效。）*
5. **总槽位 / 同板块相关性簇 / 总杠杆封顶**（`POSITION_SLOT_FULL` / `SECTOR_CORRELATION_CAP` / `LEVERAGE_EXCEEDS_LIMIT`）：防止多只高度相关标的同向堆仓。
6. **宏观 FOMC & 美股 ±24h 财报黑窗**（`FOMC_MACRO_BLACKOUT_ACTIVE` / `EARNINGS_WINDOW_24H_PROTECTION`）：事件窗口前自动锁仓。
7. **24h 新鲜度新闻催化 VETO**（`CATALYST_VETO_ACTIVE`）：拦截逆重磅突发新闻开单，同时硬过滤超过 24 小时的旧闻复读误杀。
8. **节假日 / 薄盘一键禁新开（`entry_pause`）**（`ENTRY_PAUSE_ACTIVE` / `ENTRY_PAUSE_FILE_INVALID`）：原子写盘开关（`atlas-entry-pause on --hours 24`），只拦截全新开仓、绝不中断既有持仓的平仓与止损监控，支持到点自动恢复；状态文件损坏按 `SYSTEM_ERROR` 闭锁。

---

## 3. 项目由来、时间线说明与确定性回归测试

**时间线透明披露**：本开源仓库创建于 **2026 年 12 月**（`v1.0.0 → v1.5.3`），是从一套私有 7×24 多资产交易引擎（200+ 内部迭代）中抽离解耦出的策略无关风控层。为了不依赖无法核验的私有历史，项目另设了与实盘主机 100% 物理隔离的 **90 天公开前向验证账本**（[`/verify/`](https://atlasrisk.top/verify/)），从独立后的 **Trade #0** 起预注册核心规则 SHA-256 并按双周披露纯百分比指标（零资金披露）。

### 3 秒可复现 CI 确定性消融测试（零依赖）
```bash
python examples/ablation_stop_ceiling.py
```
回放固定不可变的 **60 笔高波合成测试集**（[`examples/ablation_snapshot_v1.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/examples/ablation_snapshot_v1.json)，CI 锁死输出哈希 `Result SHA-256: a61cde908e87...` — 仅用于确定性工程回归验真，**不代表实盘盈利承诺**）：

| 固定 60 笔合成测试集 | 门禁关闭 | 门禁开启（6% 止损帽 / 1% 风险帽） | 过滤效果 |
|---|---:|---:|---|
| 放行 / 拦截笔数 | `60` / `0` | `44` / `16` | 拦截 16 笔宽止损 / 超风险信号 |
| 单笔最差亏损（%） | `-2.59%` | **`-1.12%`** | 单笔尾部亏损压缩 **`-56.8%`** |
| 合成峰值最大回撤（%） | `-13.39%` | **`-3.80%`** | 峰值回撤压缩 **`-71.6%`** |

### 可复现延迟、吞吐与并发压测脚本（零依赖，3 秒自测）
```bash
python examples/benchmark_gate.py
```
在临时隔离目录中独立运行 3 组基准压测（已接入 Linux + Windows CI 自动验证）：进程内 8 层规则校验 + 磁盘 SHA-256 落盘、单线程环回 `POST /api/v1/pre-trade-check`、以及 4 线程并发环回压测，实时输出本机 `P50 / P95 / P99 / Max` 延迟、吞吐（`ops/s`）、峰值内存与完整单调哈希链核验结果（支持 `--json` 导出）。

---

## 4. V5.2 多资产作战台、自选观察合约与原生 Android 端（`v1.5.3`）

### Web V5.2 作战台 & 星穹引导页（`http://127.0.0.1:8899/`）
全部界面均可在 [`/demo/`](https://atlasrisk.top/demo/) 免登录直接体验（直连币安公开永续行情）：
- **星穹动态引导页 & 独立自定义壁纸**：全息 5 节点水母弧阵引导页（`1–5` 快捷键直达账户、合约星图、4 核运行态、新闻催化、财报日程）；引导页与主控制台支持**各自独立上传本地图片与 MP4 / WebM 动态视频壁纸（≤ 64 MB）**，按 **`M`** 键一键切换高对比度**机构纯黑（Obsidian）模式**。
- **多资产控制页 + `+ 自选` 自定义币安永续观察列表**：内置 31 个跨资产合约（加密 / 贵金属 / 能源 / 美港韩股永续），点击左侧 **`+ 自选`** 或搜索未命中时一键直添任意币安 USDT 永续（如 `DOGE`、`BNB`、`XRP`、`SUI`、`1000PEPE`），实时核验并拉取 `5m / 15m / 1h / 4h` K 线、4h EMA200、唐奇安通道、8h 资金费率与大户多空比，支持随时一键移除。
- **组合风控治理、情报复盘 & 门禁压测器**：31 合约衍生品拥挤度脉冲条、2×4 跨资产风险簇矩阵、`哨兵 PASS` & 节假日一键禁新开控制卡、15m 异动新闻归因、4 核 CPU/内存与扫描耗时遥测、交互式 8 层门禁压测器（白话中文拦单解读 + 原始 JSON 回执）、严格 0 泄漏 **`中 / EN`** 切换、全键盘流快捷键（`/`、`↑↓`、`1–4`、`Tab`、`M`）与 12 步交互引导。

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
- **零第三方依赖原生安卓端（[`mobile-android/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/mobile-android)）**：纯 Java 编写（Android 8.0–15），由 GitHub Actions 云端自动编译签名 APK（[`.github/workflows/build-android-apk.yml`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/.github/workflows/build-android-apk.yml)），开箱即连官方在线 Demo 或自托管 LAN / Tailscale / HTTPS 服务器：
  - **Obsidian Control Hub**：2×2 核心遥测卡、临近触发 Top 3 能量条、15m 异动归因、宏观/财报日历与 90 天验证账本入口；
  - **31 合约拥挤度雷达底部抽屉（`SheetUI`）**：支持 `全部 / 拥挤异动 / 盯多 / 盯空` 筛选、多空比进度条与 4h 触发距能量条；
  - **桌面半透明玻璃 HUD 小组件（`AtlasWidget`）**：像 Rainmeter 一样常驻手机桌面，显示账户/演示状态、健康环形图、24h 稳定性曲线与 Top 3 触发；
  - **全屏控制台 WebView（`ConsoleActivity`）+ Keystore 硬件加密认证**：支持系统相册 / MP4 壁纸选择器与 Android Keystore AES-GCM 认证存储。
- **跨平台移动端 PWA**：iOS Safari / Android Chrome 打开在线 Demo 或本地面板均可直接「添加到主屏幕」获得全屏 App 体验。

<table>
  <tr>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-widget.jpg" alt="安卓桌面半透明玻璃 HUD 小组件" /><br /><sub><b>桌面半透明玻璃 HUD 小组件</b> — 15/15 健康环形图、24h 自愈曲线、Top 3 能量条与日程</sub></td>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-hub.jpg" alt="安卓 Obsidian 主控中心" /><br /><sub><b>Obsidian 主控中心</b> — 2×2 主机与风控遥测、新闻 VETO、15m 异动归因与快捷工具</sub></td>
    <td width="33%" align="center" valign="top"><img src="https://raw.githubusercontent.com/cezzv0816-max/atlas-risk-cockpit/main/web/media/preview-mobile-radar.jpg" alt="安卓 31 合约态势与衍生品拥挤雷达" /><br /><sub><b>31 合约衍生品拥挤雷达</b> — 原生底部抽屉、多空极挤进度条与费率/队列筛选</sub></td>
  </tr>
</table>
<p align="center"><sub><i>以上为双语版 Android v1.5.3 在 Galaxy S25 Ultra 连接公开在线 Demo 的真机实拍图（账户净值脱敏为 <code>DEMO</code>，拒绝伪造收益截图）。</i></sub></p>

### 观测与仓库结构
- **Prometheus & Grafana**：原生暴露 `/health` 与 `/metrics`，内置 Grafana 看板 [`deploy/grafana-atlas-gate.json`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/grafana-atlas-gate.json) 与告警规则 [`deploy/prometheus-atlas-gate.yml`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/deploy/prometheus-atlas-gate.yml)。
- **核心目录**：[`atlas_risk_guard/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/atlas_risk_guard)（零依赖 SDK 与 4 个 CLI）、[`adapter/demo_server.py`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/adapter/demo_server.py)（本地网关服务端）、[`web/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/web) & [`demo/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/demo)（V5.2 前端与在线 Demo）、[`mobile-android/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/mobile-android)（原生 Android 客户端）、[`verify/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/verify)（90 天验证账本）、[`tests/`](https://github.com/cezzv0816-max/atlas-risk-cockpit/tree/main/tests)（Python `3.10–3.13` Linux + Windows CI 测试矩阵）。

---

## 5. AI 编程助手参考规范（`llms.txt`）

如果你使用 Claude Code、Cursor、Codex 或 Windsurf 辅助接入，仓库内附有纯文本集成规范 [`llms.txt`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/llms.txt)。**建议在交给任何 AI 助手前先自行通读原文**——该规范限定仅监听本地 `127.0.0.1:8899`、强制先以不拦单的 `shadow` 模式启动、绝不修改策略买卖逻辑且绝不触碰交易所 API 密钥。

---

## 6. 安全边界、供应链溯源与开源协议

- **可审计供应链**：零第三方运行时依赖（`dependencies = []`）、PyPI OIDC + PEP 740 来源证明、GitHub CodeQL SAST 扫描与 OpenSSF Scorecard 持续监控。安全边界与漏洞上报见 [`SECURITY.md`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/SECURITY.md)。
- **开源边界说明（100% 宽松 MIT 协议，非 AGPL）**：本仓库内全部内容（8 层风控 SDK、Freqtrade / CCXT 适配器、审计与哨兵 CLI、Prometheus / Grafana 模板、V5.2 作战台前端与原生 Android 客户端）均按宽松 **MIT 协议**开源（[`LICENSE`](https://github.com/cezzv0816-max/atlas-risk-cockpit/blob/main/LICENSE)，**非 AGPL、无传染性**，私人改造或商业内部集成均无源码披露义务）。对于希望省去自建实盘采集与无人值守运维环境的用户，可选的自托管打包套件说明单独维护在[项目官网](https://atlasrisk.top/)。
- **免责声明**：本项目仅用于本地下单前风控校验、审计留痕与只读可视化观测，不构成投资建议，不承诺任何策略盈利。
