# DeepSpeed 配置生成器

一个纯前端的 DeepSpeed 配置生成工具（静态 HTML/JS/CSS），可生成 `deepspeed.json`，支持导入现有配置进行编辑，包含常见配置项的说明与合理默认值，并支持中英双语界面切换。

## 功能

> 说明：DeepSpeed 版本在演进，不同版本可能包含额外配置项或键名差异。本工具覆盖常用/主流配置并提供“自定义条目”以补充缺口。
# DeepSpeed 配置生成器 / DeepSpeed Config UI

[中文](#中文) | [English](#english)

一个纯前端的 DeepSpeed 配置生成工具（静态 HTML/JS/CSS），可交互式生成 `deepspeed.json`，支持导入/编辑/导出与中英文界面切换。AIO 配置随 ZeRO 的 NVMe Offload 场景按需出现，符合程序员编写配置文件的逻辑与上下文。

---

## 中文

**特性**
- 清晰模块：
	- 通用、数值精度（FP16/BF16/AMP，互斥）
	- ZeRO 优化（含 Offload 到 CPU/NVMe；AIO 在 NVMe 时可见）
	- 优化器与调度器（合并在同一模块，便于联动配置）
	- 激活检查点、TensorBoard、自动调优、自定义条目
- 实时 JSON 预览：随改随更，可复制或下载为 `deepspeed.json`。
- 导入已有配置：加载并回填表单，自动推断精度/Offload/调度器类型。
- 搜索与折叠：支持按名称/说明过滤字段；各模块可折叠管理信息密度。
- 多语言：界面文本与禁用原因徽标均支持中英文切换（localStorage 记忆选择）。

> 说明：DeepSpeed 版本在演进，可能存在键名/含义差异。未覆盖项可通过“自定义条目”补充。

**模块结构**
- 通用：批次、日志间隔、梯度裁剪、耗时细分。
- 数值精度：FP16/BF16/AMP 三选一；切换会清理其他模式树。
- ZeRO 优化：阶段选择与通信/分桶/Offload 配置。
	- Offload 选择 CPU/NVMe；当选择 NVMe 时，会显示 AIO 字段并写入顶层 `aio.*`。
	- 当 Offload 切回 CPU/禁用或 ZeRO=0 时，自动从 JSON 清理 `aio` 子树。
- 优化器与调度器：集中管理 `optimizer.*` 与 `scheduler.*`。
- 激活检查点：`activation_checkpointing.*`。
- TensorBoard：`tensorboard.*`。
- 自动调优：`autotuning.enabled`。
- 自定义条目：按点分路径写入任意键值（值需为合法 JSON）。

**字段映射速查**
- 通用：`train_micro_batch_size_per_gpu`、`gradient_accumulation_steps`、`gradient_clipping`、`steps_per_print`、`wall_clock_breakdown`
- 精度：`fp16.*` / `bf16.*` / `amp.*`（互斥）
- ZeRO：`zero_optimization.*`（含 `offload_optimizer` / `offload_param`）
- 优化器：`optimizer.type`、`optimizer.params.{lr, betas, eps, weight_decay}`
- 调度器：`scheduler.type` 与 `scheduler.params.*`
- AIO：`aio.{block_size, queue_depth, single_submit, overlap_events}`（仅 NVMe Offload 时）
- TensorBoard：`tensorboard.enabled|output_path|job_name`
- 自动调优：`autotuning.enabled`

**快速开始**
- 直接双击 `index.html` 用浏览器打开；或在本地起一个静态服务器：

```powershell
# 在项目根目录运行
python -m http.server 5500
# 然后在浏览器打开 http://localhost:5500/
```

**使用流程**
1) 在左侧面板依次配置各模块；
2) 需要 NVMe Offload 时，先在 ZeRO 选择 NVMe，再调整 AIO 参数；
3) 右侧 JSON 预览可复制或下载；
4) 可导入已有 `deepspeed.json` 继续编辑；
5) 未覆盖的键，使用“自定义条目”按路径写入。

**示例**
- `examples/sample_config.json`：可在页面右上角“导入 JSON”加载。

**开发与结构**
- 目录：
	- `index.html`：页面骨架
	- `assets/styles.css`：样式
	- `assets/app.js`：逻辑与渲染（含 i18n、可见性/默认值、预览构建、导入导出）
	- `examples/`：示例配置
- 关键交互：
	- AIO 与 NVMe Offload 门控；ZeRO=0 或非 NVMe 时移除 `aio`。
	- “禁用原因”徽标支持中英文（例如 ZeRO 阶段限制、优化器参数适用性）。
	- `optimizer` 与 `scheduler` 合并展示，便于同时配置。

**兼容性与提示**
- 推荐使用现代浏览器（Chromium/Firefox/Safari）。
- 生成的 JSON 需与您的 DeepSpeed 版本与训练脚本匹配。
- 高级/专项特性（如 MoE、Pipeline）可通过“自定义条目”扩展。

**贡献**
- 欢迎 PR：新增字段、修正文案、改进交互或文档。
- Issue 请尽量附浏览器版本、复现步骤与示例配置。

**许可证**
- 建议选择 MIT 或 Apache-2.0 许可证。请在仓库根目录添加 `LICENSE` 文件。

---

## English

**Overview**
- A pure front‑end DeepSpeed config generator (static HTML/JS/CSS) to interactively build `deepspeed.json`. It supports import/edit/export and bilingual UI (Chinese/English). AIO options appear only when ZeRO uses NVMe Offload, aligning with the way developers write configs.

