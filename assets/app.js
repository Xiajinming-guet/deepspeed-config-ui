'use strict';

// ----- i18n -----
const i18n = {
  zh: {
    ui: {
      title: 'DeepSpeed 配置生成器',
      searchPlaceholder: '搜索配置名称或说明...',
      reset: '重置',
      resetTitle: '重置为默认配置',
      import: '导入JSON',
      importTitle: '从已有 deepspeed.json 导入',
      copy: '复制JSON',
      copied: '已复制',
      copyTitle: '复制 JSON 到剪贴板',
      download: '下载JSON',
      downloadTitle: '下载为 deepspeed.json',
      preview: 'JSON 预览',
      footerTip: '提示：悬停问号查看说明；未覆盖的配置可在“自定义条目”添加。',
      footerRefPrefix: '参考：',
      footerRefText: 'DeepSpeed 官网',
      alerts: {
        enterKeyPath: '请输入键路径',
        invalidJSON: '值不是合法 JSON',
        added: '已添加到配置',
        copyFailed: '复制失败：',
        importFailed: '导入失败：',
      },
      toggleOn: '开启',
      toggleOff: '关闭',
    },
    sections: {
      general: { title: '通用设置', intro: '全局训练批次、打印频率、裁剪与统计开关。' },
      precision: { title: '数值精度', intro: '选择一种混合精度模式（互斥）：FP16 / BF16 / AMP。' },
      zero: { title: 'ZeRO 优化', intro: '配置 ZeRO 阶段与通信/分桶/Offload（CPU/NVMe）。' },
      optimizer: { title: '优化器', intro: '选择优化器类型与参数（lr、betas、eps、权重衰减等）。' },
      scheduler: { title: '学习率调度器', intro: '可选调度器（例如 WarmupLR / WarmupDecayLR / Cosine）。' },
      act_ckpt: { title: '激活检查点', intro: '减少前向激活显存占用；可能带来额外计算开销。' },
      tensorboard: { title: 'TensorBoard 日志', intro: '可选：启用 TensorBoard 输出路径与任务名。' },
      aio: { title: '异步 I/O (AIO)', intro: 'NVMe Offload 等场景的异步 I/O 调优参数。' },
      autotuning: { title: '自动调优(可选)', intro: '开启自动调参试验（具体选项依 DeepSpeed 版本）。' },
      custom: { title: '自定义条目', intro: '未在上方覆盖的配置，可在此按路径添加。' },
    },
    fields: {
      mbsz: { label: '每GPU微批大小', hint: 'train_micro_batch_size_per_gpu：每张 GPU 上的微批大小。' },
      gas: { label: '梯度累计步数', hint: 'gradient_accumulation_steps：用于模拟更大批次以节省显存。' },
      gc: { label: '梯度裁剪阈值', hint: 'gradient_clipping：按范数裁剪梯度，0 表示不裁剪。' },
      spp: { label: '打印间隔步数', hint: 'steps_per_print：日志/统计打印的步数间隔。' },
      wcb: { label: '耗时细分', hint: 'wall_clock_breakdown：记录各阶段耗时（调试性能）。' },
      precision_mode: { label: '精度模式', hint: 'FP16/BF16/AMP 仅能启用一个；切换将清理其他模式配置。' },
      fp16_enabled: { label: '启用 FP16', hint: 'fp16.enabled：启用半精度训练。' },
      fp16_ls: { label: 'loss_scale', hint: '0 表示动态 loss scale。' },
      fp16_lsw: { label: 'loss_scale_window', hint: '动态 loss scale 的窗口大小。' },
      fp16_isp: { label: 'initial_scale_power', hint: '初始 loss scale 的指数幂。' },
      fp16_hys: { label: 'hysteresis', hint: '动态缩放的滞后系数。' },
      fp16_min: { label: 'min_loss_scale', hint: '最小 loss scale。' },
      bf16_enabled: { label: '启用 BF16', hint: 'bf16.enabled：启用 bfloat16 训练。' },
      amp_enabled: { label: '启用 AMP', hint: 'amp.enabled：启用 PyTorch AMP 自动混合精度。' },
      zero_stage: { label: 'ZeRO 阶段', hint: 'ZeRO 优化分布式显存；Stage 越高越省显存，通信开销也更高。' },
      overlap_comm: { label: 'overlap_comm', hint: '通信与计算重叠以提升利用率。' },
      contig_grad: { label: 'contiguous_gradients', hint: '梯度内存连续以提高带宽利用率。' },
      red_bucket: { label: 'reduce_bucket_size', hint: 'reduce 操作的分桶大小（字节）。' },
      agg_bucket: { label: 'allgather_bucket_size', hint: 'allgather 操作的分桶大小（字节）。' },
      rs_enable: { label: 'reduce_scatter', hint: '使用 reduce-scatter（通常对 Stage 2/3 有益）。', disabledReason: '需 ZeRO Stage ≥ 2' },
      ag_part: { label: 'allgather_partitions', hint: '参数按分区 allgather（Stage 3 常见）。', disabledReason: '需 ZeRO Stage = 3' },
      sub_group: { label: 'sub_group_size', hint: '分组大小（可用于控制通信/内存块大小）。' },
      gather16: { label: '保存时聚合16bit权重', hint: '模型保存时聚合16bit权重（Stage 3 常用）。', disabledReason: '需 ZeRO Stage = 3' },
      note_offload: { label: 'Offload 说明', hint: 'Offload 将优化器/参数放到 CPU 或 NVMe，以进一步节省显存。选择设备后可配置具体选项。' },
      off_opt_mode: { label: '优化器 Offload', hint: '将优化器状态(offload_optimizer)迁移到 CPU 或 NVMe。' },
      off_opt_pin: { label: 'pin_memory', hint: '固定内存以减少分页（CPU Offload）。' },
      off_opt_nvme_path: { label: 'nvme_path', hint: 'NVMe 路径（NVMe Offload）。' },
      off_opt_buf_cnt: { label: 'buffer_count', hint: 'NVMe 缓冲区数量。' },
      off_opt_buf_sz: { label: 'buffer_size', hint: 'NVMe 缓冲区大小（字节）。' },
      off_opt_fast: { label: 'fast_init', hint: '更快地初始化 NVMe 缓冲区。' },
      off_param_mode: { label: '参数 Offload', hint: '将参数(offload_param)迁移到 CPU 或 NVMe。' },
      off_param_pin: { label: 'pin_memory', hint: '固定内存（CPU Offload）。' },
      off_param_nvme_path: { label: 'nvme_path', hint: 'NVMe 路径（NVMe Offload）。' },
      opt_type: { label: '优化器类型', hint: 'DeepSpeed 内置或整合的优化器类型。' },
      opt_lr: { label: '学习率 lr', hint: 'optimizer.params.lr：优化器学习率。' },
      opt_b1: { label: 'betas[0]', hint: '一阶动量系数 beta1（仅用于生成 betas 数组）。' },
      opt_b2: { label: 'betas[1]', hint: '二阶动量系数 beta2（仅用于生成 betas 数组）。' },
      opt_eps: { label: 'eps', hint: '数值稳定性项。' },
      opt_wd: { label: 'weight_decay', hint: '权重衰减（AdamW 常用 0.01）。', disabledReason: '此优化器可能不使用该参数' },
      sch_type: { label: '调度器类型', hint: '选择后将创建 scheduler 字段并写入相应参数。' },
      sch_wmin: { label: 'warmup_min_lr', hint: '预热阶段的最小 LR。' },
      sch_wmax: { label: 'warmup_max_lr', hint: '预热阶段的最大发电 LR。' },
      sch_wsteps: { label: 'warmup_num_steps', hint: '预热步数。' },
      sch_total: { label: 'total_num_steps', hint: '总训练步数（部分调度器需要）。' },
      ckpt_enabled: { label: '启用激活检查点', hint: '开启后可配置分区/CPU检查点等。' },
      ckpt_partition: { label: 'partition_activations', hint: '对激活进行分区存储。' },
      ckpt_cpu: { label: 'cpu_checkpointing', hint: '将检查点转移到 CPU。' },
      ckpt_num: { label: 'number_checkpoints', hint: '检查点数量。' },
      ckpt_sync: { label: 'synchronize_checkpoint_boundary', hint: '同步检查点边界。' },
      ckpt_contig: { label: 'contiguous_memory_optimization', hint: '连续内存优化。' },
      tb_enabled: { label: '启用 TensorBoard', hint: '启用后将生成日志输出配置。' },
      tb_out: { label: 'output_path', hint: 'TensorBoard 日志输出目录。' },
      tb_job: { label: 'job_name', hint: '区分不同实验的任务名。' },
      aio_bs: { label: 'block_size', hint: 'I/O 块大小（字节）。' },
      aio_qd: { label: 'queue_depth', hint: '队列深度。' },
      aio_single: { label: 'single_submit', hint: '单次提交 I/O 请求。' },
      aio_overlap: { label: 'overlap_events', hint: '重叠 I/O 事件以提升吞吐。' },
      auto_enabled: { label: '启用 Autotuning', hint: '不同版本可能提供不同子项，可配合“自定义条目”。' },
      custom_key: { label: '键路径 a.b.c', hint: '使用点分路径，如 zero_optimization.overlap_comm' },
      custom_value: { label: '值(JSON)', hint: '输入合法 JSON，如 true, 123, "str", [1,2], {"k":1}' },
      custom_add: { label: '添加到配置', hint: '将上方键值写入到 JSON 配置中。' },
    },
    options: {
      precision_mode: { none: '不启用', fp16: 'FP16', bf16: 'BF16', amp: 'PyTorch AMP' },
      zero_stage: { 0: 'Stage 0（关闭）', 1: 'Stage 1', 2: 'Stage 2', 3: 'Stage 3' },
      off_opt_mode: { none: '不启用', cpu: 'CPU', nvme: 'NVMe' },
      off_param_mode: { none: '不启用', cpu: 'CPU', nvme: 'NVMe' },
      opt_type: { Adam: 'Adam', AdamW: 'AdamW', LAMB: 'LAMB', OneBitAdam: 'OneBitAdam', CPUAdam: 'CPUAdam' },
      sch_type: { none: '不启用', WarmupLR: 'WarmupLR', WarmupDecayLR: 'WarmupDecayLR', Cosine: 'Cosine' },
    },
    validation: {
      zeroStage: 'ZeRO 阶段必须为 0/1/2/3',
      mbsz: '每GPU微批大小需为正整数',
      gas: '梯度累计步数需为非负整数',
      fp16: 'FP16 模式已选但未启用 fp16.enabled',
      bf16: 'BF16 模式已选但未启用 bf16.enabled',
      amp: 'AMP 模式已选但未启用 amp.enabled',
    }
  },
  en: {
    ui: {
      title: 'DeepSpeed Config Generator',
      searchPlaceholder: 'Search option or description...',
      reset: 'Reset',
      resetTitle: 'Reset to defaults',
      import: 'Import JSON',
      importTitle: 'Import existing deepspeed.json',
      copy: 'Copy JSON',
      copied: 'Copied',
      copyTitle: 'Copy JSON to clipboard',
      download: 'Download JSON',
      downloadTitle: 'Download as deepspeed.json',
      preview: 'JSON Preview',
      footerTip: 'Tip: Hover for help; add missing keys via "Custom".',
      footerRefPrefix: 'Ref: ',
      footerRefText: 'DeepSpeed Website',
      alerts: {
        enterKeyPath: 'Please enter a key path',
        invalidJSON: 'Value is not valid JSON',
        added: 'Added to config',
        copyFailed: 'Copy failed: ',
        importFailed: 'Import failed: ',
      },
      toggleOn: 'On',
      toggleOff: 'Off',
    },
    sections: {
      general: { title: 'General', intro: 'Global batch, logging interval, clipping, and timing.' },
      precision: { title: 'Precision', intro: 'Choose one mixed precision mode: FP16 / BF16 / AMP.' },
      zero: { title: 'ZeRO Optimization', intro: 'Configure ZeRO stage, communication/buckets, and CPU/NVMe offload.' },
      optimizer: { title: 'Optimizer', intro: 'Optimizer type and params (lr, betas, eps, weight decay).' },
      scheduler: { title: 'Scheduler', intro: 'Optional LR schedulers (WarmupLR / WarmupDecayLR / Cosine).' },
      act_ckpt: { title: 'Activation Ckpt', intro: 'Reduce activation memory with recomputation tradeoff.' },
      tensorboard: { title: 'TensorBoard', intro: 'Optional TensorBoard output path and job name.' },
      aio: { title: 'Async I/O (AIO)', intro: 'Tuning options for NVMe offload and async I/O.' },
      autotuning: { title: 'Autotuning (Opt)', intro: 'Try automatic hyper-parameter tuning (version dependent).' },
      custom: { title: 'Custom', intro: 'Add any missing config by dotted key path.' },
    },
    fields: {
      mbsz: { label: 'Micro-batch per GPU', hint: 'train_micro_batch_size_per_gpu: per-GPU micro-batch size.' },
      gas: { label: 'Grad Accumulation Steps', hint: 'gradient_accumulation_steps: simulate larger batch to save memory.' },
      gc: { label: 'Gradient Clipping', hint: 'gradient_clipping: clip by norm, 0 disables.' },
      spp: { label: 'Steps per Print', hint: 'steps_per_print: interval for logging/stats.' },
      wcb: { label: 'Wall-clock Breakdown', hint: 'wall_clock_breakdown: record detailed timing.' },
      precision_mode: { label: 'Precision Mode', hint: 'Only one of FP16/BF16/AMP active; switching clears others.' },
      fp16_enabled: { label: 'Enable FP16', hint: 'fp16.enabled: enable half precision.' },
      fp16_ls: { label: 'loss_scale', hint: '0 means dynamic loss scaling.' },
      fp16_lsw: { label: 'loss_scale_window', hint: 'Window size for dynamic scaling.' },
      fp16_isp: { label: 'initial_scale_power', hint: 'Exponent for initial loss scale.' },
      fp16_hys: { label: 'hysteresis', hint: 'Hysteresis for dynamic scaling.' },
      fp16_min: { label: 'min_loss_scale', hint: 'Minimum loss scale.' },
      bf16_enabled: { label: 'Enable BF16', hint: 'bf16.enabled: enable bfloat16 training.' },
      amp_enabled: { label: 'Enable AMP', hint: 'amp.enabled: enable PyTorch AMP.' },
      zero_stage: { label: 'ZeRO Stage', hint: 'Higher stage saves more memory with more comms.' },
      overlap_comm: { label: 'overlap_comm', hint: 'Overlap communication with compute.' },
      contig_grad: { label: 'contiguous_gradients', hint: 'Use contiguous gradient memory.' },
      red_bucket: { label: 'reduce_bucket_size', hint: 'Bucket size in bytes for reduce.' },
      agg_bucket: { label: 'allgather_bucket_size', hint: 'Bucket size in bytes for allgather.' },
      rs_enable: { label: 'reduce_scatter', hint: 'Enable reduce-scatter (useful for Stage 2/3).', disabledReason: 'Requires ZeRO Stage ≥ 2' },
      ag_part: { label: 'allgather_partitions', hint: 'Allgather by partitions (Stage 3).', disabledReason: 'Requires ZeRO Stage = 3' },
      sub_group: { label: 'sub_group_size', hint: 'Sub-group size to control comm/memory chunking.' },
      gather16: { label: 'Gather 16-bit on save', hint: 'Gather 16-bit weights on save (Stage 3).', disabledReason: 'Requires ZeRO Stage = 3' },
      
      note_offload: { label: 'Offload Note', hint: 'Offload optimizer/params to CPU or NVMe to save VRAM.' },
      off_opt_mode: { label: 'Offload Optimizer', hint: 'Move optimizer states to CPU/NVMe.' },
      off_opt_pin: { label: 'pin_memory', hint: 'Pin memory (CPU offload).' },
      off_opt_nvme_path: { label: 'nvme_path', hint: 'NVMe mount path (NVMe offload).' },
      off_opt_buf_cnt: { label: 'buffer_count', hint: 'Number of NVMe buffers.' },
      off_opt_buf_sz: { label: 'buffer_size', hint: 'NVMe buffer size (bytes).' },
      off_opt_fast: { label: 'fast_init', hint: 'Faster NVMe buffer initialization.' },
      off_param_mode: { label: 'Offload Params', hint: 'Move parameters to CPU/NVMe.' },
      off_param_pin: { label: 'pin_memory', hint: 'Pin memory (CPU offload).' },
      off_param_nvme_path: { label: 'nvme_path', hint: 'NVMe mount path (NVMe offload).' },
      opt_type: { label: 'Optimizer Type', hint: 'Built-in/Integrated optimizers in DeepSpeed.' },
      opt_lr: { label: 'Learning Rate', hint: 'optimizer.params.lr: learning rate.' },
      opt_b1: { label: 'betas[0]', hint: 'Beta1 for momentum (to compose betas array).' },
      opt_b2: { label: 'betas[1]', hint: 'Beta2 for momentum (to compose betas array).' },
      opt_eps: { label: 'eps', hint: 'Numerical stability term.' },
      opt_wd: { label: 'weight_decay', hint: 'Weight decay (AdamW often 0.01).', disabledReason: 'This optimizer may not use this parameter' },
      sch_type: { label: 'Scheduler Type', hint: 'Create scheduler with parameters when selected.' },
      sch_wmin: { label: 'warmup_min_lr', hint: 'Minimum LR during warmup.' },
      sch_wmax: { label: 'warmup_max_lr', hint: 'Maximum LR during warmup.' },
      sch_wsteps: { label: 'warmup_num_steps', hint: 'Warmup steps.' },
      sch_total: { label: 'total_num_steps', hint: 'Total training steps (required by some schedulers).' },
      ckpt_enabled: { label: 'Enable Activation Checkpointing', hint: 'Then configure partition/cpu checkpoint.' },
      ckpt_partition: { label: 'partition_activations', hint: 'Partition activations.' },
      ckpt_cpu: { label: 'cpu_checkpointing', hint: 'Move checkpoints to CPU.' },
      ckpt_num: { label: 'number_checkpoints', hint: 'Number of checkpoints.' },
      ckpt_sync: { label: 'synchronize_checkpoint_boundary', hint: 'Synchronize checkpoint boundary.' },
      ckpt_contig: { label: 'contiguous_memory_optimization', hint: 'Contiguous memory optimization.' },
      tb_enabled: { label: 'Enable TensorBoard', hint: 'Enable logging to TensorBoard.' },
      tb_out: { label: 'output_path', hint: 'TensorBoard log directory.' },
      tb_job: { label: 'job_name', hint: 'Job name to distinguish experiments.' },
      aio_bs: { label: 'block_size', hint: 'I/O block size in bytes.' },
      aio_qd: { label: 'queue_depth', hint: 'Queue depth.' },
      aio_single: { label: 'single_submit', hint: 'Submit I/O requests singly.' },
      aio_overlap: { label: 'overlap_events', hint: 'Overlap I/O events for throughput.' },
      auto_enabled: { label: 'Enable Autotuning', hint: 'Different DS versions may differ; supplement via Custom.' },
      custom_key: { label: 'Key path a.b.c', hint: 'Use dotted path, e.g., zero_optimization.overlap_comm' },
      custom_value: { label: 'Value (JSON)', hint: 'Enter valid JSON: true, 123, "str", [1,2], {"k":1}' },
      custom_add: { label: 'Add to config', hint: 'Write the key/value into JSON config.' },
    },
    options: {
      precision_mode: { none: 'Disabled', fp16: 'FP16', bf16: 'BF16', amp: 'PyTorch AMP' },
      zero_stage: { 0: 'Stage 0 (Off)', 1: 'Stage 1', 2: 'Stage 2', 3: 'Stage 3' },
      off_opt_mode: { none: 'Disabled', cpu: 'CPU', nvme: 'NVMe' },
      off_param_mode: { none: 'Disabled', cpu: 'CPU', nvme: 'NVMe' },
      opt_type: { Adam: 'Adam', AdamW: 'AdamW', LAMB: 'LAMB', OneBitAdam: 'OneBitAdam', CPUAdam: 'CPUAdam' },
      sch_type: { none: 'Disabled', WarmupLR: 'WarmupLR', WarmupDecayLR: 'WarmupDecayLR', Cosine: 'Cosine' },
    },
    validation: {
      zeroStage: 'ZeRO stage must be 0/1/2/3',
      mbsz: 'Micro-batch per GPU must be a positive integer',
      gas: 'Gradient accumulation steps must be a non-negative integer',
      fp16: 'FP16 selected but fp16.enabled is not true',
      bf16: 'BF16 selected but bf16.enabled is not true',
      amp: 'AMP selected but amp.enabled is not true',
    }
  }
};

