const fallbackData = {
  project: {
    title: "DLBCL 推荐规则系统",
    source: "rules/frozen/ 下冻结 YAML 文件"
  },
  principles: [
    { id: "P1", title: "HE 是推荐入口，不是诊断终点", summary: "HE 形态可以触发推荐，但不能替代 IHC、分子、FISH 或 EBER 证据。", details: "这条原则防止系统把形态学提示误当作最终诊断。" },
    { id: "P2", title: "先保诊断安全底线", summary: "谱系确认、COO 近似分层和高危评估不能被自适应推荐逻辑省略。", details: "冻结底线用于避免必要诊断信息被优化流程挤掉。" },
    { id: "P3", title: "只有稳定可见的 HE 特征可直接触发", summary: "只有病理医生在 HE 上相对稳定可见的特征，才能进入直接触发。", details: "不够确定的特征只能提供场景加权，不能单独形成结论。" },
    { id: "P4", title: "规则按区域—任务—标志物—执行动作分层", summary: "本系统是闭环规则库，不是平面表格。", details: "冻结流程为 HE/区域识别、任务判断、marker 优先级、通道执行、结果反馈修正。" },
    { id: "P5", title: "真实染色用于证据闭环", summary: "IHC 及相关染色用于验证和修正规则，而不是被 HE 替代。", details: "查看器会区分推荐 marker 与已验证证据。" },
    { id: "P6", title: "同时服务诊断安全和 TME 效率", summary: "系统必须保留诊断、分型和高危信息，同时高效收集 TME 信息。", details: "这是推荐式微量免疫染色流程的双目标。" }
  ],
  regions: [
    { code: "R0", name: "低质量剔除区", name_zh: "低质量剔除区", role: "直接排除", definition: "折叠、裂隙、空白、脱片、压碎、严重染色不均等不可用组织。", badges: ["frozen", "review"] },
    { code: "R1", name: "正常/反应性保留区", name_zh: "正常/反应性保留区", role: "对照区", definition: "原有结构尚存，可作为内部对照。", badges: ["frozen"] },
    { code: "R2", name: "肿瘤富集区", name_zh: "肿瘤富集区", role: "主诊断区", definition: "大异型 B 细胞密集，结构破坏明显。", badges: ["frozen"] },
    { code: "R3", name: "肿瘤-反应性过渡区", name_zh: "肿瘤-反应性过渡区", role: "诊断/TME 接口区", definition: "肿瘤主区向反应性区连续过渡。", badges: ["frozen"] },
    { code: "R4", name: "炎症/免疫细胞富集区", name_zh: "炎症/免疫细胞富集区", role: "TME 主区", definition: "小淋巴细胞或组织细胞明显增多。", badges: ["frozen"] },
    { code: "R5", name: "血管丰富区", name_zh: "血管丰富区", role: "TME/高危辅助区", definition: "血管或围血管结构明显。", badges: ["frozen"] },
    { code: "R6", name: "坏死/出血区", name_zh: "坏死/出血区", role: "高危提示区", definition: "坏死、核碎裂、出血或红细胞外渗。", badges: ["frozen", "review"] },
    { code: "R7", name: "纤维化/间质反应区", name_zh: "纤维化/间质反应区", role: "场景辅助区", definition: "胶原、分隔或间质增厚。", badges: ["frozen"] }
  ],
  tasks: [
    { id: "T1", name: "谱系确认", task_name_zh: "谱系确认", role: "诊断安全底线", tierLabel: "G0 固定底座 marker", markers: ["CD20", "PAX5", "CD79a", "CD3"], rationale: "DLBCL 诊断仍需免疫表型确认，HE 不能省略 B 系谱系确认。", badges: ["frozen"] },
    { id: "T2", name: "COO/分型近似分层", task_name_zh: "COO/分型近似分层", role: "常规分型", tierLabel: "COO 近似 marker", markers: ["CD10", "BCL6", "MUM1"], rationale: "Hans-like IHC 近似有用，但不是 GEP 金标准替代。", badges: ["frozen", "review"] },
    { id: "T3", name: "高危侵袭性评估", task_name_zh: "高危侵袭性评估", role: "常规高危筛查", tierLabel: "高危 marker", markers: ["Ki-67", "MYC", "BCL2"], rationale: "形态学可以触发警惕，但高危判断仍需要实测 marker，必要时升级 FISH。", badges: ["frozen", "review"] },
    { id: "T4", name: "TME 评估", task_name_zh: "TME 评估", role: "肿瘤微环境", tierLabel: "G2 实用型 + G3 扩展型 TME", markers: ["CD3", "CD8", "CD68", "PD-L1", "CD34", "Collagen", "CD4", "FOXP3", "CD163", "PD-1", "TIM-3"], rationale: "TME marker 用于高效、原位、可解释地获取微环境信息。", badges: ["frozen", "gap"] }
  ],
  tiers: [
    { code: "G0", name: "诊断安全底座", tier_name_zh: "诊断安全底座", markers: ["CD20", "PAX5", "CD79a", "CD3", "CD10", "BCL6", "MUM1", "Ki-67", "MYC", "BCL2"], rule: "G0 marker 集合已冻结，不能自动更新。", badges: ["frozen", "review"] },
    { code: "G1", name: "场景分流与关键鉴别", tier_name_zh: "场景分流与关键鉴别", markers: ["CD5", "CD23", "CD30", "Cyclin D1", "SOX11", "EBER", "CD138", "GFAP", "pan-CK"], rule: "用于场景分流和关键鉴别接口。", badges: ["frozen", "gap"] },
    { code: "G2", name: "TME 实用骨架", tier_name_zh: "TME 实用骨架", markers: ["CD3", "CD8", "CD68", "PD-L1", "CD34", "Collagen"], rule: "适合有限通道部署的实用 TME 骨架。", badges: ["frozen", "gap"] },
    { code: "G3", name: "TME 扩展研究层", tier_name_zh: "TME 扩展研究层", markers: ["CD4", "FOXP3", "CD163", "PD-1", "TIM-3"], rule: "研究扩展层，后续需要继续补证据。", badges: ["frozen", "gap"] }
  ],
  exceptions: [
    { id: "E1", name: "THRLBCL-like 分支", name_zh: "THRLBCL-like 分支", trigger: "HE 上大 B 细胞稀少，T 细胞或组织细胞背景重。", recommendations: ["CD20", "PAX5", "CD3", "CD68"], logic: "先把稀疏的大 B 细胞抓出来，再解释背景。", badges: ["frozen", "review"] },
    { id: "E2", name: "PMBL 分支", name_zh: "PMBL 分支", trigger: "纵隔背景、纤维化、分隔样改变或典型临床场景。", recommendations: ["CD20", "PAX5", "CD23", "CD30", "MUM1", "BCL6"], logic: "保留 PMBL 作为独立场景分支。", badges: ["frozen", "gap"] },
    { id: "E3", name: "PCNSL / 免疫豁免部位分支", name_zh: "PCNSL / 免疫豁免部位分支", trigger: "CNS 部位、血管中心性模式、坏死或脑组织背景。", recommendations: ["CD20", "PAX5", "BCL6", "MUM1", "Ki-67", "MYC", "BCL2", "GFAP", "pan-CK"], logic: "排他接口仅在必要时开放。", badges: ["frozen", "gap", "review"] },
    { id: "E4", name: "EBV / 免疫缺陷相关分支", name_zh: "EBV / 免疫缺陷相关分支", trigger: "坏死较重、炎症背景杂、浆母细胞样或免疫母细胞样特征，或特殊临床场景。", recommendations: ["EBER", "CD20", "PAX5", "MUM1", "CD30"], logic: "HE 只能触发怀疑，不能排除 EBV 相关疾病。", badges: ["frozen", "review"] },
    { id: "E5", name: "Plasmablastic / CD20-low 风险分支", name_zh: "Plasmablastic / CD20-low 风险分支", trigger: "偏心核、核仁明显、胞质较丰富或浆母细胞样形态。", recommendations: ["CD138", "MUM1", "CD38", "EBER", "CD20", "PAX5"], logic: "即使怀疑 CD20-low 风险，也要保留 CD20 和 PAX5。", badges: ["frozen", "review"] }
  ],
  evidence: [
    { id: "EV1", title: "指南和共识证据表", summary: "证据行仍需补齐条文级引用和等级核对。", badges: ["gap", "review"] },
    { id: "EV2", title: "HE 特征 atlas 图像参考", summary: "HE 可见触发特征仍缺少网络参考图像或 atlas 示例。", badges: ["gap"] },
    { id: "EV3", title: "marker 评分字段", summary: "证据等级、直接性、优先级和空间置信度仍需进一步字段化。", badges: ["gap", "review"] },
    { id: "EV4", title: "惩罚项符号约定", summary: "冻结评分公式中惩罚项符号存在 TODO，数值计算前需要人工确认。", badges: ["review"] }
  ]
};