**Features**
- Clear modules:
	- General, Precision (FP16/BF16/AMP, mutually exclusive)
	- ZeRO Optimization (with CPU/NVMe Offload; AIO shown when NVMe is selected)
	- Optimizer + Scheduler (combined in one module)
	- Activation Checkpointing, TensorBoard, Autotuning, Custom entries
- Live JSON preview: copy or download as `deepspeed.json`.
- Import existing config: auto‑infer precision/offload/scheduler type and populate fields.
- Search and collapse: filter by label/hint; collapse sections to manage density.
- i18n: all UI texts and disabled‑reason badges switch with language (persisted via localStorage).

> Note: DeepSpeed evolves. For keys not covered yet, use the Custom section.

**Module structure**
- General: batch, logging interval, gradient clipping, wall‑clock breakdown.
- Precision: choose exactly one of FP16/BF16/AMP; switching clears other trees.
- ZeRO: stage and communication/buckets/offload.
	- Offload to CPU or NVMe. When NVMe is selected, AIO fields appear and write to top‑level `aio.*`.
	- Switching to CPU/None or ZeRO=0 removes the `aio` subtree from output.
- Optimizer + Scheduler: `optimizer.*` and `scheduler.*` together.
- Activation Checkpointing: `activation_checkpointing.*`.
- TensorBoard: `tensorboard.*`.
- Autotuning: `autotuning.enabled`.
- Custom: write any dotted key with a JSON value.

**Field map (quick)**
- General: `train_micro_batch_size_per_gpu`, `gradient_accumulation_steps`, `gradient_clipping`, `steps_per_print`, `wall_clock_breakdown`
- Precision: `fp16.*` / `bf16.*` / `amp.*` (mutually exclusive)
- ZeRO: `zero_optimization.*` (with `offload_optimizer` / `offload_param`)
- Optimizer: `optimizer.type`, `optimizer.params.{lr, betas, eps, weight_decay}`
- Scheduler: `scheduler.type` + `scheduler.params.*`
- AIO: `aio.{block_size, queue_depth, single_submit, overlap_events}` (NVMe only)
- TensorBoard: `tensorboard.enabled|output_path|job_name`
- Autotuning: `autotuning.enabled`

**Quick start**
- Open `index.html` directly in a browser, or serve the folder locally:

```powershell
# From project root
python -m http.server 5500
# Open http://localhost:5500/ in the browser
```

**How to use**
1) Configure sections from left to right;
2) If you need NVMe offload, select NVMe under ZeRO first, then tune AIO;
3) Copy or download JSON from the right preview;
4) Import an existing `deepspeed.json` to continue editing;
5) Use Custom to add any missing keys by dotted path.

**Example**
- `examples/sample_config.json`: import it via “Import JSON”.

**Development & layout**
- Files:
	- `index.html`: page skeleton
	- `assets/styles.css`: styles
	- `assets/app.js`: logic + rendering (i18n, visibility/defaults, preview build, import/export)
	- `examples/`: sample config
- Key interactions:
	- AIO gated by NVMe Offload; removed when ZeRO=0 or offload != NVMe.
	- Disabled‑reason badges support both languages (e.g., ZeRO stage constraints, optimizer param applicability).
	- Optimizer and Scheduler are combined for a coherent workflow.

**Compatibility**
- Modern browsers recommended (Chromium/Firefox/Safari).
- Ensure the JSON matches your DeepSpeed version and training scripts.
- For advanced features (MoE, Pipeline, etc.), extend via Custom.

**Contributing**
- PRs welcome: new fields, copy updates, UX improvements, docs.
- When filing issues, include browser version, repro steps, and sample config if possible.

**License**
- Suggested: MIT or Apache-2.0. Please add a `LICENSE` file at repo root.
- 右上角下拉框可切换中文/英文；选择会保存在浏览器 localStorage。

## 常见字段映射
- `train_micro_batch_size_per_gpu`、`gradient_accumulation_steps`、`gradient_clipping`、`steps_per_print`、`wall_clock_breakdown`
- 精度：`fp16.enabled` 与相关参数、`bf16.enabled`、`amp.enabled`（三者互斥）
- ZeRO：`zero_optimization.stage`、通信与分桶参数、`offload_optimizer`/`offload_param`（`device: cpu|nvme` 等）
- 优化器：`optimizer.type`，`optimizer.params.{lr, betas, eps, weight_decay}`
- 调度器：`scheduler.type`（如 `WarmupLR`、`WarmupDecayLR`、`Cosine`），及 `scheduler.params.*`
- 激活检查点：`activation_checkpointing.*`
- AIO：`aio.*`
	- 注意：AIO 仅在选择 NVMe Offload（优化器或参数）时显示并写入配置；若未使用 NVMe，`aio` 子树不会出现在导出的 JSON 中。
- TensorBoard：`tensorboard.enabled|output_path|job_name`
- 自动调优：`autotuning.enabled`

## 兼容性与提示
- 建议使用现代浏览器（Chromium/Firefox/Safari）。
- 生成的 JSON 需与您的 DeepSpeed 版本及训练代码匹配；若遇到未识别键，请在“自定义条目”中添加或参考官方文档。
- 对于 MoE、Pipeline 等高级/专项特性，请按需在“自定义条目”扩展相应配置。

## 许可
本项目仅为示例与便捷工具，按现状提供，无任何担保；请在使用前自行评估与验证配置在您环境中的适用性。