let lang = (typeof localStorage !== 'undefined' && localStorage.getItem('lang')) || 'zh';
const t = (path, fallback='') => {
  const parts = path.split('.');
  let cur = i18n[lang];
  for (const p of parts) { if (!cur || !(p in cur)) return fallback; cur = cur[p]; }
  return cur ?? fallback;
};
const tf = (fieldId, key) => t(`fields.${fieldId}.${key}`, '');
const ts = (sectionKey, key) => t(`sections.${sectionKey}.${key}`, '');
const topt = (fieldId, value, fallback) => {
  const m = t(`options.${fieldId}.${value}`, undefined);
  return m === undefined ? (fallback ?? String(value)) : m;
};

// ----- Utilities -----
const getByPath = (obj, path) => {
  if (!path) return undefined;
  return path.split('.').reduce((o, k) => (o && k in o ? o[k] : undefined), obj);
};
const setByPath = (obj, path, value) => {
  const keys = path.split('.');
  let cur = obj;
  keys.forEach((k, i) => {
    if (i === keys.length - 1) {
      if (value === undefined || value === null) {
        delete cur[k];
      } else {
        cur[k] = value;
      }
    } else {
      if (!(k in cur) || typeof cur[k] !== 'object' || cur[k] === null) cur[k] = {};
      cur = cur[k];
    }
  });
};
const deleteByPath = (obj, path) => setByPath(obj, path, undefined);
const deepClean = (obj) => {
  if (Array.isArray(obj)) return obj.map(deepClean).filter(v => v !== undefined);
  if (obj && typeof obj === 'object') {
    Object.keys(obj).forEach(k => {
      const v = deepClean(obj[k]);
      if (v === undefined || (typeof v === 'object' && v !== null && !Array.isArray(v) && Object.keys(v).length === 0)) {
        delete obj[k];
      } else {
        obj[k] = v;
      }
    });
    return Object.keys(obj).length ? obj : undefined;
  }
  return obj;
};
const download = (filename, text) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
};

