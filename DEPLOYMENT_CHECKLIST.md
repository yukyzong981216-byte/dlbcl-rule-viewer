# DLBCL 规则查看器部署前检查说明

本说明只覆盖 `app/rule_viewer/` 静态网页，不涉及 frozen 医学规则文件。

## 1. 中文显示层检查

已检查内容：

- 页面标题、主标题、说明文案为中文。
- 筛选器显示为中文：搜索、内容区块、区域、任务、marker 分层、例外分支。
- 状态标签显示为中文：冻结医学逻辑、待补证据缺口、需要人工复核。
- 卡片标题、摘要、详情、来源、状态等阅读层文字为中文。
- README 和本检查说明为中文。

保留英文内容：

- 文件名：`index.html`、`styles.css`、`app.js`、`rule-data.json`。
- JavaScript 变量名、函数名、对象键名。
- JSON 键名，例如 `project`、`principles`、`regions`、`tasks`、`tiers`、`exceptions`、`evidence`。
- 医学缩写和 marker 名称，例如 DLBCL、HE、IHC、FISH、EBER、CD20、PAX5、PD-L1。

结论：符合“阅读层中文、工程层英文”的要求。

## 2. file:/// 本地打开检查

支持方式：

- 可直接双击或用浏览器打开 `index.html`。
- 页面引用 `styles.css` 和 `app.js` 使用相对路径，适合本地文件模式。
- 页面内置 `fallbackData`，即使无法读取 JSON，也能显示完整演示内容。

注意事项：

- 多数浏览器会在 `file:///` 模式下阻止 `fetch("rule-data.json")`。
- 该限制已被代码捕获，页面会显示“正在使用内置冻结演示数据”。
- 因此本地文件模式可用于审阅页面，但不适合作为验证 `rule-data.json` 是否可被读取的方式。

结论：适合 `file:///` 本地打开。

## 3. GitHub Pages 部署检查

适配点：

- 页面是纯静态文件，不需要后端。
- 不需要构建步骤。
- 不依赖 npm、Node 或外部 CDN。
- 资源路径均为相对路径：
  - `styles.css`
  - `app.js`
  - `rule-data.json`
- 部署到 GitHub Pages 子路径时，相对路径仍可工作。

发布时建议包含：

- `index.html`
- `styles.css`
- `app.js`
- `rule-data.json`
- `README.md`
- `DEPLOYMENT_CHECKLIST.md`

部署后建议检查：

1. 首页是否能打开。
2. 标题是否显示为“DLBCL 推荐规则查看器”。
3. 数据状态是否显示“正在使用 rule-data.json 导出数据”。
4. 搜索框、下拉筛选、状态标签勾选和重置筛选是否可用。
5. 展开“详情”后是否能看到来源和说明。
6. 手机宽度下筛选栏和卡片是否上下排列且文字不重叠。

结论：适合部署到 GitHub Pages。

## 4. 发布前命令检查

可在项目根目录运行：

```powershell
Get-Content -Raw -Encoding UTF8 app/rule_viewer/rule-data.json | ConvertFrom-Json | Out-Null
Select-String -Path app/rule_viewer/index.html,app/rule_viewer/app.js,app/rule_viewer/rule-data.json -Pattern 'Frozen medical logic|Reset filters|Details|Search|Section|Open evidence gap|Needs human review' -SimpleMatch
```

预期结果：

- 第一条命令无报错，表示 JSON 可解析。
- 第二条命令无输出，表示常见英文界面残留未检出。

## 5. 风险和边界

- 页面展示的是规则原型，不做医学决策。
- `rule-data.json` 和 `app.js` 中的 fallback 数据需要保持同步，否则本地 file 模式和 Pages 模式可能显示不同内容。
- 如果未来改为只依赖 `rule-data.json`，则 `file:///` 模式下可能无法完整显示。
- 本检查不评价医学规则正确性；医学逻辑以 `notes/02_medical_rule_skeleton_v1.md` 为准。