const state = {
  data: fallbackData,
  filters: {
    search: "",
    section: "all",
    region: "all",
    task: "all",
    tier: "all",
    exception: "all",
    badges: new Set(["frozen", "gap", "review"])
  }
};

const sectionLabels = {
  principles: "冻结医学原则",
  regions: "区域卡片",
  tasks: "任务卡片",
  tiers: "marker 分层卡片",
  exceptions: "例外分支卡片",
  evidence: "待补证据缺口"
};

const badgeLabels = {
  frozen: "冻结医学逻辑",
  gap: "待补证据缺口",
  review: "需要人工复核"
};

const els = {
  dataStatus: document.querySelector("#dataStatus"),
  searchFilter: document.querySelector("#searchFilter"),
  sectionFilter: document.querySelector("#sectionFilter"),
  regionFilter: document.querySelector("#regionFilter"),
  taskFilter: document.querySelector("#taskFilter"),
  tierFilter: document.querySelector("#tierFilter"),
  branchFilter: document.querySelector("#branchFilter"),
  resetFilters: document.querySelector("#resetFilters"),
  cardsRoot: document.querySelector("#cardsRoot"),
  visibleCount: document.querySelector("#visibleCount"),
  markerCount: document.querySelector("#markerCount")
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function option(value, label) {
  return `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`;
}

function badge(type) {
  return `<span class="badge badge-${escapeHtml(type)}">${escapeHtml(badgeLabels[type] || type)}</span>`;
}

function chip(label, alternate = false) {
  return `<span class="chip${alternate ? " chip-alt" : ""}">${escapeHtml(label)}</span>`;
}

function markersHtml(markers = []) {
  return `<div class="marker-list">${markers.map((marker) => chip(marker)).join("")}</div>`;
}

function itemText(item) {
  return JSON.stringify(item).toLowerCase();
}

function hasSelectedBadge(item) {
  return (item.badges || ["frozen"]).some((badgeName) => state.filters.badges.has(badgeName));
}

function matchesSearch(item) {
  if (!state.filters.search) return true;
  return itemText(item).includes(state.filters.search);
}

function matchesSection(section) {
  return state.filters.section === "all" || state.filters.section === section;
}

function selectedRegionCodes() {
  return state.filters.region === "all" ? state.data.regions.map((item) => item.code) : [state.filters.region];
}

function selectedTaskIds() {
  return state.filters.task === "all" ? state.data.tasks.map((item) => item.id) : [state.filters.task];
}

function selectedTierCodes() {
  return state.filters.tier === "all" ? state.data.tiers.map((item) => item.code) : [state.filters.tier];
}

function selectedExceptionIds() {
  return state.filters.exception === "all" ? state.data.exceptions.map((item) => item.id) : [state.filters.exception];
}

function filteredItems(section, items) {
  if (!matchesSection(section)) return [];
  return items.filter((item) => matchesSearch(item) && hasSelectedBadge(item));
}

function section(title, items, renderer) {
  if (!items.length) return "";
  return `
    <section class="viewer-section">
      <div class="section-head">
        <h2>${escapeHtml(title)}</h2>
        <span class="pill">${items.length} 张卡片</span>
      </div>
      <div class="grid">${items.map(renderer).join("")}</div>
    </section>
  `;
}

function renderPrinciple(item) {
  return `
    <article class="card">
      <div class="meta">${badge("frozen")}${chip(item.id, true)}</div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.summary)}</p>
      <details>
        <summary>详情</summary>
        <div class="detail-box">
          <p>${escapeHtml(item.details)}</p>
          <p class="kv"><span>来源</span><strong>rules/frozen/task_graph.yaml</strong></p>
        </div>
      </details>
    </article>
  `;
}

function renderRegion(item) {
  return `
    <article class="card">
      <div class="meta">${(item.badges || []).map(badge).join("")}${chip(item.code, true)}</div>
      <h3>${escapeHtml(item.name_zh || item.name)}</h3>
      <p class="kv"><span>规则地位</span><strong>${escapeHtml(item.role)}</strong></p>
      <p>${escapeHtml(item.definition)}</p>
      <details>
        <summary>详情</summary>
        <div class="detail-box">
          <p class="kv"><span>冻结编号</span><strong>${escapeHtml(item.code)}</strong></p>
          <p class="kv"><span>来源</span><strong>rules/frozen/region_ontology.yaml</strong></p>
        </div>
      </details>
    </article>
  `;
}

function renderTask(item) {
  return `
    <article class="card">
      <div class="meta">${(item.badges || []).map(badge).join("")}${chip(item.id, true)}</div>
      <h3>${escapeHtml(item.task_name_zh || item.name)}</h3>
      <p class="kv"><span>角色</span><strong>${escapeHtml(item.role)}</strong></p>
      <p class="kv"><span>分层标签</span><strong>${escapeHtml(item.tierLabel)}</strong></p>
      ${markersHtml(item.markers)}
      <details>
        <summary>详情</summary>
        <div class="detail-box">
          <p>${escapeHtml(item.rationale)}</p>
          <p class="kv"><span>来源</span><strong>rules/frozen/task_graph.yaml</strong></p>
        </div>
      </details>
    </article>
  `;
}

function renderTier(item) {
  return `
    <article class="card">
      <div class="meta">${(item.badges || []).map(badge).join("")}${chip(item.code, true)}</div>
      <h3>${escapeHtml(item.tier_name_zh || item.name)}</h3>
      <p>${escapeHtml(item.rule)}</p>
      ${markersHtml(item.markers)}
      <details>
        <summary>详情</summary>
        <div class="detail-box">
          <p class="kv"><span>marker 数</span><strong>${item.markers.length}</strong></p>
          <p class="kv"><span>来源</span><strong>rules/frozen/marker_library.yaml</strong></p>
        </div>
      </details>
    </article>
  `;
}

function renderException(item) {
  return `
    <article class="card">
      <div class="meta">${(item.badges || []).map(badge).join("")}${chip(item.id, true)}</div>
      <h3>${escapeHtml(item.name_zh || item.name)}</h3>
      <p>${escapeHtml(item.trigger)}</p>
      ${markersHtml(item.recommendations)}
      <details>
        <summary>详情</summary>
        <div class="detail-box">
          <p>${escapeHtml(item.logic)}</p>
          <p class="kv"><span>来源</span><strong>rules/frozen/exception_branches.yaml</strong></p>
        </div>
      </details>
    </article>
  `;
}

function renderEvidence(item) {
  return `
    <article class="card">
      <div class="meta">${(item.badges || []).map(badge).join("")}${chip(item.id, true)}</div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.summary)}</p>
      <details>
        <summary>详情</summary>
        <div class="detail-box">
          <p class="kv"><span>来源</span><strong>notes/05_open_questions.md</strong></p>
          <p class="kv"><span>状态</span><strong>暂不用于自动评分</strong></p>
        </div>
      </details>
    </article>
  `;
}

function render() {
  const sections = [
    ["principles", sectionLabels.principles, filteredItems("principles", state.data.principles), renderPrinciple],
    ["regions", sectionLabels.regions, filteredItems("regions", state.data.regions).filter((item) => selectedRegionCodes().includes(item.code)), renderRegion],
    ["tasks", sectionLabels.tasks, filteredItems("tasks", state.data.tasks).filter((item) => selectedTaskIds().includes(item.id)), renderTask],
    ["tiers", sectionLabels.tiers, filteredItems("tiers", state.data.tiers).filter((item) => selectedTierCodes().includes(item.code)), renderTier],
    ["exceptions", sectionLabels.exceptions, filteredItems("exceptions", state.data.exceptions).filter((item) => selectedExceptionIds().includes(item.id)), renderException],
    ["evidence", sectionLabels.evidence, filteredItems("evidence", state.data.evidence), renderEvidence]
  ];

  const html = sections.map(([, title, items, renderer]) => section(title, items, renderer)).join("");
  const visibleCount = sections.reduce((total, [, , items]) => total + items.length, 0);

  els.cardsRoot.innerHTML = html || `<div class="empty">没有卡片匹配当前筛选条件。</div>`;
  els.visibleCount.textContent = visibleCount;
  els.markerCount.textContent = new Set(state.data.tiers.flatMap((tier) => tier.markers)).size;
}

function populateSelects() {
  els.sectionFilter.innerHTML = option("all", "全部区块") + Object.entries(sectionLabels).map(([value, label]) => option(value, label)).join("");
  els.regionFilter.innerHTML = option("all", "全部区域") + state.data.regions.map((item) => option(item.code, `${item.code} - ${item.name_zh || item.name}`)).join("");
  els.taskFilter.innerHTML = option("all", "全部任务") + state.data.tasks.map((item) => option(item.id, `${item.id} - ${item.task_name_zh || item.name}`)).join("");
  els.tierFilter.innerHTML = option("all", "全部分层") + state.data.tiers.map((item) => option(item.code, `${item.code} - ${item.tier_name_zh || item.name}`)).join("");
  els.branchFilter.innerHTML = option("all", "全部例外分支") + state.data.exceptions.map((item) => option(item.id, `${item.id} - ${item.name_zh || item.name}`)).join("");
}

function wireEvents() {
  els.searchFilter.addEventListener("input", () => {
    state.filters.search = els.searchFilter.value.trim().toLowerCase();
    render();
  });

  [
    ["section", els.sectionFilter],
    ["region", els.regionFilter],
    ["task", els.taskFilter],
    ["tier", els.tierFilter],
    ["exception", els.branchFilter]
  ].forEach(([key, element]) => {
    element.addEventListener("change", () => {
      state.filters[key] = element.value;
      render();
    });
  });

  document.querySelectorAll('fieldset input[type="checkbox"]').forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) state.filters.badges.add(checkbox.value);
      else state.filters.badges.delete(checkbox.value);
      render();
    });
  });

  els.resetFilters.addEventListener("click", () => {
    state.filters = {
      search: "",
      section: "all",
      region: "all",
      task: "all",
      tier: "all",
      exception: "all",
      badges: new Set(["frozen", "gap", "review"])
    };
    els.searchFilter.value = "";
    populateSelects();
    document.querySelectorAll('fieldset input[type="checkbox"]').forEach((checkbox) => {
      checkbox.checked = true;
    });
    render();
  });
}

async function tryLoadJsonExport() {
  try {
    const response = await fetch("rule-data.json", { cache: "no-store" });
    if (!response.ok) throw new Error("JSON export is not reachable");
    state.data = await response.json();
    els.dataStatus.textContent = "正在使用 rule-data.json 导出数据";
  } catch {
    els.dataStatus.textContent = "正在使用内置冻结演示数据";
  }
}

async function init() {
  await tryLoadJsonExport();
  populateSelects();
  wireEvents();
  render();
}

init();