// ----- Visibility & Defaults Helpers -----
const isFieldVisible = (field) => {
  const cond = typeof field.visible === 'function' ? field.visible(ctx) : true;
  return !!cond;
};

const applyVisibleDefaults = () => {
  // Ensure all currently visible and enabled fields with a path have defaults applied into state
  sections.forEach(sec => {
    (sec.fields || []).forEach(field => {
      if (!field.path) return;
      if (!isFieldVisible(field)) return;
      const disabled = typeof field.disabled === 'function' ? field.disabled(ctx) : false;
      if (disabled) return;
      const cur = getByPath(state, field.path);
      if (cur === undefined && Object.prototype.hasOwnProperty.call(field, 'default')) {
        setByPath(state, field.path, field.default);
      }
    });
  });
};

// ----- Defaults & State -----
const defaults = {
  train_micro_batch_size_per_gpu: 1,
  gradient_accumulation_steps: 1,
  gradient_clipping: 1.0,
  steps_per_print: 1000,
  wall_clock_breakdown: false,
  // precision modes are mutually exclusive; we manage via UI "precision_mode"
  // ZeRO config minimal default
  zero_optimization: { stage: 0 },
  optimizer: { type: 'Adam', params: { lr: 3e-4, betas: [0.9, 0.999], eps: 1e-8, weight_decay: 0 } },
  // scheduler default to none (not present) unless user selects one
  // activation checkpointing optional
  // tensorboard optional
  // aio optional
};

let state = JSON.parse(JSON.stringify(defaults));
let precisionMode = 'none'; // none|fp16|bf16|amp

// ----- Schema: sections & fields -----
// Each field: { id, label, path, type, default, hint, options?, visible?(ctx), transform?(v), validate?(v) }
// type: number|text|checkbox|select|json|group-note
const sections = [
  {
    key: 'general', title: '通用设置', intro: '全局训练批次、打印频率、裁剪与统计开关。',
    fields: [
      { id: 'mbsz', label: '每GPU微批大小', path: 'train_micro_batch_size_per_gpu', type: 'number', default: 1, hint: 'train_micro_batch_size_per_gpu：每张 GPU 上的微批大小。' },
      { id: 'gas', label: '梯度累计步数', path: 'gradient_accumulation_steps', type: 'number', default: 1, hint: 'gradient_accumulation_steps：用于模拟更大批次以节省显存。' },
      { id: 'gc', label: '梯度裁剪阈值', path: 'gradient_clipping', type: 'number', default: 1.0, hint: 'gradient_clipping：按范数裁剪梯度，0 表示不裁剪。' },
      { id: 'spp', label: '打印间隔步数', path: 'steps_per_print', type: 'number', default: 1000, hint: 'steps_per_print：日志/统计打印的步数间隔。' },
      { id: 'wcb', label: '耗时细分', path: 'wall_clock_breakdown', type: 'checkbox', default: false, hint: 'wall_clock_breakdown：记录各阶段耗时（调试性能）。' },
    ]
  },
  {
    key: 'precision', title: '数值精度', intro: '选择一种混合精度模式（互斥）：FP16 / BF16 / AMP。',
    fields: [
      { id: 'precision_mode', label: '精度模式', path: null, type: 'select', default: 'none', options: [
        { value: 'none', label: '不启用' },
        { value: 'fp16', label: 'FP16' },
        { value: 'bf16', label: 'BF16' },
        { value: 'amp', label: 'PyTorch AMP' },
      ], hint: 'FP16/BF16/AMP 仅能启用一个；切换将清理其他模式配置。' },

      // FP16
      { id: 'fp16_enabled', label: '启用 FP16', path: 'fp16.enabled', type: 'checkbox', default: true, hint: 'fp16.enabled：启用半精度训练。', visible: () => precisionMode === 'fp16' },
      { id: 'fp16_ls', label: 'loss_scale', path: 'fp16.loss_scale', type: 'number', default: 0, hint: '0 表示动态 loss scale。', visible: () => precisionMode === 'fp16' },
      { id: 'fp16_lsw', label: 'loss_scale_window', path: 'fp16.loss_scale_window', type: 'number', default: 1000, hint: '动态 loss scale 的窗口大小。', visible: () => precisionMode === 'fp16' },
      { id: 'fp16_isp', label: 'initial_scale_power', path: 'fp16.initial_scale_power', type: 'number', default: 12, hint: '初始 loss scale 的指数幂。', visible: () => precisionMode === 'fp16' },
      { id: 'fp16_hys', label: 'hysteresis', path: 'fp16.hysteresis', type: 'number', default: 2, hint: '动态缩放的滞后系数。', visible: () => precisionMode === 'fp16' },
      { id: 'fp16_min', label: 'min_loss_scale', path: 'fp16.min_loss_scale', type: 'number', default: 1, hint: '最小 loss scale。', visible: () => precisionMode === 'fp16' },

      // BF16
      { id: 'bf16_enabled', label: '启用 BF16', path: 'bf16.enabled', type: 'checkbox', default: true, hint: 'bf16.enabled：启用 bfloat16 训练。', visible: () => precisionMode === 'bf16' },

      // AMP
      { id: 'amp_enabled', label: '启用 AMP', path: 'amp.enabled', type: 'checkbox', default: true, hint: 'amp.enabled：启用 PyTorch AMP 自动混合精度。', visible: () => precisionMode === 'amp' },
    ]
  },
  {
    key: 'zero', title: 'ZeRO 优化', intro: '配置 ZeRO 阶段与通信/分桶/Offload（CPU/NVMe）。',
    fields: [
      { id: 'zero_stage', label: 'ZeRO 阶段', path: 'zero_optimization.stage', type: 'select', default: 0, options: [
        { value: 0, label: 'Stage 0（关闭）' },
        { value: 1, label: 'Stage 1' },
        { value: 2, label: 'Stage 2' },
        { value: 3, label: 'Stage 3' },
      ], hint: 'ZeRO 优化分布式显存；Stage 越高越省显存，通信开销也更高。' },

      { id: 'overlap_comm', label: 'overlap_comm', path: 'zero_optimization.overlap_comm', type: 'checkbox', default: true, hint: '通信与计算重叠以提升利用率。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0 },
      { id: 'contig_grad', label: 'contiguous_gradients', path: 'zero_optimization.contiguous_gradients', type: 'checkbox', default: true, hint: '梯度内存连续以提高带宽利用率。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0 },
      { id: 'red_bucket', label: 'reduce_bucket_size', path: 'zero_optimization.reduce_bucket_size', type: 'number', default: 5e8, hint: 'reduce 操作的分桶大小（字节）。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0 },
      { id: 'agg_bucket', label: 'allgather_bucket_size', path: 'zero_optimization.allgather_bucket_size', type: 'number', default: 5e8, hint: 'allgather 操作的分桶大小（字节）。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0 },
      { id: 'rs_enable', label: 'reduce_scatter', path: 'zero_optimization.reduce_scatter', type: 'checkbox', default: true, hint: '使用 reduce-scatter（通常对 Stage 2/3 有益）。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0, disabled: () => (getByPath(state,'zero_optimization.stage')||0) < 2, disabledReason: () => '需 ZeRO Stage ≥ 2' },
      { id: 'ag_part', label: 'allgather_partitions', path: 'zero_optimization.allgather_partitions', type: 'checkbox', default: true, hint: '参数按分区 allgather（Stage 3 常见）。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0, disabled: () => (getByPath(state,'zero_optimization.stage')||0) !== 3, disabledReason: () => '需 ZeRO Stage = 3' },
      { id: 'sub_group', label: 'sub_group_size', path: 'zero_optimization.sub_group_size', type: 'number', default: 1e9, hint: '分组大小（可用于控制通信/内存块大小）。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0 },
      { id: 'gather16', label: '保存时聚合16bit权重', path: 'zero_optimization.stage3_gather_16bit_weights_on_model_save', type: 'checkbox', default: true, hint: '模型保存时聚合16bit权重（Stage 3 常用）。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0, disabled: () => (getByPath(state,'zero_optimization.stage')||0) !== 3, disabledReason: () => '需 ZeRO Stage = 3' },

      { id: 'note_offload', label: 'Offload 说明', path: null, type: 'group-note', hint: 'Offload 将优化器/参数放到 CPU 或 NVMe，以进一步节省显存。选择设备后可配置具体选项。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0 },

      // Offload Optimizer
      { id: 'off_opt_mode', label: '优化器 Offload', path: null, type: 'select', default: 'none', options: [
        { value: 'none', label: '不启用' },
        { value: 'cpu', label: 'CPU' },
        { value: 'nvme', label: 'NVMe' },
      ], hint: '将优化器状态(offload_optimizer)迁移到 CPU 或 NVMe。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0 },
      { id: 'off_opt_pin', label: 'pin_memory', path: 'zero_optimization.offload_optimizer.pin_memory', type: 'checkbox', default: true, hint: '固定内存以减少分页（CPU Offload）。', visible: (ctx) => (getByPath(state,'zero_optimization.stage')||0) > 0 && ctx.off_opt_mode === 'cpu' },
      { id: 'off_opt_nvme_path', label: 'nvme_path', path: 'zero_optimization.offload_optimizer.nvme_path', type: 'text', default: '/nvme', hint: 'NVMe 路径（NVMe Offload）。', visible: (ctx) => (getByPath(state,'zero_optimization.stage')||0) > 0 && ctx.off_opt_mode === 'nvme' },
      { id: 'off_opt_buf_cnt', label: 'buffer_count', path: 'zero_optimization.offload_optimizer.buffer_count', type: 'number', default: 5, hint: 'NVMe 缓冲区数量。', visible: (ctx) => (getByPath(state,'zero_optimization.stage')||0) > 0 && ctx.off_opt_mode === 'nvme' },
      { id: 'off_opt_buf_sz', label: 'buffer_size', path: 'zero_optimization.offload_optimizer.buffer_size', type: 'number', default: 1e8, hint: 'NVMe 缓冲区大小（字节）。', visible: (ctx) => (getByPath(state,'zero_optimization.stage')||0) > 0 && ctx.off_opt_mode === 'nvme' },
      { id: 'off_opt_fast', label: 'fast_init', path: 'zero_optimization.offload_optimizer.fast_init', type: 'checkbox', default: true, hint: '更快地初始化 NVMe 缓冲区。', visible: (ctx) => (getByPath(state,'zero_optimization.stage')||0) > 0 && ctx.off_opt_mode === 'nvme' },

      // Offload Param
      { id: 'off_param_mode', label: '参数 Offload', path: null, type: 'select', default: 'none', options: [
        { value: 'none', label: '不启用' },
        { value: 'cpu', label: 'CPU' },
        { value: 'nvme', label: 'NVMe' },
      ], hint: '将参数(offload_param)迁移到 CPU 或 NVMe。', visible: () => (getByPath(state,'zero_optimization.stage')||0) > 0 },
      { id: 'off_param_pin', label: 'pin_memory', path: 'zero_optimization.offload_param.pin_memory', type: 'checkbox', default: true, hint: '固定内存（CPU Offload）。', visible: (ctx) => (getByPath(state,'zero_optimization.stage')||0) > 0 && ctx.off_param_mode === 'cpu' },
      { id: 'off_param_nvme_path', label: 'nvme_path', path: 'zero_optimization.offload_param.nvme_path', type: 'text', default: '/nvme', hint: 'NVMe 路径（NVMe Offload）。', visible: (ctx) => (getByPath(state,'zero_optimization.stage')||0) > 0 && ctx.off_param_mode === 'nvme' },

      // AIO (moved under ZeRO UI for NVMe Offload context; still writes to top-level `aio` in JSON)
      { id: 'aio_bs', label: 'block_size', path: 'aio.block_size', type: 'number', default: 1048576, hint: 'I/O 块大小（字节）。', visible: () => ((getByPath(state,'zero_optimization.stage')||0) > 0) && (ctx.off_opt_mode === 'nvme' || ctx.off_param_mode === 'nvme') },
      { id: 'aio_qd', label: 'queue_depth', path: 'aio.queue_depth', type: 'number', default: 16, hint: '队列深度。', visible: () => ((getByPath(state,'zero_optimization.stage')||0) > 0) && (ctx.off_opt_mode === 'nvme' || ctx.off_param_mode === 'nvme') },
      { id: 'aio_single', label: 'single_submit', path: 'aio.single_submit', type: 'checkbox', default: false, hint: '单次提交 I/O 请求。', visible: () => ((getByPath(state,'zero_optimization.stage')||0) > 0) && (ctx.off_opt_mode === 'nvme' || ctx.off_param_mode === 'nvme') },
      { id: 'aio_overlap', label: 'overlap_events', path: 'aio.overlap_events', type: 'checkbox', default: true, hint: '重叠 I/O 事件以提升吞吐。', visible: () => ((getByPath(state,'zero_optimization.stage')||0) > 0) && (ctx.off_opt_mode === 'nvme' || ctx.off_param_mode === 'nvme') },
    ]
  },
  {
    key: 'opt_sched', title: '优化器与调度器', intro: '优化器与学习率调度器的集中配置。',
    fields: [
      // Optimizer
      { id: 'opt_type', label: '优化器类型', path: 'optimizer.type', type: 'select', default: 'Adam', options: [
        { value: 'Adam', label: 'Adam' },
        { value: 'AdamW', label: 'AdamW' },
        { value: 'LAMB', label: 'LAMB' },
        { value: 'OneBitAdam', label: 'OneBitAdam' },
        { value: 'CPUAdam', label: 'CPUAdam' },
      ], hint: 'DeepSpeed 内置或整合的优化器类型。' },
      { id: 'opt_lr', label: '学习率 lr', path: 'optimizer.params.lr', type: 'number', default: 3e-4, hint: 'optimizer.params.lr：优化器学习率。' },
      { id: 'opt_b1', label: 'betas[0]', path: null, type: 'number', default: 0.9, hint: '一阶动量系数 beta1（仅用于生成 betas 数组）。' },
      { id: 'opt_b2', label: 'betas[1]', path: null, type: 'number', default: 0.999, hint: '二阶动量系数 beta2（仅用于生成 betas 数组）。' },
      { id: 'opt_eps', label: 'eps', path: 'optimizer.params.eps', type: 'number', default: 1e-8, hint: '数值稳定性项。' },
      { id: 'opt_wd', label: 'weight_decay', path: 'optimizer.params.weight_decay', type: 'number', default: 0, hint: '权重衰减（AdamW 常用 0.01）。', disabled: () => (getByPath(state,'optimizer.type')||'Adam') === 'OneBitAdam', disabledReason: () => '此优化器可能不使用该参数' },

      // Scheduler
      { id: 'sch_type', label: '调度器类型', path: null, type: 'select', default: 'none', options: [
        { value: 'none', label: '不启用' },
        { value: 'WarmupLR', label: 'WarmupLR' },
        { value: 'WarmupDecayLR', label: 'WarmupDecayLR' },
        { value: 'Cosine', label: 'Cosine' },
      ], hint: '选择后将创建 scheduler 字段并写入相应参数。' },
      { id: 'sch_wmin', label: 'warmup_min_lr', path: 'scheduler.params.warmup_min_lr', type: 'number', default: 0, hint: '预热阶段的最小 LR。', visible: (ctx) => ctx.sch_type === 'WarmupLR' || ctx.sch_type === 'WarmupDecayLR' },
      { id: 'sch_wmax', label: 'warmup_max_lr', path: 'scheduler.params.warmup_max_lr', type: 'number', default: 3e-4, hint: '预热阶段的最大发电 LR。', visible: (ctx) => ctx.sch_type === 'WarmupLR' || ctx.sch_type === 'WarmupDecayLR' },
      { id: 'sch_wsteps', label: 'warmup_num_steps', path: 'scheduler.params.warmup_num_steps', type: 'number', default: 1000, hint: '预热步数。', visible: (ctx) => ctx.sch_type === 'WarmupLR' || ctx.sch_type === 'WarmupDecayLR' || ctx.sch_type === 'Cosine' },
      { id: 'sch_total', label: 'total_num_steps', path: 'scheduler.params.total_num_steps', type: 'number', default: 10000, hint: '总训练步数（WarmupDecayLR/Cosine 需要）。', visible: (ctx) => ctx.sch_type === 'WarmupDecayLR' || ctx.sch_type === 'Cosine' },
    ]
  },
  {
    key: 'act_ckpt', title: '激活检查点', intro: '减少前向激活显存占用；可能带来额外计算开销。',
    fields: [
      { id: 'ckpt_enabled', label: '启用激活检查点', path: 'activation_checkpointing.enabled', type: 'checkbox', default: false, hint: '开启后可配置分区/CPU检查点等。' },
      { id: 'ckpt_partition', label: 'partition_activations', path: 'activation_checkpointing.partition_activations', type: 'checkbox', default: true, hint: '对激活进行分区存储。', visible: (ctx) => getByPath(state, 'activation_checkpointing.enabled') === true },
      { id: 'ckpt_cpu', label: 'cpu_checkpointing', path: 'activation_checkpointing.cpu_checkpointing', type: 'checkbox', default: false, hint: '将检查点转移到 CPU。', visible: (ctx) => getByPath(state, 'activation_checkpointing.enabled') === true },
      { id: 'ckpt_num', label: 'number_checkpoints', path: 'activation_checkpointing.number_checkpoints', type: 'number', default: 1, hint: '检查点数量。', visible: (ctx) => getByPath(state, 'activation_checkpointing.enabled') === true },
      { id: 'ckpt_sync', label: 'synchronize_checkpoint_boundary', path: 'activation_checkpointing.synchronize_checkpoint_boundary', type: 'checkbox', default: true, hint: '同步检查点边界。', visible: (ctx) => getByPath(state, 'activation_checkpointing.enabled') === true },
      { id: 'ckpt_contig', label: 'contiguous_memory_optimization', path: 'activation_checkpointing.contiguous_memory_optimization', type: 'checkbox', default: true, hint: '连续内存优化。', visible: (ctx) => getByPath(state, 'activation_checkpointing.enabled') === true },
    ]
  },
  {
    key: 'tensorboard', title: 'TensorBoard 日志', intro: '可选：启用 TensorBoard 输出路径与任务名。',
    fields: [
      { id: 'tb_enabled', label: '启用 TensorBoard', path: 'tensorboard.enabled', type: 'checkbox', default: false, hint: '启用后将生成日志输出配置。' },
      { id: 'tb_out', label: 'output_path', path: 'tensorboard.output_path', type: 'text', default: './runs', hint: 'TensorBoard 日志输出目录。', visible: () => getByPath(state, 'tensorboard.enabled') === true },
      { id: 'tb_job', label: 'job_name', path: 'tensorboard.job_name', type: 'text', default: 'ds-job', hint: '区分不同实验的任务名。', visible: () => getByPath(state, 'tensorboard.enabled') === true },
    ]
  },
  {
    key: 'autotuning', title: '自动调优(可选)', intro: '开启自动调参试验（具体选项依 DeepSpeed 版本）。',
    fields: [
      { id: 'auto_enabled', label: '启用 Autotuning', path: 'autotuning.enabled', type: 'checkbox', default: false, hint: '不同版本可能提供不同子项，可配合“自定义条目”。' },
    ]
  },
  {
    key: 'custom', title: '自定义条目', intro: '未在上方覆盖的配置，可在此按路径添加。',
    fields: [
      { id: 'custom_key', label: '键路径 a.b.c', path: null, type: 'text', default: '', hint: '使用点分路径，如 zero_optimization.overlap_comm' },
      { id: 'custom_value', label: '值(JSON)', path: null, type: 'json', default: '', hint: '输入合法 JSON，如 true, 123, "str", [1,2], {"k":1}' },
      { id: 'custom_add', label: '添加到配置', path: null, type: 'button', hint: '将上方键值写入到 JSON 配置中。' },
    ]
  },
];

// ----- Rendering -----
const formPanel = document.getElementById('formPanel');
const preview = document.getElementById('jsonPreview');
const validationMsg = document.getElementById('validationMsg');
const searchBox = document.getElementById('search');

const ctx = {
  off_opt_mode: 'none',
  off_param_mode: 'none',
  sch_type: 'none',
};

const render = () => {
  formPanel.innerHTML = '';
  sections.forEach(sec => {
    const secEl = document.createElement('div');
    secEl.className = 'section';

    // Header
    const header = document.createElement('div');
    header.className = 'section-header';
    const title = document.createElement('div');
    title.className = 'section-title';
    title.textContent = ts(sec.key, 'title') || sec.title;
    const intro = document.createElement('div');
    intro.className = 'section-intro';
    intro.style.color = '#6b7280';
    intro.style.fontSize = '12px';
    intro.textContent = ts(sec.key, 'intro') || sec.intro || '';
    header.appendChild(title);
    header.appendChild(intro);

    // Body
    const body = document.createElement('div');
    body.className = 'section-body';

    // Collapse toggle (ignore clicks on controls)
    let collapsed = false;
    header.addEventListener('click', (e) => {
      const tag = e.target.tagName;
      if (tag === 'SELECT' || tag === 'INPUT' || tag === 'BUTTON' || tag === 'TEXTAREA' || e.target.closest('.field')) return;
      collapsed = !collapsed;
      body.style.display = collapsed ? 'none' : 'grid';
    });

    // Fields
    (sec.fields || []).forEach(field => {
      // Search filter by label or hint
      const query = (searchBox.value || '').trim().toLowerCase();
      const resolvedLabel = (tf(field.id, 'label') || field.label || '').toLowerCase();
      const resolvedHint = (tf(field.id, 'hint') || field.hint || '').toLowerCase();
      const textToMatch = `${resolvedLabel} ${resolvedHint}`;
      const match = !query || textToMatch.includes(query);

      // Visibility conditions
      const cond = typeof field.visible === 'function' ? field.visible(ctx) : true;

      const wrapper = document.createElement('div');
      wrapper.className = 'field' + ((cond && match) ? '' : ' hidden');
      wrapper.dataset.fieldId = field.id;

      // Label
      const label = document.createElement('label');
      label.innerHTML = `${tf(field.id, 'label') || field.label || ''} <span class="badge">${field.path || ''}</span>`;
      wrapper.appendChild(label);

      // Control
      let input;
      if (field.type === 'group-note') {
        const p = document.createElement('div');
        p.className = 'hint';
        p.textContent = field.hint || '';
        wrapper.appendChild(p);
      } else if (field.type === 'checkbox') {
        input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = getInitialValue(field);
        if (typeof field.disabled === 'function' && field.disabled(ctx)) {
          input.disabled = true;
        }
        input.addEventListener('change', () => handleInputChange(field, input.checked));
        wrapper.appendChild(makeToggle(input));
      } else if (field.type === 'number') {
        input = document.createElement('input');
        input.type = 'number';
        input.step = 'any';
        input.value = getInitialValue(field);
        if (typeof field.disabled === 'function' && field.disabled(ctx)) {
          input.disabled = true;
        }
        input.addEventListener('input', () => handleInputChange(field, parseNumber(input.value)));
        wrapper.appendChild(input);
      } else if (field.type === 'text') {
        input = document.createElement('input');
        input.type = 'text';
        input.value = getInitialValue(field);
        if (typeof field.disabled === 'function' && field.disabled(ctx)) {
          input.disabled = true;
        }
        input.addEventListener('input', () => handleInputChange(field, input.value));
        wrapper.appendChild(input);
      } else if (field.type === 'select') {
        input = document.createElement('select');
        (field.options || []).forEach(opt => {
          const o = document.createElement('option');
          o.value = opt.value;
          o.textContent = topt(field.id, opt.value, opt.label);
          input.appendChild(o);
        });
        input.value = getInitialValue(field);
        if (typeof field.disabled === 'function' && field.disabled(ctx)) {
          input.disabled = true;
        }
        input.addEventListener('change', () => handleSelectChange(field, input.value));
        wrapper.appendChild(input);
      } else if (field.type === 'json') {
        input = document.createElement('textarea');
        input.value = '';
        input.placeholder = lang === 'zh' ? '例如: true 或 123 或 "text" 或 {"k":1} 或 [1,2]' : 'e.g., true or 123 or "text" or {"k":1} or [1,2]';
        wrapper.appendChild(input);
        // Button in separate control
      } else if (field.type === 'button') {
        const btn = document.createElement('button');
        btn.textContent = tf(field.id, 'label') || field.label || (lang==='zh'?'确认':'Confirm');
        btn.addEventListener('click', () => {
          const key = document.querySelector('[data-field-id="custom_key"] input, [data-field-id="custom_key"] textarea');
          const val = document.querySelector('[data-field-id="custom_value"] textarea, [data-field-id="custom_value"] input');
          const path = key ? (key.value || '').trim() : '';
          const raw = val ? val.value : '';
          if (!path) return alert(t('ui.alerts.enterKeyPath'));
          try {
            const parsed = JSON.parse(raw);
            setByPath(state, path, parsed);
            updatePreview();
            alert(t('ui.alerts.added'));
          } catch (e) {
            alert(t('ui.alerts.invalidJSON') + ':\n' + e.message);
          }
        });
        wrapper.appendChild(btn);
      }

      // Disabled reason badge
      if (typeof field.disabled === 'function' && field.disabled(ctx)) {
        const badge = document.createElement('span');
        badge.className = 'badge warn';
        const reasonI18n = tf(field.id, 'disabledReason');
        const reason = reasonI18n || (typeof field.disabledReason === 'function' ? field.disabledReason(ctx) : '');
        badge.textContent = reason || '';
        label.appendChild(badge);
      }

      // Hint
      if ((tf(field.id, 'hint') || field.hint) && field.type !== 'group-note') {
        const hint = document.createElement('div');
        hint.className = 'hint';
        hint.textContent = tf(field.id, 'hint') || field.hint || '';
        wrapper.appendChild(hint);
      }

      body.appendChild(wrapper);
    });

    secEl.appendChild(header);
    secEl.appendChild(body);
    formPanel.appendChild(secEl);
  });
};

const makeToggle = (checkbox) => {
  const div = document.createElement('div');
  div.className = 'toggle';
  div.appendChild(checkbox);
  const txt = document.createElement('span');
  txt.textContent = checkbox.checked ? t('ui.toggleOn') : t('ui.toggleOff');
  checkbox.addEventListener('change', () => txt.textContent = checkbox.checked ? t('ui.toggleOn') : t('ui.toggleOff'));
  div.appendChild(txt);
  return div;
};

const getInitialValue = (field) => {
  if (field.id === 'precision_mode') return precisionMode;
  if (field.id === 'off_opt_mode') return ctx.off_opt_mode;
  if (field.id === 'off_param_mode') return ctx.off_param_mode;
  if (field.id === 'sch_type') return ctx.sch_type;
  const v = field.path ? getByPath(state, field.path) : undefined;
  return v !== undefined ? v : field.default;
};

const parseNumber = (v) => {
  if (v === '' || v === null || v === undefined) return undefined;
  const n = Number(v);
  return Number.isFinite(n) ? n : undefined;
};

const handleSelectChange = (field, value) => {
  if (field.id === 'precision_mode') {
    // Clear other precision trees
    deleteByPath(state, 'fp16');
    deleteByPath(state, 'bf16');
    deleteByPath(state, 'amp');
    precisionMode = value;
    if (value === 'fp16') setByPath(state, 'fp16.enabled', true);
    if (value === 'bf16') setByPath(state, 'bf16.enabled', true);
    if (value === 'amp') setByPath(state, 'amp.enabled', true);
    // Populate defaults for newly visible precision fields
    applyVisibleDefaults();
  } else if (field.id === 'off_opt_mode') {
    ctx.off_opt_mode = value;
    if (value === 'none') deleteByPath(state, 'zero_optimization.offload_optimizer');
    else setByPath(state, 'zero_optimization.offload_optimizer.device', value);
    // If no NVMe offload at all, remove AIO subtree
    const useNvme = (ctx.off_opt_mode === 'nvme') || (ctx.off_param_mode === 'nvme');
    if (!useNvme) deleteByPath(state, 'aio');
    applyVisibleDefaults();
  } else if (field.id === 'off_param_mode') {
    ctx.off_param_mode = value;
    if (value === 'none') deleteByPath(state, 'zero_optimization.offload_param');
    else setByPath(state, 'zero_optimization.offload_param.device', value);
    // If no NVMe offload at all, remove AIO subtree
    const useNvme2 = (ctx.off_opt_mode === 'nvme') || (ctx.off_param_mode === 'nvme');
    if (!useNvme2) deleteByPath(state, 'aio');
    applyVisibleDefaults();
  } else if (field.id === 'sch_type') {
    ctx.sch_type = value;
    if (value === 'none') deleteByPath(state, 'scheduler');
    else setByPath(state, 'scheduler.type', value);
    applyVisibleDefaults();
  } else if (field.id === 'zero_stage') {
    const num = Number(value);
    setByPath(state, 'zero_optimization.stage', num);
    if (num === 0) {
      // Clear sub-options when Stage 0
      ['overlap_comm','contiguous_gradients','reduce_bucket_size','allgather_bucket_size','reduce_scatter','allgather_partitions','sub_group_size','stage3_gather_16bit_weights_on_model_save','offload_optimizer','offload_param']
        .forEach(k => deleteByPath(state, 'zero_optimization.' + k));
      ctx.off_opt_mode = 'none';
      ctx.off_param_mode = 'none';
      // ZeRO disabled -> AIO not applicable
      deleteByPath(state, 'aio');
    } else {
      applyVisibleDefaults();
    }
  } else if (field.id === 'opt_type') {
    // Optimizer type change: set type and ensure visible defaults present
    if (field.path) setByPath(state, field.path, value);
    applyVisibleDefaults();
  } else {
    if (field.path) setByPath(state, field.path, value);
  }
  render();
  updatePreview();
};

const handleInputChange = (field, value) => {
  // UI-only fields handled elsewhere
  if (!field.path) return;
  if (field.type === 'number' && value === undefined) return;

  // Special gating: activation checkpointing
  if (field.id === 'ckpt_enabled') {
    if (value === false) {
      deleteByPath(state, 'activation_checkpointing');
    } else {
      setByPath(state, field.path, true);
      applyVisibleDefaults();
    }
    render();
    updatePreview();
    return;
  }

  // Special gating: tensorboard
  if (field.id === 'tb_enabled') {
    if (value === false) {
      deleteByPath(state, 'tensorboard');
    } else {
      setByPath(state, field.path, true);
      applyVisibleDefaults();
    }
    render();
    updatePreview();
    return;
  }

  // Default behavior
  setByPath(state, field.path, value);
  applyVisibleDefaults();
  render();
  updatePreview();
};

const validateState = () => {
  // basic validation
  const msgs = [];
  const stage = getByPath(state, 'zero_optimization.stage');
  if (![0,1,2,3].includes(stage)) msgs.push(t('validation.zeroStage'));
  const mbsz = state.train_micro_batch_size_per_gpu;
  if (!(Number.isInteger(mbsz) && mbsz > 0)) msgs.push(t('validation.mbsz'));
  const gas = state.gradient_accumulation_steps;
  if (!(Number.isInteger(gas) && gas >= 0)) msgs.push(t('validation.gas'));

  if (precisionMode === 'fp16' && getByPath(state, 'fp16.enabled') !== true) msgs.push(t('validation.fp16'));
  if (precisionMode === 'bf16' && getByPath(state, 'bf16.enabled') !== true) msgs.push(t('validation.bf16'));
  if (precisionMode === 'amp' && getByPath(state, 'amp.enabled') !== true) msgs.push(t('validation.amp'));

  return msgs;
};

const buildOutput = () => {
  // construct derived fields (e.g., betas array)
  const out = JSON.parse(JSON.stringify(state));
  const b1 = parseNumber(document.querySelector('[data-field-id="opt_b1"] input')?.value ?? '0.9');
  const b2 = parseNumber(document.querySelector('[data-field-id="opt_b2"] input')?.value ?? '0.999');
  if (!out.optimizer) out.optimizer = {};
  if (!out.optimizer.params) out.optimizer.params = {};
  out.optimizer.params.betas = [b1 ?? 0.9, b2 ?? 0.999];

  // clean empty branches
  return deepClean(out) || {};
};

const updatePreview = () => {
  const msgs = validateState();
  validationMsg.textContent = msgs[0] || '';
  const out = buildOutput();
  preview.textContent = JSON.stringify(out, null, 2);
};

// ----- Actions -----
const resetBtn = document.getElementById('resetBtn');
resetBtn.addEventListener('click', () => {
  state = JSON.parse(JSON.stringify(defaults));
  precisionMode = 'none';
  ctx.off_opt_mode = 'none';
  ctx.off_param_mode = 'none';
  ctx.sch_type = 'none';
  render();
  updatePreview();
});

const copyBtn = document.getElementById('copyBtn');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(preview.textContent);
    copyBtn.textContent = t('ui.copied');
    setTimeout(() => (copyBtn.textContent = t('ui.copy')), 1200);
  } catch (e) {
    alert(t('ui.alerts.copyFailed') + e.message);
  }
});

const downloadBtn = document.getElementById('downloadBtn');
downloadBtn.addEventListener('click', () => {
  download('deepspeed.json', preview.textContent);
});

const importFile = document.getElementById('importFile');
importFile.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const obj = JSON.parse(reader.result);
      // Try to infer precision mode
      precisionMode = obj.fp16?.enabled ? 'fp16' : obj.bf16?.enabled ? 'bf16' : obj.amp?.enabled ? 'amp' : 'none';
      // infer offload modes
      ctx.off_opt_mode = obj.zero_optimization?.offload_optimizer?.device || 'none';
      ctx.off_param_mode = obj.zero_optimization?.offload_param?.device || 'none';
      ctx.sch_type = obj.scheduler?.type || 'none';
      state = obj;
      // If imported config doesn't use NVMe offload, drop AIO subtree
      const importedUseNvme = (ctx.off_opt_mode === 'nvme') || (ctx.off_param_mode === 'nvme');
      if (!importedUseNvme) deleteByPath(state, 'aio');
      render();
      updatePreview();
    } catch (err) {
      alert(t('ui.alerts.importFailed') + err.message);
    }
  };
  reader.readAsText(file);
});

searchBox.addEventListener('input', () => render());

// ----- Language UI -----
const syncUIText = () => {
  const appTitle = document.getElementById('appTitle');
  const search = document.getElementById('search');
  const reset = document.getElementById('resetBtn');
  const importLabel = document.getElementById('importLabel');
  const copy = document.getElementById('copyBtn');
  const downloadBtn = document.getElementById('downloadBtn');
  const previewTitle = document.getElementById('previewTitle');
  const footerTip = document.getElementById('footerTip');
  const footerRef = document.getElementById('footerRef');

  if (appTitle) appTitle.textContent = t('ui.title');
  if (search) search.placeholder = t('ui.searchPlaceholder');
  if (reset) { reset.textContent = t('ui.reset'); reset.title = t('ui.resetTitle'); }
  if (importLabel) { 
    // Replace the label's text node before the input
    const firstChild = importLabel.childNodes[0];
    if (firstChild && typeof Node !== 'undefined' && firstChild.nodeType === Node.TEXT_NODE) {
      firstChild.textContent = t('ui.import');
    } else {
      importLabel.insertBefore(document.createTextNode(t('ui.import')), importLabel.firstChild);
    }
    importLabel.title = t('ui.importTitle');
  }
  if (copy) { copy.textContent = t('ui.copy'); copy.title = t('ui.copyTitle'); }
  if (downloadBtn) { downloadBtn.textContent = t('ui.download'); downloadBtn.title = t('ui.downloadTitle'); }
  if (previewTitle) previewTitle.textContent = t('ui.preview');
  if (footerTip) footerTip.textContent = t('ui.footerTip');
  if (footerRef) {
    footerRef.innerHTML = `${t('ui.footerRefPrefix')}<a href="https://www.deepspeed.ai/" target="_blank" rel="noreferrer">${t('ui.footerRefText')}</a>`;
  }
};

const langSelect = document.getElementById('langSelect');
if (langSelect) {
  langSelect.value = lang;
  langSelect.addEventListener('change', () => {
    lang = langSelect.value;
    if (typeof localStorage !== 'undefined') localStorage.setItem('lang', lang);
    syncUIText();
    render();
    updatePreview();
  });
}

// ----- Init -----
syncUIText();
render();
updatePreview();
